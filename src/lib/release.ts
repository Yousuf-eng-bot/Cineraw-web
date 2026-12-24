import meta from "@/data/release-meta.json";

export type NoteLine = { kind: "text" | "heading" | "bullet" | "blank"; text: string };

export type HistoryEntry = {
  version: string;
  tag: string;
  name: string;
  date: string;
  size: number | null;
  file: string;
  prerelease: boolean;
  url: string;
  downloads: number;
};

export type ReleaseMeta = {
  version: string;
  tag: string;
  name: string;
  publishedAt: string;
  prerelease: boolean;
  file: string;
  size: number;
  downloads: number;
  githubUrl: string;
  releaseUrl: string;
  sha256: string | null;
  notes: NoteLine[];
  history: HistoryEntry[];
  syncedAt: string;
};

export const release = meta as ReleaseMeta;

export const REPO = "black-glass-dev/CineRaw";
export const REPO_URL = `https://github.com/${REPO}`;
export const PACKAGE_ID = "com.cineraw.app";
export const MIN_ANDROID = "7.0";
export const MIN_SDK = 24;
export const TARGET_SDK = 36;

/** True when scripts/sync-release.mjs managed to mirror the binary into public/apk. */
export const hasMirroredApk = Boolean(release.sha256);

export const mirroredApkPath = `/apk/CineRaw-v${release.version}.apk`;
