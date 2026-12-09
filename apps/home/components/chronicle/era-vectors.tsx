import type { EventEra } from "@/lib/schema";

const W = 1600;
const H = 900;

type P = React.SVGProps<SVGPathElement> & { g?: number };
function Line({ g = 0, ...p }: P) {
  return (
    <path
      data-draw={g}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      {...p}
    />
  );
}

function sine(x0: number, x1: number, y: number, amp: number, waves: number, phase = 0) {
  const steps = 80;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const yy = y + Math.sin(t * Math.PI * 2 * waves + phase) * amp;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${yy.toFixed(1)}`;
  }
  return d;
}

function gearPath(cx: number, cy: number, r: number, teeth: number) {
  const pts: string[] = [];
  const n = teeth * 4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = i % 4 === 1 || i % 4 === 2 ? r * 1.16 : r;
    pts.push(`${i === 0 ? "M" : "L"}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join("") + "Z";
}

function DeepTime() {
  const figures = [0, 1, 2, 3].map((i) => {
    const x = 330 + i * 300;
    const lean = (3 - i) * 7; // upright over time
    const h = 150 + i * 28;
    const hx = x + lean * 1.4;
    return (
      <g key={i} transform={`translate(0 ${560 - h})`}>
        <Line g={2 + i} d={`M${x} ${h + 120} L${x + lean * 0.4} ${h + 60} L${hx} ${h}`} />
        <circle data-rise cx={hx} cy={h - 22} r={18} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" />
        <Line g={2 + i} d={`M${x + lean * 0.4} ${h + 60} L${x - 34} ${h + 140} M${x + lean * 0.4} ${h + 60} L${x + 38} ${h + 140}`} />
        <Line g={2 + i} d={`M${hx - 2} ${h + 12} L${hx - 40 + i * 4} ${h + 70 + lean} M${hx - 2} ${h + 12} L${hx + 38} ${h + 66 + lean * 0.5}`} />
      </g>
    );
  });
  return (
    <>
      <Line g={0} d={`M0 700 C 240 640, 380 740, 620 690 S 1000 640, 1220 700 S 1500 690, ${W} 660`} />
      <Line g={0} d={`M0 760 C 300 720, 520 800, 820 750 S 1280 720, ${W} 770`} opacity={0.5} />
      {figures}
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse
          key={i}
          data-rise
          cx={160 + i * 106}
          cy={i % 2 ? 826 : 806}
          rx={18}
          ry={9}
          fill="currentColor"
          opacity={0.5}
          transform={`rotate(-12 ${160 + i * 106} ${i % 2 ? 826 : 806})`}
        />
      ))}
    </>
  );
}

function Prehistory() {
  const bison =
    "M300 520 C 300 440, 380 400, 470 410 C 520 340, 600 330, 640 380 C 700 380, 760 400, 800 450 C 860 470, 900 520, 880 580 L 860 700 L 830 700 L 820 610 L 740 610 L 720 700 L 690 700 L 680 600 C 600 620, 480 620, 420 600 L 400 700 L 370 700 L 360 590 C 320 580, 300 560, 300 520 Z";
  return (
    <>
      <Line g={0} d={bison} strokeWidth={3} />
      <Line g={1} d="M380 470 C 430 450, 480 470, 520 500 M640 400 C 660 380, 690 392, 700 420" opacity={0.7} />
      <g transform="translate(700 -30) scale(0.7)">
        <Line g={2} d={bison} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <Line
          key={i}
          g={3}
          d={`M${1020 + i * 26} 360 L${1022 + i * 26} 250 M${1020 + i * 26} 360 C ${1030 + i * 26} 330, ${1046 + i * 26} 330, ${1048 + i * 26} 300`}
        />
      ))}
      <Line g={4} d="M980 640 C 1120 520, 1280 760, 1420 560 S 1560 420, 1560 420" strokeDasharray="2 14" />
      <Line g={5} d="M120 180 C 300 80, 560 120, 700 230" opacity={0.6} />
      {[
        [120, 180],
        [330, 98],
        [560, 118],
        [700, 230],
      ].map(([x, y], i) => (
        <circle key={i} data-rise cx={x} cy={y} r={7} fill="currentColor" />
      ))}
    </>
  );
}

