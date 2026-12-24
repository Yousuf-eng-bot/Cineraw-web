"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const lineTransition = (i: number) => ({ duration: 0.9, delay: 0.12 * i, ease: [0.65, 0, 0.35, 1] as const });

function rectPath(x: number, y: number, w: number, h: number) {
  return `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
}

const GRIDS = [
  { label: "Thirds", lines: [[33, 0, 33, 100], [67, 0, 67, 100], [0, 33, 100, 33], [0, 67, 100, 67]] },
  {
    label: "Fourths",
    lines: [
      [25, 0, 25, 100],
      [50, 0, 50, 100],
      [75, 0, 75, 100],
      [0, 25, 100, 25],
      [0, 50, 100, 50],
      [0, 75, 100, 75],
    ],
  },
  { label: "Golden ratio", lines: [[38, 0, 38, 100], [62, 0, 62, 100], [0, 38, 100, 38], [0, 62, 100, 62]] },
  {
    label: "Diagonals",
    lines: [
      [0, 0, 100, 100],
      [100, 0, 0, 100],
      [0, 0, 50, 50],
      [100, 0, 50, 50],
      [0, 100, 50, 50],
      [100, 100, 50, 50],
    ],
  },
  { label: "Center cross", lines: [[50, 0, 50, 100], [0, 50, 100, 50]] },
];

const GUIDES = [
  { label: "1 : 1", w: 70, h: 70 },
  { label: "3 : 2", w: 70, h: 46.6 },
  { label: "4 : 3", w: 70, h: 52.5 },
  { label: "16 : 9", w: 76, h: 42.75 },
  { label: "21 : 9", w: 84, h: 36 },
];

export default function GridShowcase() {
  return (
    <section id="grids" className="section">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">03 — Composition</span>
          <h2 className="section-title">
            Frame it right <span className="gradient-text">before you shoot.</span>
          </h2>
          <p className="section-lede">
            Cycle grids and frame guides mid-shot with no menu diving. All ten overlays, drawn exactly to
            the geometry CineRaw renders on-device.
          </p>
        </Reveal>

        <div className="gs-block">
          <h3 className="gs-sub mono">Composition grids</h3>
          <div className="gs-row">
            {GRIDS.map((g, gi) => (
              <Reveal key={g.label} delay={gi * 0.05} y={16}>
                <div className="gs-card">
                  <svg viewBox="0 0 100 100" className="gs-svg">
                    <rect x="1" y="1" width="98" height="98" rx="6" className="gs-frame" />
                    {g.lines.map((l, i) => (
                      <motion.path
                        key={i}
                        d={`M ${l[0]} ${l[1]} L ${l[2]} ${l[3]}`}
                        className="gs-line"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={lineTransition(i)}
                      />
                    ))}
                  </svg>
                  <span className="gs-label">{g.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="gs-block">
          <h3 className="gs-sub mono">Frame guides</h3>
          <div className="gs-row">
            {GUIDES.map((g, gi) => (
              <Reveal key={g.label} delay={gi * 0.05} y={16}>
                <div className="gs-card">
                  <svg viewBox="0 0 100 100" className="gs-svg">
                    <rect x="1" y="1" width="98" height="98" rx="6" className="gs-frame" />
                    <motion.path
                      d={rectPath(50 - g.w / 2, 50 - g.h / 2, g.w, g.h)}
                      className="gs-guide"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
                    />
                  </svg>
                  <span className="gs-label">{g.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .gs-block {
          margin-top: 52px;
        }
        .gs-sub {
          font-size: 12.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-dimmer);
          margin-bottom: 20px;
        }
        .gs-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }
        .gs-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 14px;
          border-radius: var(--radius-md);
          border: 1px solid var(--line);
          background: var(--bg-panel);
          transition: border-color 0.25s, transform 0.3s var(--ease-out);
        }
        .gs-card:hover {
          border-color: var(--line-accent);
          transform: translateY(-4px);
        }
        .gs-svg {
          width: 100%;
          aspect-ratio: 1;
        }
        .gs-frame {
          fill: rgba(255, 255, 255, 0.02);
          stroke: var(--line-strong);
          stroke-width: 1;
        }
        .gs-line {
          fill: none;
          stroke: rgba(255, 255, 255, 0.55);
          stroke-width: 1.4;
          vector-effect: non-scaling-stroke;
        }
        .gs-guide {
          fill: none;
          stroke: var(--amber);
          stroke-width: 1.6;
          vector-effect: non-scaling-stroke;
        }
        .gs-label {
          font-size: 12.5px;
          color: var(--text-dim);
          font-weight: 600;
        }
        @media (max-width: 860px) {
          .gs-row {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 520px) {
          .gs-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
