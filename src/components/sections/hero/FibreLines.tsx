/**
 * Hairline curves evoking coir (coconut fibre) strands. Deterministic geometry
 * (no randomness) so server and client markup always match.
 */

const STRANDS = 14;

function strand(i: number): string {
  const t = i / (STRANDS - 1);
  const y0 = 120 + t * 760;
  const sway = 70 + Math.sin(i * 1.7) * 40;
  const c1y = y0 - sway - t * 90;
  const c2y = y0 + sway * 0.6 + Math.cos(i) * 50;
  const y1 = y0 - 160 + t * 120;
  return `M -40 ${y0.toFixed(1)} C 420 ${c1y.toFixed(1)}, 980 ${c2y.toFixed(1)}, 1640 ${y1.toFixed(1)}`;
}

export function FibreLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="fibre-coir" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#dcc09a" stopOpacity="0" />
          <stop offset="0.45" stopColor="#dcc09a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#dcc09a" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="fibre-husk" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#a8754a" stopOpacity="0" />
          <stop offset="0.5" stopColor="#a8754a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#a8754a" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {Array.from({ length: STRANDS }, (_, i) => (
        <path
          key={i}
          d={strand(i)}
          stroke={i % 3 === 1 ? "url(#fibre-husk)" : "url(#fibre-coir)"}
          strokeWidth={i % 4 === 0 ? 0.9 : 0.5}
          opacity={0.25 + (i % 3) * 0.12}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