function EarlyStates() {
  const tri = (cx: number, base: number, w: number, h: number) =>
    `M${cx - w / 2} ${base} L${cx} ${base - h} L${cx + w / 2} ${base} Z`;
  const wedge = (x: number, y: number) => `M${x} ${y} l 20 0 l -10 34 z`;
  return (
    <>
      <Line g={0} d={tri(900, 700, 640, 460)} />
      <Line g={1} d={tri(900, 700, 480, 345)} opacity={0.55} />
      <Line g={1} d={tri(1260, 700, 360, 258)} />
      <Line g={1} d={tri(560, 700, 300, 215)} />
      <Line g={2} d="M0 760 L1600 760" />
      <Line g={3} d={sine(0, W, 810, 14, 7)} opacity={0.6} />
      {Array.from({ length: 26 }).map((_, i) => (
        <Line key={i} g={4 + Math.floor(i / 9)} d={wedge(150 + (i % 9) * 36, 130 + Math.floor(i / 9) * 56)} />
      ))}
    </>
  );
}

function Classical() {
  const arches = Array.from({ length: 7 }).map((_, i) => {
    const x = 180 + i * 190;
    return (
      <g key={i}>
        <Line g={1} d={`M${x} 700 L${x} 430 A 95 95 0 0 1 ${x + 190} 430 L${x + 190} 700`} />
        <Line g={0} d={`M${x - 14} 700 L${x + 14} 700 M${x - 14} 430 L${x + 14} 430`} />
      </g>
    );
  });
  let key = "M180 180";
  for (let i = 0; i < 22; i++) key += ` l 0 -30 l 30 0 l 0 60 l 30 0 l 0 -90`;
  return (
    <>
      <Line g={0} d="M120 700 L1560 700" strokeWidth={3} />
      {arches.slice(0, 6)}
      <Line g={2} d="M120 780 L1560 780 M120 800 L1560 800" opacity={0.5} />
      <Line g={3} d={key} opacity={0.7} transform="translate(0 40)" />
    </>
  );
}

