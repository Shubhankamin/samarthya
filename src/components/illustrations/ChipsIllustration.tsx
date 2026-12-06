import { cn } from "@/lib/cn";
import { cubic, seeded } from "@/lib/random";

/**
 * Illustrated Coco Husk Chips flowing along the brand's S-curve, with coir
 * strands and champagne motes. Deterministic (seeded) so server and client
 * markup always match. `id` prefixes gradient ids so several instances can
 * share a page.
 */

type Pt = readonly [number, number];
const P0: Pt = [55, 470];
const P1: Pt = [200, 130];
const P2: Pt = [400, 660];
const P3: Pt = [575, 170];
const TONES = ["dark", "mid", "light"] as const;

type ChipShape = { points: string; tone: (typeof TONES)[number]; fibres: string[] };

function buildChips(count: number): ChipShape[] {
  const rand = seeded(42);
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const swell = Math.sin(Math.PI * t);
    const [bx, by] = cubic(P0, P1, P2, P3, t);
    const spread = 18 + 74 * swell;
    const cx = bx + (rand() - 0.5) * spread * 1.4;
    const cy = by + (rand() - 0.5) * spread * 1.6;
    const r = (11 + rand() * 12) * (0.5 + 0.65 * swell);
    const rot = rand() * Math.PI;
    const aspect = 0.65 + rand() * 0.3;
    const at = (x: number, y: number) =>
      [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)] as const;

    const sides = 5 + Math.floor(rand() * 3);
    const pts: string[] = [];
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const rr = r * (0.75 + rand() * 0.4);
      const [x, y] = at(Math.cos(a) * rr, Math.sin(a) * rr * aspect);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const fibres = Array.from({ length: 3 }, (_, f) => {
      const off = (f - 1) * r * aspect * 0.4;
      const len = r * (0.5 + rand() * 0.3);
      const [x1, y1] = at(-len, off);
      const [x2, y2] = at(len, off + (rand() - 0.5) * 2);
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    });

    return { points: pts.join(" "), tone: TONES[Math.floor(rand() * TONES.length)], fibres };
  });
}

function buildStrands(): string[] {
  const rand = seeded(1234);
  return Array.from({ length: 6 }, () => {
    const j = () => (rand() - 0.5) * 70;
    return `M ${P0[0]} ${(P0[1] + j() * 0.3).toFixed(1)} C ${(P1[0] + j()).toFixed(1)} ${(P1[1] + j()).toFixed(1)}, ${(P2[0] + j()).toFixed(1)} ${(P2[1] + j()).toFixed(1)}, ${P3[0]} ${(P3[1] + j() * 0.3).toFixed(1)}`;
  });
}

function buildMotes(): { cx: string; cy: string; r: string }[] {
  const rand = seeded(77);
  return Array.from({ length: 14 }, () => {
    const [x, y] = cubic(P0, P1, P2, P3, rand());
    return {
      cx: (x + (rand() - 0.5) * 160).toFixed(1),
      cy: (y + (rand() - 0.5) * 160).toFixed(1),
      r: (0.8 + rand() * 1.4).toFixed(2),
    };
  });
}

const chips = buildChips(46);
const strands = buildStrands();
const motes = buildMotes();

type ChipsIllustrationProps = { id: string; className?: string };

export function ChipsIllustration({ id, className }: ChipsIllustrationProps) {
  const g = (tone: string) => `${id}-husk-${tone}`;
  return (
    <svg aria-hidden viewBox="0 0 620 620" fill="none" className={cn("size-full", className)}>
      <defs>
        <linearGradient id={g("dark")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#74502f" />
          <stop offset="1" stopColor="#3e2a1a" />
        </linearGradient>
        <linearGradient id={g("mid")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8754a" />
          <stop offset="1" stopColor="#5a3d26" />
        </linearGradient>
        <linearGradient id={g("light")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c49468" />
          <stop offset="1" stopColor="#8b5e3c" />
        </linearGradient>
      </defs>

      {strands.map((d, i) => (
        <path key={i} d={d} stroke={i % 2 ? "#a8754a" : "#dcc09a"} strokeWidth={0.8} opacity={0.35} />
      ))}

      {chips.map((chip, i) => (
        <g key={i}>
          <polygon
            points={chip.points}
            fill={`url(#${g(chip.tone)})`}
            stroke="#dcc09a"
            strokeOpacity={0.25}
            strokeWidth={0.6}
            strokeLinejoin="round"
          />
          {chip.fibres.map((d, f) => (
            <path key={f} d={d} stroke="#dcc09a" strokeOpacity={0.3} strokeWidth={0.5} strokeLinecap="round" />
          ))}
        </g>
      ))}

      {motes.map((m, i) => (
        <circle key={i} cx={m.cx} cy={m.cy} r={m.r} fill="#d8bf98" opacity={0.55} />
      ))}
    </svg>
  );
}
