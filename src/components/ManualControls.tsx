"use client";

import Reveal from "./Reveal";

const ROWS = [
  { control: "ISO", key: "SENSOR_SENSITIVITY", range: "SENSOR_INFO_SENSITIVITY_RANGE", cond: "CONTROL_AE_MODE = OFF" },
  {
    control: "Shutter speed",
    key: "SENSOR_EXPOSURE_TIME",
    range: "SENSOR_INFO_EXPOSURE_TIME_RANGE + SENSOR_FRAME_DURATION",
    cond: "CONTROL_AE_MODE = OFF",
  },
  {
    control: "EV compensation",
    key: "CONTROL_AE_EXPOSURE_COMPENSATION",
    range: "CONTROL_AE_COMPENSATION_STEP",
    cond: "only while auto-exposure is active",
  },
  {
    control: "White balance",
    key: "COLOR_CORRECTION_GAINS",
    range: "{R, Gb, Gr, B} via TRANSFORM_MATRIX",
    cond: "Kelvin → RGB gains, computed natively",
  },
  {
    control: "Focus",
    key: "LENS_FOCUS_DISTANCE",
    range: "LENS_INFO_MINIMUM_FOCUS_DISTANCE",
    cond: "CONTROL_AF_MODE = OFF · tap-to-focus uses AF_REGIONS + AF_TRIGGER",
  },
  {
    control: "Zoom",
    key: "SCALER_CROP_REGION",
    range: "1×–8×, centred on the active array",
    cond: "pinch gesture or slider",
  },
  { control: "Torch", key: "FLASH_MODE_TORCH", range: "—", cond: "FLASH_INFO_AVAILABLE" },
];

export default function ManualControls() {
  return (
    <section id="control" className="section section-alt">
      <div className="wrap">
        <div className="control-head">
          <Reveal>
            <span className="eyebrow">02 — Under the hood</span>
            <h2 className="section-title">
              Real Camera2 keys. <span className="gradient-text">No pretend manual mode.</span>
            </h2>
            <p className="section-lede">
              Drag the sliders in the viewfinder above — each one maps straight to the Camera2 capture
              request key your sensor actually exposes. Leave manual exposure untouched and whichever of
              shutter or ISO you didn&apos;t set holds the last metered value, the way shutter/aperture
              priority works on a real camera.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="control-table-wrap card">
            <table className="control-table">
              <thead>
                <tr>
                  <th>Control</th>
                  <th>Capture key</th>
                  <th>Range / detail</th>
                  <th>Condition</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.control}>
                    <td className="ct-control">{r.control}</td>
                    <td>
                      <code className="mono ct-key">{r.key}</code>
                    </td>
                    <td className="ct-dim mono">{r.range}</td>
                    <td className="ct-dim">{r.cond}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="control-foot">
            Every preview frame&apos;s <code className="mono ct-key">CaptureResult</code> feeds the HUD —
            ISO, shutter, EV, focus distance, zoom and AF/AE state, read live, the same readout shown in
            the viewfinder above.
          </p>
        </Reveal>
      </div>

      <style jsx>{`
        .section-alt {
          background: var(--bg-soft);
          border-block: 1px solid var(--line);
        }
        .control-head {
          max-width: 760px;
          margin-bottom: 48px;
        }
        .control-table-wrap {
          overflow-x: auto;
          padding: 8px;
        }
        .control-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 720px;
        }
        .control-table th {
          text-align: left;
          font-size: 11.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dimmer);
          font-weight: 600;
          padding: 16px 18px;
          border-bottom: 1px solid var(--line);
        }
        .control-table td {
          padding: 16px 18px;
          border-bottom: 1px solid var(--line);
          font-size: 14.5px;
          vertical-align: top;
        }
        .control-table tr:last-child td {
          border-bottom: none;
        }
        .control-table tbody tr {
          transition: background 0.2s;
        }
        .control-table tbody tr:hover {
          background: rgba(255, 179, 0, 0.045);
        }
        .ct-control {
          font-weight: 650;
          color: var(--text);
          white-space: nowrap;
        }
        .ct-key {
          color: var(--amber-strong);
          font-size: 13px;
          background: rgba(255, 179, 0, 0.08);
          padding: 2px 7px;
          border-radius: 6px;
        }
        .ct-dim {
          color: var(--text-dim);
          font-size: 13.5px;
        }
        .control-foot {
          margin-top: 28px;
          font-size: 14.5px;
          color: var(--text-dim);
          max-width: 70ch;
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
