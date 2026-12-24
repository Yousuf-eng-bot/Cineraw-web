"use client";

import { useEffect, useState } from "react";
import ApertureMark from "./ApertureMark";
import { release } from "@/lib/release";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#control", label: "Manual control" },
  { href: "#tech", label: "Tech" },
  { href: "#screenshots", label: "Preview" },
  { href: "#download", label: "Download" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-brand">
          <ApertureMark size={28} />
          <span>CineRaw</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#download" className="btn btn-primary btn-sm">
            Get v{release.version}
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#download" className="btn btn-primary" onClick={() => setOpen(false)}>
            Get v{release.version}
          </a>
        </div>
      )}

      <style jsx>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          padding-block: 18px;
          transition: padding 0.3s var(--ease-out), background 0.3s, border-color 0.3s;
          border-bottom: 1px solid transparent;
        }
        .nav-scrolled {
          padding-block: 10px;
          background: rgba(8, 9, 12, 0.72);
          backdrop-filter: blur(16px) saturate(140%);
          border-bottom-color: var(--line);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-weight: 700;
          font-size: 17px;
          letter-spacing: -0.02em;
          color: var(--text);
        }
        .nav-links {
          display: flex;
          gap: 28px;
          font-size: 14px;
          color: var(--text-dim);
        }
        .nav-links a {
          text-decoration: none;
          transition: color 0.2s;
          position: relative;
        }
        .nav-links a:hover {
          color: var(--text);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nav-burger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }
        .nav-burger span {
          width: 20px;
          height: 2px;
          background: var(--text);
          border-radius: 2px;
        }
        .nav-mobile {
          display: none;
        }
        @media (max-width: 860px) {
          .nav-links {
            display: none;
          }
          .nav-actions .btn {
            display: none;
          }
          .nav-burger {
            display: flex;
          }
          .nav-mobile {
            display: flex;
            flex-direction: column;
            gap: 18px;
            padding: 24px var(--gutter) 28px;
            background: rgba(8, 9, 12, 0.98);
            border-bottom: 1px solid var(--line);
          }
          .nav-mobile a {
            text-decoration: none;
            color: var(--text);
            font-size: 16px;
          }
        }
      `}</style>
    </header>
  );
}
