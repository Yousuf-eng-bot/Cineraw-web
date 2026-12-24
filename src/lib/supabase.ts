// Minimal, dependency-free Supabase REST/RPC client. The published key is
// safe to ship to the browser — it only unlocks what the row-level-security
// policies and function grants in the `init_cineraw_downloads_and_feedback`
// migration allow (insert-only on two tables, execute on two functions).
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

const ready = Boolean(URL && KEY);

async function call(path: string, body: unknown, method: "POST" = "POST") {
  if (!ready) return null;
  try {
    const res = await fetch(`${URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        apikey: KEY,
        Authorization: `Bearer ${KEY}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

/** Fire-and-forget: logs an APK download. Never blocks or fails the download itself. */
export function logDownload(version: string, source: "github" | "mirror", platform: "android" | "desktop" | "other") {
  void call("/rest/v1/rpc/record_download", { p_version: version, p_source: source, p_platform: platform });
}

/** Reads aggregate counters exposed by the download_stats() function. */
export async function getDownloadStats(): Promise<{ total: number; this_week: number } | null> {
  const rows = await call("/rest/v1/rpc/download_stats", {});
  if (Array.isArray(rows) && rows[0]) return rows[0];
  return null;
}

export type FeedbackPayload = {
  device: string;
  android_version?: string;
  build?: string;
  rating?: number;
  message: string;
  contact?: string;
};

export async function sendFeedback(payload: FeedbackPayload): Promise<boolean> {
  if (!ready) return false;
  try {
    const res = await fetch(`${URL}/rest/v1/feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: KEY,
        Authorization: `Bearer ${KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const supabaseReady = ready;
