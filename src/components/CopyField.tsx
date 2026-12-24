"use client";

import { useState } from "react";

export default function CopyField({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="copy-field mono"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable — no-op */
        }
      }}
      title={`Copy ${label}`}
    >
      <span className="copy-field-label">{label}</span>
      <span className="copy-field-value">{value}</span>
      <span className="copy-field-action">{copied ? "copied" : "copy"}</span>
      <style jsx>{`
        .copy-field {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          background: var(--bg-elevated);
          border: 1px solid var(--line);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          cursor: pointer;
          text-align: left;
          color: var(--text-dim);
          transition: border-color 0.2s;
        }
        .copy-field:hover {
          border-color: var(--line-accent);
        }
        .copy-field-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-dimmer);
          flex: none;
        }
        .copy-field-value {
          flex: 1;
          font-size: 12.5px;
          color: var(--text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .copy-field-action {
          flex: none;
          font-size: 11px;
          color: var(--amber);
          font-weight: 700;
        }
      `}</style>
    </button>
  );
}
