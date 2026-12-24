"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/**
 * A faithful, interactive recreation of CineRaw's own viewfinder — built from
 * the shipped resources (res/values/colors.xml, activity_main.xml,
 * HistogramView.kt, GridView.kt), not a screenshot. Real screenshots will
 * replace the scene behind this once the owner supplies device captures;
 * the UI chrome itself (HUD, sliders, grid, histogram) is reproduced
 * pixel-for-pixel in spirit because it is pulled straight from the source.
 */

const ISO = [50, 100, 200, 400, 800, 1600, 3200, 6400];
const SHUTTER = ["30″", "15″", "8″", "4″", "2″", "1″", "1/2", "1/4", "1/8", "1/15", "1/30", "1/60", "1/125", "1/250", "1/500", "1/1000", "1/2000", "1/4000", "1/8000"];
const FOCUS = ["∞", "5m", "3m", "1.5m", "1m", "0.6m", "0.35m", "0.2m", "0.1m"];
const ZOOM_MIN = 1;
const ZOOM_MAX = 8;
const GRID_LABELS = ["Off", "Thirds", "Fourths", "Golden", "Diagonals", "Center"];

function clampIdx(v: number, len: number) {
  return Math.max(0, Math.min(len - 1, Math.round(v)));
}

export default function Viewfinder({ compact = false }: { compact?: boolean }) {
  const [isoIdx, setIsoIdx] = useState(3); // AUTO shown until touched
  const [isoAuto, setIsoAuto] = useState(true);
  const [shIdx, setShIdx] = useState(12);
  const [shAuto, setShAuto] = useState(true);
  const [ev, setEv] = useState(0);
  const [focusIdx, setFocusIdx] = useState(0);
  const [focusAuto, setFocusAuto] = useState(true);
  const [wbK, setWbK] = useState(5600);
  const [wbAuto, setWbAuto] = useState(true);
  const [zoom, setZoom] = useState(1.6);
  const [gridIdx, setGridIdx] = useState(1);
  const [autoGrid, setAutoGrid] = useState(true);
  const [histOn, setHistOn] = useState(true);
  const [peakOn, setPeakOn] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [flash, setFlash] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [shots, setShots] = useState(0);
  const [afState, setAfState] = useState<"AF·OK" | "AF·SCAN">("AF·OK");

  // Auto-cycle the grid so first-time visitors see the catalogue without touching anything.
  useEffect(() => {
    if (!autoGrid) return;
    const t = setInterval(() => setGridIdx((g) => (g + 1) % GRID_LABELS.length), 2600);
    return () => clearInterval(t);
  }, [autoGrid]);

  useEffect(() => {
    const t = setInterval(() => setAfState((s) => (s === "AF·OK" ? "AF·SCAN" : "AF·OK")), 3400);
    return () => clearInterval(t);
  }, []);

  const hud = [
    isoAuto ? "ISO AUTO" : `ISO ${ISO[isoIdx]}`,
    shAuto ? `EV ${ev > 0 ? "+" : ""}${ev.toFixed(1)}` : SHUTTER[shIdx],
    focusAuto ? "AF" : `MF ${FOCUS[focusIdx]}`,
    wbAuto ? "AWB" : `${wbK}K`,
    `${zoom.toFixed(1)}×`,
    afState,
  ].join("  ·  ");

  const capture = useCallback(() => {
    setFlash(true);
    setShots((s) => s + 1);
    setToast(`Saved DCIM/CineRaw/IMG_${String(Date.now()).slice(-6)}.DNG`);
    window.setTimeout(() => setFlash(false), 180);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  return (
    <div className={`vf ${compact ? "vf-compact" : ""}`}>
      <div className="vf-frame">
        <div className="vf-bezel-top">
          <span className="vf-dot" />
          <span className="vf-bezel-label mono">LIVE INTERFACE RECREATION</span>
        </div>

        <div className="vf-screen">
          <Scene />
          <Grid index={autoGrid ? gridIdx : gridIdx} />
          {peakOn && <Peaking />}
          <div className={`vf-flash ${flash ? "on" : ""}`} />

          <div className="vf-hud mono">{hud}</div>

          <div className="vf-topbar">
            <button
              type="button"
              className={`vf-chip ${torchOn ? "active" : ""}`}
              onClick={() => setTorchOn((v) => !v)}
            >
              TORCH
            </button>
            <button type="button" className="vf-chip">
              FLIP
            </button>
            <button type="button" className="vf-chip">
              SET
            </button>
          </div>

          {histOn && <Histogram />}

          {toast && <div className="vf-toast mono">{toast}</div>}

          <div className="vf-bottom">
            <div className="vf-sliders">
              <Slider
                label="ISO"
                value={isoAuto ? "AUTO" : String(ISO[isoIdx])}
                min={0}
                max={ISO.length - 1}
                step={1}
                raw={isoIdx}
                onChange={(v) => {
                  setIsoAuto(false);
                  setIsoIdx(clampIdx(v, ISO.length));
                }}
                onDoubleClick={() => setIsoAuto(true)}
              />
              <Slider
                label="SPEED"
                value={shAuto ? "AUTO" : SHUTTER[shIdx]}
                min={0}
                max={SHUTTER.length - 1}
                step={1}
                raw={shIdx}
                onChange={(v) => {
                  setShAuto(false);
                  setShIdx(clampIdx(v, SHUTTER.length));
                }}
                onDoubleClick={() => setShAuto(true)}
              />
              <Slider
                label="EV"
                value={`${ev > 0 ? "+" : ""}${ev.toFixed(1)}`}
                min={-2}
                max={2}
                step={0.1}
                raw={ev}
                onChange={setEv}
              />
              <Slider
                label="FOCUS"
                value={focusAuto ? "AUTO" : FOCUS[focusIdx]}
                min={0}
                max={FOCUS.length - 1}
                step={1}
                raw={focusIdx}
                onChange={(v) => {
                  setFocusAuto(false);
                  setFocusIdx(clampIdx(v, FOCUS.length));
                }}
                onDoubleClick={() => setFocusAuto(true)}
              />
              <Slider
                label="WB"
                value={wbAuto ? "AUTO" : `${wbK}K`}
                min={2000}
                max={10000}
                step={100}
                raw={wbK}
                onChange={(v) => {
                  setWbAuto(false);
                  setWbK(Math.round(v / 100) * 100);
                }}
                onDoubleClick={() => setWbAuto(true)}
              />
              <Slider
                label="ZOOM"
                value={`${zoom.toFixed(1)}×`}
                min={ZOOM_MIN}
                max={ZOOM_MAX}
                step={0.1}
                raw={zoom}
                onChange={setZoom}
              />
            </div>

            <div className="vf-toggles">
              <button
                type="button"
                className={`vf-chip vf-chip-sm ${!autoGrid && gridIdx > 0 ? "active" : ""}`}
                onClick={() => {
                  setAutoGrid(false);
                  setGridIdx((g) => (g + 1) % GRID_LABELS.length);
                }}
                title={GRID_LABELS[gridIdx]}
              >
                GRID
              </button>
              <button
                type="button"
                className={`vf-chip vf-chip-sm ${histOn ? "active" : ""}`}
                onClick={() => setHistOn((v) => !v)}
              >
                HIST
              </button>
              <button
                type="button"
                className={`vf-chip vf-chip-sm ${peakOn ? "active" : ""}`}
                onClick={() => setPeakOn((v) => !v)}
              >
                PEAK
              </button>
              <button type="button" className="vf-chip vf-chip-sm">
                TMR
              </button>
              <span className="vf-spacer" />
              <span className="vf-format mono">RAW+JPG</span>
            </div>

            <div className="vf-shutter-row">
              <div className="vf-thumb">{shots > 0 && <span className="vf-thumb-count">{shots}</span>}</div>
              <button type="button" className="vf-shutter" onClick={capture} aria-label="Capture">
                <span />
              </button>
              <div className="vf-thumb-spacer" />
            </div>
          </div>
        </div>
      </div>
      <ViewfinderStyles />
    </div>
  );
}

function Scene() {
  return (
    <div className="vf-scene" aria-hidden="true">
      <div className="vf-scene-grad" />
      <div className="vf-scene-grad vf-scene-grad-2" />
    </div>
  );
}

function Grid({ index }: { index: number }) {
  return (
    <svg className="vf-grid" viewBox="0 0 300 500" preserveAspectRatio="none" aria-hidden="true">
      {index === 1 && <Lines n={3} />}
      {index === 2 && <Lines n={4} />}
      {index === 3 && <Golden />}
      {index === 4 && <Diagonals />}
      {index === 5 && <Cross />}
    </svg>
  );
}
function Lines({ n }: { n: number }) {
  const v = [];
  for (let i = 1; i < n; i++) {
    const x = (300 * i) / n;
    const y = (500 * i) / n;
    v.push(<line key={`x${i}`} x1={x} y1={0} x2={x} y2={500} />, <line key={`y${i}`} x1={0} y1={y} x2={300} y2={y} />);
  }
  return <>{v}</>;
}
function Golden() {
  const p1 = 0.382, p2 = 0.618;
  return (
    <>
      <line x1={300 * p1} y1={0} x2={300 * p1} y2={500} />
      <line x1={300 * p2} y1={0} x2={300 * p2} y2={500} />
      <line x1={0} y1={500 * p1} x2={300} y2={500 * p1} />
      <line x1={0} y1={500 * p2} x2={300} y2={500 * p2} />
    </>
  );
}
function Diagonals() {
  return (
    <>
      <line x1={0} y1={0} x2={300} y2={500} />
      <line x1={300} y1={0} x2={0} y2={500} />
      <line x1={0} y1={0} x2={300} y2={300} />
      <line x1={300} y1={0} x2={0} y2={300} />
      <line x1={0} y1={500} x2={300} y2={200} />
      <line x1={300} y1={500} x2={0} y2={200} />
    </>
  );
}
function Cross() {
  return (
    <>
      <line x1={150} y1={0} x2={150} y2={500} />
      <line x1={0} y1={250} x2={300} y2={250} />
    </>
  );
}

function Peaking() {
  return (
    <svg className="vf-peak" viewBox="0 0 300 500" aria-hidden="true">
      <g fill="none" stroke="var(--amber)" strokeWidth="2" strokeDasharray="3 4" opacity="0.85">
        <path d="M80 160 L120 150 L150 200 L110 230 Z" />
        <path d="M170 260 L230 250 L220 320 L180 330 Z" />
        <circle cx="150" cy="380" r="26" />
      </g>
    </svg>
  );
}

function Histogram() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    let raf = 0;
    let last = 0;
    const bins = 40;
    const seed = () => Array.from({ length: bins }, () => Math.random());
    let luma = seed();
    let r = seed();
    let g = seed();
    let b = seed();
    const walk = (arr: number[]) => arr.map((v) => Math.min(1, Math.max(0.03, v + (Math.random() - 0.5) * 0.18)));

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 110) return;
      last = t;
      luma = walk(luma);
      r = walk(r);
      g = walk(g);
      b = walk(b);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(0,0,0,0.0)";
      const plot = (arr: number[], color: string) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        arr.forEach((v, i) => ctx.lineTo((i / (bins - 1)) * w, h - v * h));
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      };
      plot(r, "rgba(255,82,82,0.55)");
      plot(g, "rgba(105,240,174,0.55)");
      plot(b, "rgba(68,138,255,0.55)");
      ctx.beginPath();
      luma.forEach((v, i) => {
        const x = (i / (bins - 1)) * w;
        const y = h - v * h;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo((w * i) / 4, 0);
        ctx.lineTo((w * i) / 4, h);
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="vf-hist">
      <canvas ref={ref} width={140} height={76} />
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  raw,
  onChange,
  onDoubleClick,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  raw: number;
  onChange: (v: number) => void;
  onDoubleClick?: () => void;
}) {
  const pct = ((raw - min) / (max - min)) * 100;
  return (
    <div className="vf-slider" onDoubleClick={onDoubleClick} title="Double-click to return to AUTO">
      <span className="vf-slider-label mono">{label}</span>
      <span className="vf-slider-value mono">{value}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={raw}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ ["--pct" as string]: `${pct}%` }}
        aria-label={label}
      />
    </div>
  );
}

