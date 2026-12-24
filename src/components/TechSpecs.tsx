"use client";

import Reveal from "./Reveal";
import { REPO_URL } from "@/lib/release";

const SPECS = [
  { k: "Android Gradle Plugin", v: "9.5.0", note: "built-in Kotlin" },
  { k: "Gradle", v: "9.6.0" },
  { k: "NDK", v: "r30 · 30.0.16248370", note: "LTS" },
  { k: "CMake", v: "3.31.5" },
  { k: "C++ standard", v: "C++23", note: "-O3, NEON SIMD" },
  { k: "compileSdk / targetSdk", v: "36", note: "Android 16" },
  { k: "minSdk", v: "24", note: "Android 7.0" },
  { k: "CI toolchain (JDK)", v: "17" },
];

export default function TechSpecs() {
  return (
    <section id="tech" className="section section-alt">
      <div className="wrap tech-grid">
        <div>
          <Reveal>
            <span className="eyebrow">04 — Toolchain</span>
            <h2 className="section-title">
              Built close to the metal, <span className="gradient-text">on purpose.</span>
            </h2>
            <p className="section-lede">
              The repository is public. Pixel-level work sits in a small, dependency-free C++23 core; the
              Kotlin side stays a thin layer over Camera2, because that API is JVM-only anyway.
            </p>
            <a className="btn btn-ghost btn-sm tech-link" href={REPO_URL} target="_blank" rel="noreferrer">
              View source on GitHub ↗
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="spec-list">
              {SPECS.map((s) => (
                <div className="spec-row" key={s.k}>
                  <dt>{s.k}</dt>
                  <dd>
                    <span className="mono spec-v">{s.v}</span>
                    {s.note && <span className="spec-note">{s.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={24}>
          <div className="code-card card">
            <div className="code-card-head">
              <span className="code-dot red" />
              <span className="code-dot amber" />
              <span className="code-dot green" />
              <span className="mono code-path">app/src/main</span>
            </div>
            <pre className="mono code-body">{`cpp/
├─ jni_bridge.cpp          JNI entry points
├─ core/histogram.cpp      YUV→RGB (NEON) + 4×256 bins
├─ core/focus_peaking.cpp  Sobel magnitude (NEON u8)
├─ core/wb_kelvin.cpp      Kelvin → RGB gains
└─ core/raw_thumbnail.cpp  Bayer binning + gamma → DNG thumb

java/com/cineraw/app/
├─ camera/CameraController   session + 3A manual keys
├─ camera/CameraCapabilities ranges & sizes, read once
├─ raw/RawSaver               DngCreator + MediaStore
├─ ui/GridView · HistogramView
└─ jni/NativeBridge`}</pre>
          </div>
        </Reveal>
      </div>

      <style jsx>{`
        .section-alt {
          background: var(--bg-soft);
          border-block: 1px solid var(--line);
        }
        .tech-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 6vw, 72px);
          align-items: start;
        }
        .tech-link {
          margin-top: 26px;
        }
        .spec-list {
          margin: 40px 0 0;
          border-top: 1px solid var(--line);
        }
        .spec-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          padding: 14px 2px;
          border-bottom: 1px solid var(--line);
          gap: 16px;
        }
        .spec-row dt {
          color: var(--text-dim);
          font-size: 14px;
        }
        .spec-row dd {
          margin: 0;
          text-align: right;
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .spec-v {
          color: var(--text);
          font-weight: 600;
          font-size: 14px;
        }
        .spec-note {
          font-size: 11.5px;
          color: var(--text-dimmer);
        }
        .code-card {
          padding: 0;
        }
        .code-card-head {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 14px 18px;
          border-bottom: 1px solid var(--line);
        }
        .code-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          opacity: 0.8;
        }
        .code-dot.red {
          background: var(--red-600);
        }
        .code-dot.amber {
          background: var(--amber);
        }
        .code-dot.green {
          background: var(--ok);
        }
        .code-path {
          margin-left: 8px;
          font-size: 12px;
          color: var(--text-dimmer);
        }
        .code-body {
          margin: 0;
          padding: 22px 20px 26px;
          font-size: 12.5px;
          line-height: 1.85;
          color: var(--silver);
          overflow-x: auto;
          white-space: pre;
        }
        @media (max-width: 900px) {
          .tech-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
