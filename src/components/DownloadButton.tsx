"use client";

import { logDownload } from "@/lib/supabase";

export default function DownloadButton({
  href,
  version,
  source,
  variant = "primary",
  children,
}: {
  href: string;
  version: string;
  source: "github" | "mirror";
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"}`}
      onClick={() => logDownload(version, source, "android")}
      rel="noopener"
    >
      {children}
    </a>
  );
}