function ViewfinderStyles() {
  return (
    <style jsx global>{`
      .vf {
        --accent: #ffb300;
        width: 100%;
        max-width: 380px;
        margin-inline: auto;
      }
      .vf-frame {
        border-radius: 34px;
        padding: 10px;
        background: linear-gradient(165deg, #1c1f26, #0c0d11 60%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 40px 90px -30px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.02) inset;
      }
      .vf-bezel-top {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px 10px;
      }
      .vf-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--ok, #69f0ae);
      }
      .vf-bezel-label {
        font-size: 9.5px;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.35);
      }
      .vf-screen {
        position: relative;
        aspect-ratio: 9 / 16.2;
        border-radius: 26px;
        overflow: hidden;
        background: #000;
        isolation: isolate;
      }
      .vf-scene {
        position: absolute;
        inset: 0;
      }
      .vf-scene-grad {
        position: absolute;
        inset: -20%;
        background: radial-gradient(circle at 30% 25%, #3a2630, transparent 55%),
          radial-gradient(circle at 75% 70%, #22262f, transparent 50%), linear-gradient(200deg, #14151a, #050506 70%);
        animation: vf-drift 18s ease-in-out infinite alternate;
      }
      .vf-scene-grad-2 {
        background: radial-gradient(circle at 60% 20%, rgba(255, 179, 0, 0.1), transparent 40%);
        mix-blend-mode: screen;
        animation-duration: 24s;
        animation-direction: alternate-reverse;
      }
      @keyframes vf-drift {
        from {
          transform: scale(1.05) translate(0, 0);
        }
        to {
          transform: scale(1.12) translate(-2%, 2%);
        }
      }
      .vf-grid {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .vf-grid line {
        stroke: rgba(255, 255, 255, 0.4);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
        transition: opacity 0.4s ease;
      }
      .vf-peak {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        animation: vf-peak-flicker 1.4s ease-in-out infinite;
      }
      @keyframes vf-peak-flicker {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 1; }
      }
      .vf-flash {
        position: absolute;
        inset: 0;
        background: #fff;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.08s linear;
        z-index: 5;
      }
      .vf-flash.on {
        opacity: 0.85;
      }
      .vf-hud {
        position: absolute;
        top: 10px;
        left: 10px;
        font-size: 9px;
        letter-spacing: 0.02em;
        color: #fff;
        background: rgba(10, 10, 12, 0.55);
        backdrop-filter: blur(6px);
        padding: 6px 9px;
        border-radius: 10px;
        line-height: 1.5;
        max-width: 72%;
        border: 1px solid rgba(255, 255, 255, 0.08);
      }
      .vf-topbar {
        position: absolute;
        top: 8px;
        right: 8px;
        display: flex;
        gap: 6px;
      }
      .vf-chip {
        font-family: var(--font-mono);
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #fff;
        background: rgba(10, 10, 12, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(6px);
        border-radius: 999px;
        padding: 6px 10px;
        cursor: pointer;
        transition: color 0.2s, border-color 0.2s, background 0.2s;
      }
      .vf-chip.active {
        color: #140d02;
        background: var(--accent);
        border-color: var(--accent);
      }
      .vf-chip-sm {
        padding: 5px 8px;
        font-size: 8.5px;
      }
      .vf-hist {
        position: absolute;
        top: 46px;
        right: 8px;
        width: 140px;
        height: 76px;
        border-radius: 10px;
        overflow: hidden;
        background: rgba(10, 10, 12, 0.5);
        border: 1px solid rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(4px);
      }
      .vf-toast {
        position: absolute;
        left: 50%;
        bottom: 190px;
        transform: translateX(-50%);
        font-size: 10px;
        color: #0c0d0f;
        background: var(--accent);
        padding: 7px 12px;
        border-radius: 999px;
        white-space: nowrap;
        animation: vf-toast-in 0.3s var(--ease-spring, ease-out);
        z-index: 6;
        font-weight: 700;
      }
      @keyframes vf-toast-in {
        from { opacity: 0; transform: translate(-50%, 8px); }
        to { opacity: 1; transform: translate(-50%, 0); }
      }
      .vf-bottom {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 8px 0 12px;
        background: linear-gradient(180deg, rgba(10, 10, 12, 0) 0%, rgba(10, 10, 12, 0.82) 28%, rgba(8, 8, 10, 0.92) 100%);
      }
      .vf-sliders {
        display: flex;
        gap: 4px;
        overflow-x: auto;
        padding: 0 8px 4px;
        scrollbar-width: none;
      }
      .vf-sliders::-webkit-scrollbar {
        display: none;
      }
      .vf-slider {
        flex: 0 0 auto;
        width: 64px;
        text-align: center;
        padding: 4px 2px;
      }
      .vf-slider-label {
        display: block;
        font-size: 8px;
        letter-spacing: 0.06em;
        color: rgba(255, 255, 255, 0.55);
        font-weight: 700;
      }
      .vf-slider-value {
        display: block;
        font-size: 10px;
        color: #fff;
        font-weight: 700;
        margin: 2px 0 4px;
        min-height: 12px;
      }
      .vf-slider input[type="range"] {
        -webkit-appearance: none;
        width: 100%;
        height: 14px;
        background: transparent;
        cursor: pointer;
      }
      .vf-slider input[type="range"]::-webkit-slider-runnable-track {
        height: 3px;
        border-radius: 3px;
        background: linear-gradient(to right, var(--accent) var(--pct, 0%), rgba(255, 255, 255, 0.18) 0);
      }
      .vf-slider input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--accent);
        margin-top: -4.5px;
        box-shadow: 0 0 0 3px rgba(255, 179, 0, 0.25);
      }
      .vf-slider input[type="range"]::-moz-range-track {
        height: 3px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.18);
      }
      .vf-slider input[type="range"]::-moz-range-progress {
        height: 3px;
        border-radius: 3px;
        background: var(--accent);
      }
      .vf-slider input[type="range"]::-moz-range-thumb {
        width: 12px;
        height: 12px;
        border: none;
        border-radius: 50%;
        background: var(--accent);
      }
      .vf-toggles {
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px 0;
      }
      .vf-spacer {
        flex: 1;
      }
      .vf-format {
        font-size: 8.5px;
        font-weight: 800;
        color: var(--accent);
        letter-spacing: 0.04em;
      }
      .vf-shutter-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 18px 0;
      }
      .vf-thumb,
      .vf-thumb-spacer {
        width: 38px;
        height: 38px;
        border-radius: 10px;
      }
      .vf-thumb {
        position: relative;
        background: linear-gradient(135deg, #2a2c33, #16171b);
        border: 1.5px solid rgba(255, 255, 255, 0.25);
      }
      .vf-thumb-count {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-mono);
        font-size: 11px;
        font-weight: 700;
        color: var(--accent);
      }
      .vf-shutter {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        border: 3px solid #fff;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: transform 0.12s var(--ease-spring, ease-out);
      }
      .vf-shutter span {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: linear-gradient(180deg, var(--red-500, #ff4459), var(--red-700, #c8132c));
        display: block;
      }
      .vf-shutter:active {
        transform: scale(0.88);
      }
      .vf-compact {
        max-width: 300px;
      }
    `}</style>
  );
}
