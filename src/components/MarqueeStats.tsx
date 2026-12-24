"use client";

const ITEMS = [
  "DNG RAW + JPEG",
  "C++23 image core",
  "NDK r30 · NEON SIMD",
  "Camera2 manual pipeline",
  "Live RGB + luma histogram",
  "Focus peaking, computed in native code",
  "5 composition grids",
  "5 frame guides",
  "Zoom 1×–8×",
  "Kelvin white balance",
];

export default function MarqueeStats() {
  const line = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {line.map((item, i) => (
          <span className="marquee-item" key={i}>
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
      <style jsx>{`
        .marquee {
          position: relative;
          border-block: 1px solid var(--line);
          background: var(--bg-soft);
          overflow: hidden;
          padding-block: 18px;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }
        .marquee-track {
          display: flex;
          width: max-content;
          gap: 48px;
          animation: marquee-scroll 38s linear infinite;
        }
        .marquee:hover .marquee-track {
          animation-play-state: paused;
        }
        .marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 13.5px;
          letter-spacing: 0.01em;
          color: var(--text-dim);
          white-space: nowrap;
        }
        .marquee-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--amber);
          flex: none;
        }
        @keyframes marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
