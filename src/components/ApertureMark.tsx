"use client";

/**
 * The CineRaw aperture mark, rebuilt from the shipped brand SVG
 * (public/assets/brand/craw_symbol.svg) as six independent blades so each
 * one can flutter on its own pivot — a six-blade iris breathing slowly,
 * exactly like the one on the app icon, used as the site's recurring motif.
 */
const BLADES = [
  { id: "b1", d: "M160.81,97.53L250.26,97.53A126,126 0 0 1 224.9,208.54Z", from: "#BE1129", to: "#FF4459" },
  { id: "b2", d: "M170.79,141.18L215.52,218.65A126,126 0 0 1 106.7,252.19Z", from: "#BE1129", to: "#FF4459" },
  { id: "b3", d: "M137.98,171.65L93.25,249.11A126,126 0 0 1 9.8,171.65Z", from: "#BE1129", to: "#FF4459" },
  { id: "b4", d: "M95.19,158.47L5.74,158.47A126,126 0 0 1 31.1,47.46Z", from: "#BE1129", to: "#FF4459" },
  { id: "b5", d: "M85.21,114.82L40.48,37.35A126,126 0 0 1 149.3,3.81Z", from: "#BE1129", to: "#FF4459" },
  { id: "b6", d: "M118.02,84.35L162.75,6.89A126,126 0 0 1 246.2,84.35Z", from: "#BE1129", to: "#FF4459" },
];

export default function ApertureMark({
  size = 48,
  spin = true,
  className,
}: {
  size?: number;
  spin?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 256 256"
      role="img"
      aria-label="CineRaw"
      className={className}
      style={{ overflow: "visible" }}
    >
      <defs>
        {BLADES.map((b, i) => (
          <linearGradient key={b.id} id={`${b.id}-grad`} gradientUnits="userSpaceOnUse" x1="60" y1="60" x2="196" y2="196">
            <stop offset="0" stopColor={b.from} />
            <stop offset="1" stopColor={b.to} />
          </linearGradient>
        ))}
      </defs>
      <g className={spin ? "aperture-spin" : undefined} style={{ transformOrigin: "128px 128px" }}>
        {BLADES.map((b, i) => (
          <path
            key={b.id}
            d={b.d}
            fill={`url(#${b.id}-grad)`}
            className="aperture-blade"
            style={{
              transformOrigin: "128px 128px",
              animationDelay: `${i * 0.22}s`,
            }}
          />
        ))}
      </g>
      <style jsx>{`
        .aperture-spin {
          animation: aperture-rotate 48s linear infinite;
        }
        .aperture-blade {
          animation: aperture-breathe 3.6s ease-in-out infinite alternate;
        }
        @keyframes aperture-rotate {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes aperture-breathe {
          from {
            transform: rotate(0deg) scale(1);
          }
          to {
            transform: rotate(-7deg) scale(0.965);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .aperture-spin,
          .aperture-blade {
            animation: none;
          }
        }
      `}</style>
    </svg>
  );
}
