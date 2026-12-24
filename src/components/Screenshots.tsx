import fs from "node:fs";
import path from "node:path";
import Reveal from "./Reveal";
import ScreenshotFrame from "./ScreenshotFrame";

const EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function readScreens(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "screens");
    return fs
      .readdirSync(dir)
      .filter((f) => EXTS.has(path.extname(f).toLowerCase()))
      .sort()
      .map((f) => `/screens/${f}`);
  } catch {
    return [];
  }
}

export default function Screenshots() {
  const screens = readScreens();

  return (
    <section id="screenshots" className="section">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">05 — Preview</span>
          <h2 className="section-title">
            On a real sensor, <span className="gradient-text">not a mockup.</span>
          </h2>
          <p className="section-lede">
            {screens.length > 0
              ? "Captured on-device, straight out of the app."
              : "Device captures are on the way. Until then, here's the interface rebuilt to spec from the app's own resources — same colours, same layout."}
          </p>
        </Reveal>

        {screens.length > 0 ? (
          <div className="shot-grid">
            {screens.map((src, i) => (
              <Reveal key={src} delay={i * 0.05} y={24}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`CineRaw screenshot ${i + 1}`} className="shot-img" loading="lazy" />
              </Reveal>
            ))}
          </div>
        ) : (
          <ScreenshotFrame />
        )}
      </div>
    </section>
  );
}
