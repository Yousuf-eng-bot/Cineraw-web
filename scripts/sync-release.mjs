// Pulls the latest CineRaw APK from GitHub Releases into public/apk/ and records its
// SHA-256, so the site can offer a same-origin download with a verifiable checksum.
// Runs before `next dev` and `next build`. It never fails the build: if GitHub is
// unreachable, the site simply links straight to the release asset instead.
import { createHash } from "node:crypto";
import { createWriteStream, existsSync } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "apk");
const META = path.join(ROOT, "src", "data", "release-meta.json");
const REPO = process.env.CINERAW_REPO || "black-glass-dev/CineRaw";

const log = (...a) => console.log("[sync-release]", ...a);

async function readMeta() {
  try {
    return JSON.parse(await readFile(META, "utf8"));
  } catch {
    return null;
  }
}

// Uses fetch where the runtime has full network access (Vercel, local machines) and falls
// back to the system curl where it does not (some sandboxed previews).
async function get(url, accept) {
  try {
    const headers = { Accept: accept, "User-Agent": "cineraw-web" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`${res.status}`);
    return await res.text();
  } catch (err) {
    try {
      const out = await execFileAsync("curl", ["-fsSL", "--max-time", "25", "-H", `Accept: ${accept}`, "-A", "cineraw-web", url], { maxBuffer: 64 * 1024 * 1024 });
      return out.stdout;
    } catch {
      throw new Error(`${url} → ${err.message}`);
    }
  }
}

async function github(pathname) {
  return JSON.parse(await get(`https://api.github.com/repos/${REPO}${pathname}`, "application/vnd.github+json"));
}

// Release notes are markdown. Keep the words exactly; only drop the markup.
function notesToLines(body) {
  return (body || "")
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => {
      const t = line.trim();
      const bullet = /^[-*]\s+/.test(t);
      const heading = /^#{1,6}\s+/.test(t);
      const text = t
        .replace(/^[-*]\s+/, "")
        .replace(/^#{1,6}\s+/, "")
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .trim();
      return { kind: !text ? "blank" : heading ? "heading" : bullet ? "bullet" : "text", text };
    });
}

async function download(url, dest) {
  const tmp = dest + ".part";
  try {
    const res = await fetch(url, { headers: { "User-Agent": "cineraw-web" }, redirect: "follow", signal: AbortSignal.timeout(120000) });
    if (!res.ok || !res.body) throw new Error(`download → ${res.status}`);
    await pipeline(Readable.fromWeb(res.body), createWriteStream(tmp));
  } catch {
    await execFileAsync("curl", ["-fsSL", "--max-time", "180", "-A", "cineraw-web", "-o", tmp, url], { maxBuffer: 1024 * 1024 });
  }
  await rename(tmp, dest);
}

async function main() {
  if (process.env.SKIP_RELEASE_SYNC === "1") return log("skipped (SKIP_RELEASE_SYNC=1)");
  await mkdir(OUT_DIR, { recursive: true });

  let meta = await readMeta();
  let release;
  try {
    const all = (await github("/releases?per_page=30")).filter((r) => (r.assets || []).some((a) => /\.apk$/i.test(a.name)));
    release = all[0]; // newest release that carries an APK
    main.history = all;
  } catch (err) {
    log("could not reach GitHub:", err.message, "— keeping bundled data");
    if (!existsSync(META)) await writeFile(META, (await readFile(path.join(ROOT, "src", "data", "release-seed.json"), "utf8")));
    return;
  }

  const asset = (release.assets || []).find((a) => /\.apk$/i.test(a.name));
  if (!asset) return log("latest release has no APK asset — keeping bundled data");

  const version = String(release.tag_name).replace(/^v/i, "");
  const dest = path.join(OUT_DIR, `CineRaw-v${version}.apk`);
  const same = meta && meta.version === version && existsSync(dest) && (await stat(dest)).size === asset.size;

  let sha256 = same ? meta.sha256 : null;
  if (!same) {
    try {
      for (const f of await readdir(OUT_DIR).catch(() => [])) await rm(path.join(OUT_DIR, f), { force: true });
      log(`downloading ${asset.name} (${(asset.size / 1e6).toFixed(2)} MB)`);
      await download(asset.browser_download_url, dest);
      const buf = await readFile(dest);
      if (buf.length !== asset.size) throw new Error(`size mismatch ${buf.length} ≠ ${asset.size}`);
      sha256 = createHash("sha256").update(buf).digest("hex");
    } catch (err) {
      log("APK mirror skipped:", err.message, "— site will link to GitHub directly");
      if (existsSync(dest) && !same) sha256 = null;
    }
  }

  const versions = main.history || [];
  const out = {
    version,
    tag: release.tag_name,
    name: release.name || `CineRaw ${release.tag_name}`,
    publishedAt: release.published_at,
    prerelease: !!release.prerelease,
    file: asset.name,
    size: asset.size,
    downloads: asset.download_count ?? 0,
    githubUrl: asset.browser_download_url,
    releaseUrl: release.html_url,
    sha256,
    notes: notesToLines(release.body),
    history: versions
      .filter((r) => (r.assets || []).some((a) => /\.apk$/i.test(a.name)))
      .map((r) => {
        const a = r.assets.find((x) => /\.apk$/i.test(x.name));
        return {
          version: String(r.tag_name).replace(/^v/i, ""),
          tag: r.tag_name,
          name: r.name || r.tag_name,
          date: r.published_at,
          size: a.size,
          file: a.name,
          prerelease: !!r.prerelease,
          url: a.browser_download_url,
          downloads: a.download_count ?? 0,
        };
      }),
    syncedAt: new Date().toISOString(),
  };
  await writeFile(META, JSON.stringify(out, null, 2) + "\n");
  log(`latest is ${release.tag_name}${sha256 ? " — mirrored, sha256 " + sha256.slice(0, 12) + "…" : ""}`);
}

main().catch((err) => {
  log("unexpected error:", err.message);
});
