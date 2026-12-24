"use client";

import Reveal from "./Reveal";
import { REPO_URL } from "@/lib/release";

const FAQ = [
  {
    q: "Why isn't this on the Play Store?",
    a: "CineRaw is in public test — builds ship straight from GitHub Actions to GitHub Releases on every push, with no store review queue in between. That's also why the APK is self-signed rather than Play-signed.",
  },
  {
    q: "Is it safe to install from a direct APK?",
    a: "The source is public — every line of the C++ core and the Kotlin app is in the linked repository. CI generates one signing key and reuses it across builds (cached in GitHub Actions), so every release you install carries the same signature and can update in place.",
  },
  {
    q: "Why does my RAW file look flat compared to the JPEG?",
    a: "By design. Natural tone mapping and Camera Colour looks are applied only to the JPEG and the last-capture thumbnail — the DNG is never touched, so you always get an untouched negative to develop yourself.",
  },
  {
    q: "What's the minimum Android version?",
    a: "Android 7.0 (API 24). targetSdk is 36 (Android 16). RAW capture itself additionally needs a camera sensor that reports RAW capability — CineRaw falls back to JPEG-only automatically when it doesn't.",
  },
  {
    q: "Where do bug reports and feature ideas go?",
    a: "Use the feedback form above for on-device results — it's tagged with your build number automatically. For code-level issues, open an issue on the GitHub repository directly.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap wrap-narrow">
        <Reveal>
          <span className="eyebrow">08 — Questions</span>
          <h2 className="section-title">Before you install.</h2>
        </Reveal>

        <div className="faq-list">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04} y={14}>
              <details className="faq-item">
                <summary>{f.q}</summary>
                <p>
                  {f.a}
                  {i === 1 && (
                    <>
                      {" "}
                      <a href={REPO_URL} target="_blank" rel="noreferrer">
                        View the repository ↗
                      </a>
                    </>
                  )}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>

      <style jsx>{`
        .faq-list {
          margin-top: 44px;
          border-top: 1px solid var(--line);
        }
        .faq-item {
          border-bottom: 1px solid var(--line);
          padding: 6px 2px;
        }
        .faq-item summary {
          cursor: pointer;
          list-style: none;
          padding: 18px 28px 18px 0;
          font-size: 16.5px;
          font-weight: 600;
          color: var(--text);
          position: relative;
        }
        .faq-item summary::-webkit-details-marker {
          display: none;
        }
        .faq-item summary::after {
          content: "+";
          position: absolute;
          right: 2px;
          top: 16px;
          font-size: 20px;
          color: var(--amber);
          transition: transform 0.25s var(--ease-out);
        }
        .faq-item[open] summary::after {
          transform: rotate(45deg);
        }
        .faq-item p {
          padding-bottom: 20px;
          color: var(--text-dim);
          font-size: 15px;
          line-height: 1.65;
          max-width: 68ch;
        }
        .faq-item p a {
          color: var(--amber-strong);
          text-decoration: underline;
          text-underline-offset: 3px;
        }
      `}</style>
    </section>
  );
}
