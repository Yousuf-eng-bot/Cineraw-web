"use client";

import ApertureMark from "./ApertureMark";
import { REPO_URL, PACKAGE_ID, release } from "@/lib/release";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <a href="#top" className="footer-logo">
            <ApertureMark size={30} spin={false} />
            <span>CineRaw</span>
          </a>
          <p className="footer-tag mono">{PACKAGE_ID} · v{release.version}</p>
        </div>

        <nav className="footer-cols">
          <div>
            <h5>Project</h5>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              Source code
            </a>
            <a href={release.releaseUrl} target="_blank" rel="noreferrer">
              Releases
            </a>
            <a href={`${REPO_URL}/blob/main/PLAN.md`} target="_blank" rel="noreferrer">
              Build plan
            </a>
          </div>
          <div>
            <h5>Site</h5>
            <a href="#features">Features</a>
            <a href="#control">Manual control</a>
            <a href="#download">Download</a>
            <a href="#feedback">Feedback</a>
          </div>
        </nav>
      </div>

      <div className="wrap footer-bottom">
        <p>Unofficial public test distribution. Not available on Google Play.</p>
        <a href="#top" className="footer-top mono">
          Back to top ↑
        </a>
      </div>

      <style jsx>{`
        .footer {
          border-top: 1px solid var(--line);
          padding-top: 56px;
          padding-bottom: 28px;
          background: var(--bg-soft);
        }
        .footer-inner {
          display: flex;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
          padding-bottom: 40px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: var(--text);
          font-weight: 700;
          font-size: 17px;
        }
        .footer-tag {
          margin-top: 12px;
          font-size: 12px;
          color: var(--text-dimmer);
        }
        .footer-cols {
          display: flex;
          gap: 64px;
        }
        .footer-cols h5 {
          font-size: 11.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dimmer);
          margin-bottom: 14px;
        }
        .footer-cols div {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-cols a {
          text-decoration: none;
          color: var(--text-dim);
          font-size: 14px;
          transition: color 0.2s;
        }
        .footer-cols a:hover {
          color: var(--amber-strong);
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding-top: 24px;
          border-top: 1px solid var(--line);
          font-size: 12.5px;
          color: var(--text-dimmer);
        }
        .footer-top {
          text-decoration: none;
          color: var(--text-dimmer);
          transition: color 0.2s;
        }
        .footer-top:hover {
          color: var(--amber);
        }
      `}</style>
    </footer>
  );
}
