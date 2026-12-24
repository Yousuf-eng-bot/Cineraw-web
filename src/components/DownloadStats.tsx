"use client";

import { useEffect, useState } from "react";
import { getDownloadStats } from "@/lib/supabase";

export default function DownloadStats() {
  const [stats, setStats] = useState<{ total: number; this_week: number } | null>(null);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    let alive = true;
    getDownloadStats().then((s) => {
      if (alive) {
        setStats(s);
        setTried(true);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!tried || !stats) return null;

  return (
    <div className="dl-stats mono" role="status">
      <span className="tag-live" />
      <span>
        <strong>{stats.total.toLocaleString()}</strong> installs logged
      </span>
      {stats.this_week > 0 && (
        <span className="dl-stats-week">
          · <strong>{stats.this_week}</strong> this week
        </span>
      )}
      <style jsx>{`
        .dl-stats {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-size: 12.5px;
          color: var(--text-dim);
        }
        .dl-stats strong {
          color: var(--text);
        }
        .dl-stats-week {
          color: var(--text-dimmer);
        }
      `}</style>
    </div>
  );
}