function Postclassical() {
  const cx = 800;
  const cy = 450;
  const points = Array.from({ length: 8 }).map((_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 150 : 330;
    return `${i === 0 ? "M" : "L"}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  });
  return (
    <>
      <circle data-draw={0} cx={cx} cy={cy} r={360} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      <circle data-draw={0} cx={cx} cy={cy} r={300} fill="none" stroke="currentColor" strokeWidth={2} opacity={0.6} vectorEffect="non-scaling-stroke" />
      <g data-spin={120} data-origin={`${cx} ${cy}`}>
        <Line g={1} d={`${points.join("")}Z`} />
        <circle data-draw={1} cx={cx} cy={cy} r={210} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </g>
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i / 36) * Math.PI * 2;
        const r1 = 360;
        const r2 = i % 3 === 0 ? 330 : 345;
        return (
          <Line
            key={i}
            g={2}
            d={`M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)} L${(cx + Math.cos(a) * r2).toFixed(1)} ${(cy + Math.sin(a) * r2).toFixed(1)}`}
          />
        );
      })}
      <Line g={3} d="M60 800 C 400 640, 640 860, 980 740 S 1400 640, 1560 720" strokeDasharray="3 14" />
    </>
  );
}

function EarlyModern() {
  const cx = 800;
  const cy = 450;
  return (
    <>
      <circle data-rise cx={cx} cy={cy} r={22} fill="currentColor" />
      {[1, 2, 3, 4].map((i) => (
        <g key={i} data-spin={i % 2 ? 360 : -300} data-origin={`${cx} ${cy}`}>
          <ellipse data-draw={i - 1} cx={cx} cy={cy} rx={110 + i * 95} ry={50 + i * 48} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" transform={`rotate(${-14 + i * 6} ${cx} ${cy})`} />
          <circle cx={cx + 110 + i * 95} cy={cy} r={9 - i} fill="currentColor" transform={`rotate(${-14 + i * 6} ${cx} ${cy})`} />
        </g>
      ))}
      {Array.from({ length: 9 }).map((_, row) => (
        <Line key={row} g={4} d={`M70 ${620 + row * 28} L${210 + ((row * 37) % 120)} ${620 + row * 28}`} opacity={0.6} />
      ))}
    </>
  );
}

function Modern() {
  return (
    <>
      <g data-spin={180} data-origin="520 540">
        <Line g={0} d={gearPath(520, 540, 200, 14)} />
        <circle data-draw={0} cx={520} cy={540} r={60} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </g>
      <g data-spin={-270} data-origin="905 440">
        <Line g={1} d={gearPath(905, 440, 120, 9)} />
        <circle data-draw={1} cx={905} cy={440} r={36} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </g>
      <Line g={2} d="M0 800 L1600 800 M0 830 L1600 830" />
      {Array.from({ length: 40 }).map((_, i) => (
        <Line key={i} g={3} d={`M${i * 42} 796 L${i * 42 + 14} 834`} opacity={0.6} />
      ))}
      <Line g={4} d={sine(1060, 1560, 260, 36, 5)} />
      <Line g={4} d={sine(1060, 1560, 330, 36, 5, Math.PI)} opacity={0.6} />
      <Line g={5} d="M1100 120 L1560 120" strokeDasharray="4 16" />
    </>
  );
}

function Contemporary() {
  const steps = 60;
  let a = "";
  let b = "";
  const rungs: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = 140 + t * 620;
    const ya = 450 + Math.sin(t * Math.PI * 4) * 150;
    const yb = 450 - Math.sin(t * Math.PI * 4) * 150;
    a += `${i ? "L" : "M"}${x.toFixed(1)} ${ya.toFixed(1)}`;
    b += `${i ? "L" : "M"}${x.toFixed(1)} ${yb.toFixed(1)}`;
    if (i % 3 === 0) rungs.push(`M${x.toFixed(1)} ${ya.toFixed(1)} L${x.toFixed(1)} ${yb.toFixed(1)}`);
  }
  const nodes: [number, number][] = [
    [1000, 240], [1160, 180], [1320, 280], [1480, 200], [1100, 400], [1260, 470], [1420, 420], [1040, 620], [1210, 700], [1400, 640], [1520, 760],
  ];
  const edges = [[0,1],[1,2],[2,3],[0,4],[1,4],[1,5],[2,5],[2,6],[3,6],[4,5],[5,6],[4,7],[5,8],[6,9],[7,8],[8,9],[9,10],[6,10]];
  return (
    <>
      <Line g={0} d={a} strokeWidth={3} />
      <Line g={0} d={b} strokeWidth={3} />
      <Line g={1} d={rungs.join("")} opacity={0.6} />
      {edges.map(([i, j], k) => (
        <Line key={k} g={2 + Math.floor(k / 6)} d={`M${nodes[i][0]} ${nodes[i][1]} L${nodes[j][0]} ${nodes[j][1]}`} opacity={0.7} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} data-rise cx={x} cy={y} r={8} fill="currentColor" />
      ))}
      <Line g={4} d="M120 820 C 500 520, 900 880, 1500 80" strokeDasharray="2 12" opacity={0.8} />
    </>
  );
}

const MAP: Record<EventEra, () => React.JSX.Element> = {
  "deep-time": DeepTime,
  prehistory: Prehistory,
  "early-states": EarlyStates,
  classical: Classical,
  postclassical: Postclassical,
  "early-modern": EarlyModern,
  modern: Modern,
  contemporary: Contemporary,
};

export function EraVectors({ era, className }: { era: EventEra; className?: string }) {
  const Art = MAP[era];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <Art />
    </svg>
  );
}
