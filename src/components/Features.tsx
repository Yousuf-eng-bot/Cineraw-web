"use client";

import Reveal from "./Reveal";

const FEATURES = [
  {
    n: "01",
    title: "RAW and JPEG, together",
    body: "Every shutter press writes a DNG from Camera2's DngCreator alongside a JPEG — lens-shading map, colour matrix and noise model embedded, so Lightroom and RawTherapee develop it correctly from the first import.",
  },
  {
    n: "02",
    title: "Six manual controls, real ranges",
    body: "ISO, shutter speed, exposure compensation, manual focus distance, Kelvin white balance and 1×–8× zoom. Each slider starts at AUTO and its steps are built from your sensor's actual supported range — not a generic preset.",
  },
  {
    n: "03",
    title: "Histogram and focus peaking, live",
    body: "An RGB + luma histogram and a Sobel-gradient focus-peaking overlay redraw from every preview frame — both computed in C++ with NEON SIMD, not the JVM, so they stay smooth at camera framerate.",
  },
  {
    n: "04",
    title: "Five grids, five frame guides",
    body: "Rule of thirds, fourths, golden ratio, diagonals and center cross for composition; 1:1, 3:2, 4:3, 16:9 and 21:9 crop guides for framing to a target aspect before you shoot.",
  },
  {
    n: "05",
    title: "A native image core",
    body: "Histogram, focus peaking, white-balance math and RAW-thumbnail generation live in app/src/main/cpp — C++23, built with NDK r30, compiled -O3 with NEON. Kotlin stays a thin layer over Camera2 and the UI.",
  },
  {
    n: "06",
    title: "Degrades gracefully, by design",
    body: "A four-tier session fallback — preview+RAW+JPEG+analysis → preview+RAW+JPEG → preview+RAW → preview+JPEG → preview — keeps the app usable even when a device's camera HAL won't open four concurrent streams.",
  },
];

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">01 — Core capabilities</span>
          <h2 className="section-title">
            Every pixel, <span className="gradient-text">under your control.</span>
          </h2>
          <p className="section-lede">
            CineRaw isn&apos;t a filter app wearing a manual-mode costume. The parts that touch pixels are
            written in C++ on purpose — the UI just gets out of the way.
          </p>
        </Reveal>

        <ol className="feature-list">
          {FEATURES.map((f, i) => (
            <Reveal key={f.n} delay={i * 0.04} y={20} className="feature-row-wrap">
              <li className="feature-row">
                <span className="feature-n mono">{f.n}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-body">{f.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <style jsx>{`
        .feature-list {
          list-style: none;
          margin: 64px 0 0;
          padding: 0;
          border-top: 1px solid var(--line);
        }
        .feature-row-wrap {
          border-bottom: 1px solid var(--line);
        }
        .feature-row {
          display: grid;
          grid-template-columns: 90px 1.1fr 1.4fr;
          gap: 28px;
          align-items: baseline;
          padding: 34px 4px;
          transition: background 0.3s;
        }
        .feature-row:hover {
          background: linear-gradient(90deg, rgba(255, 179, 0, 0.04), transparent 70%);
        }
        .feature-n {
          font-size: 14px;
          color: var(--red-500);
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .feature-title {
          font-size: clamp(20px, 2vw, 25px);
          letter-spacing: -0.015em;
          font-weight: 620;
          color: var(--text);
        }
        .feature-body {
          font-size: 15.5px;
          line-height: 1.65;
          color: var(--text-dim);
        }
        @media (max-width: 760px) {
          .feature-row {
            grid-template-columns: 1fr;
            gap: 10px;
            padding: 26px 4px;
          }
        }
      `}</style>
    </section>
  );
}
