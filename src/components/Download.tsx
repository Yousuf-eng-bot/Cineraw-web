"use client";

import Reveal from "./Reveal";
import DownloadButton from "./DownloadButton";
import DownloadStats from "./DownloadStats";
import CopyField from "./CopyField";
import { release, hasMirroredApk, mirroredApkPath, REPO_URL, MIN_ANDROID } from "@/lib/release";
import { formatBytes, formatDate, timeAgo } from "@/lib/format";

export default function Download() {
  const primaryHref = hasMirroredApk ? mirroredApkPath : release.githubUrl;
  const older = release.history.filter((h) => h.tag !== release.tag);

  return (
    <section id="download" className="section section-download">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">06 — Get the build</span>
          <h2 className="section-title">
            Install the latest <span className="gradient-text">test build.</span>
          </h2>
          <p className="section-lede">
            Straight from CineRaw&apos;s GitHub Releases — the same APK, the same signature, every time.
            No store review queue between a new feature and your phone.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="dl-card card">
            <div className="dl-card-top">
              <div className="dl-card-id">
                <span className="pill">
                  <span className="tag-live" /> Latest release
                </span>
                {release.prerelease && (
                  <span className="pill pill-warn">
                    <span className="tag-live tag-warn" /> test build
                  </span>
                )}
              </div>
              <span className="dl-card-date mono">
                {formatDate(release.publishedAt)} · {timeAgo(release.publishedAt)}
              </span>
            </div>

            <div className="dl-card-body">
              <div className="dl-card-main">
                <h3 className="dl-version">
                  CineRaw <span className="gradient-text">v{release.version}</span>
                </h3>
                <p className="dl-filename mono">
                  {release.file} · {formatBytes(release.size)}
                </p>

                {release.prerelease && (
                  <div className="dl-warning">
                    This is a test build straight off the build pipeline — not yet verified on a physical
                    device. If something misbehaves, that&apos;s expected right now; tell us about it
                    below.
                  </div>
                )}

                <div className="dl-actions">
                  <DownloadButton href={primaryHref} version={release.version} source={hasMirroredApk ? "mirror" : "github"}>
                    <DownloadIcon /> Download CineRaw-v{release.version}.apk
                  </DownloadButton>
                  <a className="btn btn-ghost" href={release.releaseUrl} target="_blank" rel="noreferrer">
                    View release notes ↗
                  </a>
                </div>

                <p className="dl-source-note">
                  {hasMirroredApk
                    ? "Served from this site, mirrored at build time and checksummed below."
                    : `Served directly by GitHub Releases from ${REPO_URL.replace("https://", "")}.`}
                </p>

                <DownloadStats />
              </div>

              <div className="dl-card-notes">
                <h4 className="mono dl-notes-title">Changelog</h4>
                <Changelog notes={release.notes} />
              </div>
            </div>

            {release.sha256 && (
              <div className="dl-checksum">
                <CopyField label="SHA-256" value={release.sha256} />
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="dl-install">
            <h4 className="mono dl-install-title">Installing from outside the Play Store</h4>
            <ol className="dl-steps">
              <li>Download the APK above on the phone that will run it.</li>
              <li>
                Android will warn that the file is from an unrecognised source — that&apos;s expected for
                a direct APK; tap <em>install anyway</em> once you trust the source.
              </li>
              <li>Open the finished download to install, then grant the camera permission on first launch.</li>
              <li>
                Later versions share the same signing key, so updating is a normal re-install — no need to
                uninstall first.
              </li>
            </ol>
            <p className="dl-req mono">Requires Android {MIN_ANDROID} or newer · RAW capture needs a RAW-capable camera sensor.</p>
          </div>
        </Reveal>

        {older.length > 0 && (
          <Reveal delay={0.18}>
            <details className="dl-history">
              <summary className="mono">Previous builds ({older.length})</summary>
              <ul>
                {older.map((h) => (
                  <li key={h.tag}>
                    <span className="dl-h-tag mono">{h.tag}</span>
                    <span className="dl-h-date">{formatDate(h.date)}</span>
                    <span className="dl-h-size mono">{formatBytes(h.size)}</span>
                    <a href={h.url} className="dl-h-link">
                      Download ↗
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </Reveal>
        )}
      </div>

      <style jsx>{`
        .section-download {
          background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(232, 32, 58, 0.08), transparent 60%), var(--bg);
        }
        .dl-card {
          margin-top: 48px;
          padding: 30px clamp(20px, 3vw, 36px) 34px;
        }
        .dl-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 26px;
        }
        .dl-card-id {
          display: flex;
          gap: 10px;
        }
        .pill-warn {
          border-color: rgba(255, 179, 0, 0.35);
          color: var(--amber-strong);
        }
        .dl-card-date {
          font-size: 12.5px;
          color: var(--text-dimmer);
        }
        .dl-card-body {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: clamp(28px, 4vw, 56px);
        }
        .dl-version {
          font-size: clamp(26px, 3vw, 34px);
          letter-spacing: -0.02em;
          font-weight: 680;
        }
        .dl-filename {
          margin-top: 8px;
          color: var(--text-dim);
          font-size: 13.5px;
        }
        .dl-warning {
          margin-top: 18px;
          padding: 12px 14px;
          border-radius: var(--radius-sm);
          background: var(--amber-dim);
          border: 1px solid rgba(255, 179, 0, 0.3);
          color: var(--amber-strong);
          font-size: 13.5px;
          line-height: 1.55;
        }
        .dl-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 24px;
        }
        .dl-source-note {
          margin-top: 16px;
          font-size: 12.5px;
          color: var(--text-dimmer);
        }
        .dl-card-notes :global(p),
        .dl-card-notes :global(ul) {
          margin: 0;
        }
        .dl-notes-title {
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dimmer);
          margin-bottom: 14px;
        }
        .dl-checksum {
          margin-top: 26px;
          padding-top: 22px;
          border-top: 1px solid var(--line);
        }
        .dl-install {
          margin-top: 40px;
          padding: 26px clamp(18px, 3vw, 30px);
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background: var(--bg-panel);
        }
        .dl-install-title {
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 16px;
        }
        .dl-steps {
          margin: 0;
          padding-left: 20px;
          color: var(--text-dim);
          font-size: 14.5px;
          line-height: 1.8;
        }
        .dl-steps em {
          color: var(--text);
          font-style: normal;
          font-weight: 600;
        }
        .dl-req {
          margin-top: 16px;
          font-size: 12px;
          color: var(--text-dimmer);
        }
        .dl-history {
          margin-top: 28px;
          color: var(--text-dim);
        }
        .dl-history summary {
          cursor: pointer;
          font-size: 13.5px;
          padding: 14px 0;
          border-top: 1px solid var(--line);
          list-style: none;
        }
        .dl-history summary::-webkit-details-marker {
          display: none;
        }
        .dl-history summary::before {
          content: "+ ";
          color: var(--amber);
          font-weight: 700;
        }
        .dl-history[open] summary::before {
          content: "− ";
        }
        .dl-history ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .dl-history li {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 11px 0;
          border-top: 1px solid var(--line);
          font-size: 13.5px;
          flex-wrap: wrap;
        }
        .dl-h-tag {
          color: var(--text);
          font-weight: 600;
          min-width: 64px;
        }
        .dl-h-date {
          color: var(--text-dimmer);
        }
        .dl-h-size {
          color: var(--text-dimmer);
          margin-left: auto;
        }
        .dl-h-link {
          color: var(--amber);
          text-decoration: none;
          font-weight: 600;
        }
        .dl-h-link:hover {
          text-decoration: underline;
        }
        @media (max-width: 760px) {
          .dl-card-body {
            grid-template-columns: 1fr;
          }
          .dl-h-size {
            margin-left: 0;
          }
        }
      `}</style>
    </section>
  );
}

function Changelog({ notes }: { notes: { kind: string; text: string }[] }) {
  return (
    <div className="changelog">
      {notes.map((n, i) => {
        if (n.kind === "blank") return null;
        if (n.kind === "heading") return <p key={i} className="cl-heading">{n.text}</p>;
        if (n.kind === "bullet")
          return (
            <p key={i} className="cl-bullet">
              <span>—</span> {n.text}
            </p>
          );
        return (
          <p key={i} className="cl-text">
            {n.text}
          </p>
        );
      })}
      <style jsx>{`
        .changelog {
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 13.5px;
          line-height: 1.6;
          max-height: 290px;
          overflow-y: auto;
          padding-right: 6px;
        }
        .cl-heading {
          color: var(--amber-strong);
          font-weight: 700;
          margin-top: 6px;
          font-size: 12.5px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .cl-bullet {
          color: var(--text-dim);
          display: flex;
          gap: 7px;
        }
        .cl-bullet span {
          color: var(--red-500);
          flex: none;
        }
        .cl-text {
          color: var(--text-dim);
        }
      `}</style>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
