"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Viewfinder from "./Viewfinder";
import ApertureMark from "./ApertureMark";
import { release, PACKAGE_ID, MIN_ANDROID } from "@/lib/release";
import { formatBytes } from "@/lib/format";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const vfY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const vfRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="wrap hero-grid">
        <motion.div style={{ y, opacity }} className="hero-copy">
          <div className="hero-badges">
            <span className="pill">
              <span className="tag-live" /> Public test build live
            </span>
            {release.prerelease && (
              <span className="pill pill-warn">
                <span className="tag-live tag-warn" /> v{release.version} · unverified on device
              </span>
            )}
          </div>

          <h1 className="hero-title">
            Shoot RAW.
            <br />
            <span className="gradient-text">Control everything.</span>
          </h1>

          <p className="hero-lede">
            CineRaw is a pro-style camera for Android that writes DNG and JPEG side by side, with full
            manual command of ISO, shutter, exposure, focus, white balance and zoom. The histogram, focus
            peaking and RAW pipeline all run on a native C++23 core built against the Android NDK — for
            speed a JVM camera app can&apos;t match.
          </p>

          <div className="hero-actions">
            <a href="#download" className="btn btn-primary">
              <DownloadIcon /> Download APK · v{release.version}
            </a>
            <a href="#control" className="btn btn-ghost">
              Try the controls ↓
            </a>
          </div>

          <dl className="hero-meta mono">
            <div>
              <dt>Package</dt>
              <dd>{PACKAGE_ID}</dd>
            </div>
            <div>
              <dt>Requires</dt>
              <dd>Android {MIN_ANDROID}+</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>{formatBytes(release.size)}</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div style={{ y: vfY, rotate: vfRotate }} className="hero-visual">
          <div className="hero-aperture-glow">
            <ApertureMark size={520} className="hero-aperture-bg" />
          </div>
          <Viewfinder />
        </motion.div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          padding-top: clamp(40px, 8vw, 88px);
          padding-bottom: clamp(60px, 9vw, 100px);
          overflow: clip;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(32px, 6vw, 80px);
          align-items: center;
        }
        .hero-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 26px;
        }
        .pill-warn {
          border-color: rgba(255, 179, 0, 0.35);
          color: var(--amber-strong);
        }
        .hero-title {
          font-size: clamp(44px, 6.4vw, 84px);
          line-height: 0.98;
          letter-spacing: -0.035em;
          font-weight: 680;
          color: var(--text);
        }
        .hero-lede {
          margin-top: 28px;
          font-size: clamp(16px, 1.5vw, 18.5px);
          line-height: 1.65;
          color: var(--text-dim);
          max-width: 56ch;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 38px;
        }
        .hero-meta {
          display: flex;
          gap: 32px;
          margin-top: 48px;
          padding-top: 28px;
          border-top: 1px solid var(--line);
          flex-wrap: wrap;
        }
        .hero-meta dt {
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dimmer);
          margin-bottom: 4px;
        }
        .hero-meta dd {
          margin: 0;
          font-size: 14px;
          color: var(--text);
        }
        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .hero-aperture-glow {
          position: absolute;
          inset: -10% -20%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: -1;
          opacity: 0.5;
          filter: blur(1px);
        }
        .hero-aperture-glow :global(.hero-aperture-bg) {
          opacity: 0.18;
        }
        @media (max-width: 980px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }
          .hero-visual {
            order: -1;
          }
        }
      `}</style>
    </section>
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
