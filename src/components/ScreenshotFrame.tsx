"use client";

const SETTINGS_ROWS = [
  "Capture format — RAW + JPEG (DNG + JPG)",
  "Composition grid — Golden ratio",
  "Frame guide — 16:9",
  "Histogram — On",
  "Focus peaking — On",
  "Capture timer — Off",
];

export default function ScreenshotFrame() {
  return (
    <div className="sf-grid">
      <Panel title="Manual control rail">
        <div className="sf-sliders">
          {["ISO", "SPEED", "EV", "FOCUS", "WB", "ZOOM"].map((l, i) => (
            <div className="sf-slider" key={l}>
              <span className="sf-slider-l mono">{l}</span>
              <div className="sf-track">
                <span style={{ width: `${30 + i * 11}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="sf-shutter-row">
          <span className="sf-thumb" />
          <span className="sf-shutter" />
          <span className="sf-thumb sf-thumb-ghost" />
        </div>
      </Panel>

      <Panel title="Composition &amp; histogram">
        <svg viewBox="0 0 200 200" className="sf-grid-svg">
          <line x1="67" y1="0" x2="67" y2="200" />
          <line x1="133" y1="0" x2="133" y2="200" />
          <line x1="0" y1="67" x2="200" y2="67" />
          <line x1="0" y1="133" x2="200" y2="133" />
        </svg>
        <div className="sf-hist">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} style={{ height: `${18 + ((i * 37) % 60)}%` }} />
          ))}
        </div>
      </Panel>

      <Panel title="Settings">
        <ul className="sf-settings">
          {SETTINGS_ROWS.map((r) => {
            const [label, value] = r.split(" — ");
            return (
              <li key={r}>
                <span>{label}</span>
                <span className="sf-settings-v">{value}</span>
              </li>
            );
          })}
        </ul>
      </Panel>

      <style jsx>{`
        .sf-grid {
          margin-top: 48px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .sf-sliders {
          display: flex;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 20px;
        }
        .sf-slider {
          flex: 1;
          text-align: center;
        }
        .sf-slider-l {
          font-size: 9px;
          color: var(--text-dimmer);
          letter-spacing: 0.05em;
        }
        .sf-track {
          margin-top: 10px;
          height: 3px;
          border-radius: 3px;
          background: var(--line-strong);
          position: relative;
        }
        .sf-track span {
          position: absolute;
          inset: 0 auto 0 0;
          background: var(--amber);
          border-radius: 3px;
        }
        .sf-shutter-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid var(--line);
        }
        .sf-thumb {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: var(--bg-elevated);
          border: 1px solid var(--line-strong);
        }
        .sf-thumb-ghost {
          opacity: 0;
        }
        .sf-shutter {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2.5px solid var(--text);
          position: relative;
        }
        .sf-shutter::after {
          content: "";
          position: absolute;
          inset: 5px;
          border-radius: 50%;
          background: linear-gradient(180deg, var(--red-500), var(--red-700));
        }
        .sf-grid-svg {
          width: 100%;
          aspect-ratio: 1;
          margin-bottom: 14px;
        }
        .sf-grid-svg line {
          stroke: rgba(255, 255, 255, 0.35);
          stroke-width: 1;
        }
        .sf-hist {
          display: flex;
          align-items: flex-end;
          gap: 2px;
          height: 60px;
          padding: 8px;
          border-radius: 10px;
          background: var(--bg-elevated);
          border: 1px solid var(--line);
        }
        .sf-hist span {
          flex: 1;
          background: linear-gradient(180deg, var(--amber), transparent);
          opacity: 0.8;
          border-radius: 2px 2px 0 0;
        }
        .sf-settings {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .sf-settings li {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 0;
          border-bottom: 1px solid var(--line);
          font-size: 13px;
          color: var(--text);
        }
        .sf-settings li:last-child {
          border-bottom: none;
        }
        .sf-settings-v {
          color: var(--amber-strong);
          font-weight: 600;
          text-align: right;
        }
        @media (max-width: 860px) {
          .sf-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card panel">
      <span className="panel-title mono">{title}</span>
      <div className="panel-body">{children}</div>
      <style jsx>{`
        .panel {
          padding: 20px;
          transition: transform 0.3s var(--ease-out), border-color 0.3s;
        }
        .panel:hover {
          transform: translateY(-4px);
          border-color: var(--line-accent);
        }
        .panel-title {
          display: block;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-dimmer);
          margin-bottom: 18px;
        }
      `}</style>
    </div>
  );
}
