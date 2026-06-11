// Server component: the hero "demand field". Question nodes are clustered by
// topic — filled green = answered from content, hollow lime = a content gap.
// Layout is fully deterministic (no Math.random) so server and client markup
// match, and the pop-in is pure CSS (reduced-motion safe).

type NodeType = "ans" | "gap";

type FieldNode = { type: NodeType; nx: number; ny: number; delay: number };

type Cluster = {
  x: number;
  y: number;
  label: string;
  ans: number;
  gap: number;
  gapNote: boolean;
  total: number;
  hubR: number;
  nodes: FieldNode[];
};

const CLUSTERS = [
  { x: 150, y: 135, label: "Pricing", ans: 11, gap: 1, gapNote: false },
  { x: 372, y: 120, label: "Returns", ans: 7, gap: 2, gapNote: false },
  { x: 138, y: 330, label: "Setup", ans: 8, gap: 1, gapNote: false },
  { x: 380, y: 340, label: "Integrations", ans: 2, gap: 7, gapNote: true },
];

function buildField(): Cluster[] {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  let delay = 0;

  return CLUSTERS.map((c) => {
    const total = c.ans + c.gap;
    const hubR = 16 + total * 1.6;

    const types: NodeType[] = [];
    for (let i = 0; i < total; i++) types.push(i < c.ans ? "ans" : "gap");

    // Fisher–Yates shuffle (engine-independent, unlike sort + random)
    for (let i = types.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [types[i], types[j]] = [types[j], types[i]];
    }

    const nodes: FieldNode[] = types.map((type, i) => {
      const ang = (i / total) * Math.PI * 2 + rnd() * 0.8;
      const rad = hubR * 0.45 + rnd() * hubR * 0.55;
      const node: FieldNode = {
        type,
        nx: c.x + Math.cos(ang) * rad,
        ny: c.y + Math.sin(ang) * rad,
        delay,
      };
      delay += 34;
      return node;
    });

    return { ...c, total, hubR, nodes };
  });
}

const FIELD = buildField();

export default function DemandField() {
  return (
    <div
      aria-hidden
      className="relative max-[880px]:order-2 rounded-[18px] border border-line bg-gradient-to-b from-white to-[#f7faf2] px-[18px] pt-[18px] pb-4 shadow-[0_30px_60px_-34px_rgba(20,51,31,0.30),0_2px_6px_rgba(20,51,31,0.04)]"
    >
      <div className="flex items-center justify-between px-1.5 pt-0.5 pb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted max-[520px]:flex-wrap max-[520px]:gap-1.5">
        <span>demand_field · last 30 days</span>
        <span className="inline-flex items-center gap-[7px] text-leafdeep">
          <span className="h-[7px] w-[7px] rounded-full bg-lime animate-[pulse-ring_2.4s_infinite]" />
          logging
        </span>
      </div>

      <svg
        viewBox="0 0 520 470"
        role="img"
        aria-label="A field of visitor questions clustered by topic, with answered questions filled and unanswered gaps shown as hollow rings."
        className="block h-auto w-full"
      >
        {FIELD.map((c, ci) => (
          <g key={ci}>
            <circle
              cx={c.x}
              cy={c.y}
              r={c.hubR}
              fill={c.gapNote ? "rgba(119,189,32,0.10)" : "rgba(57,166,80,0.08)"}
              stroke={c.gapNote ? "rgba(119,189,32,0.45)" : "rgba(57,166,80,0.30)"}
              strokeWidth={1}
              strokeDasharray={c.gapNote ? "4 4" : undefined}
            />

            {c.nodes.map((n, ni) => (
              <line
                key={`l-${ni}`}
                x1={c.x}
                y1={c.y}
                x2={n.nx}
                y2={n.ny}
                className="stroke-line"
                strokeWidth={1}
                fill="none"
              />
            ))}

            {c.nodes.map((n, ni) => (
              <circle
                key={`n-${ni}`}
                cx={n.nx}
                cy={n.ny}
                r={n.type === "ans" ? 5.4 : 5.2}
                className="node-anim"
                style={{
                  animation: `node-in 0.55s cubic-bezier(0.16,0.84,0.44,1) ${n.delay}ms backwards`,
                }}
                fill={n.type === "ans" ? "#39a650" : "#ffffff"}
                stroke={n.type === "ans" ? undefined : "#77bd20"}
                strokeWidth={n.type === "ans" ? undefined : 2}
              />
            ))}

            <text
              x={c.x}
              y={c.y + c.hubR + 17}
              textAnchor="middle"
              className="fill-ink2 font-mono text-[11px] tracking-[0.04em]"
            >
              {c.label}
            </text>
            <text
              x={c.x}
              y={c.y + c.hubR + 31}
              textAnchor="middle"
              className="fill-muted font-mono text-[10px]"
            >
              {c.total} questions
            </text>
            {c.gapNote && (
              <text
                x={c.x}
                y={c.y + c.hubR + 45}
                textAnchor="middle"
                className="fill-pine font-mono text-[9.5px] tracking-[0.08em]"
              >
                ⚠ {c.gap} gaps
              </text>
            )}
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap gap-[22px] px-1.5 pt-3 pb-0.5 font-mono text-[11.5px] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-[11px] w-[11px] rounded-full bg-leaf" />
          Answered from content
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-[11px] w-[11px] rounded-full border-[1.8px] border-lime" />
          Unanswered — content gap
        </span>
      </div>
    </div>
  );
}
