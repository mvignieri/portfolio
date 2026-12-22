// Generative cover art for project cards: deterministic per project id,
// with a different visual language per category.

function seeded(id: string) {
  let h = 2166136261;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 400;
const H = 220;
const r2 = (n: number) => Math.round(n * 100) / 100;

export default function ProjectArt({ id, kind }: { id: string; kind: "ai" | "enterprise" | "product" | "web" }) {
  const rnd = seeded(id);
  const els: React.ReactNode[] = [];

  if (kind === "ai") {
    // Neural graph: layered nodes and weighted edges.
    const layers = 4 + Math.floor(rnd() * 2);
    const nodes: { x: number; y: number }[][] = [];
    for (let l = 0; l < layers; l++) {
      const n = 3 + Math.floor(rnd() * 4);
      nodes.push(
        Array.from({ length: n }, (_, i) => ({
          x: 50 + (l * (W - 100)) / (layers - 1),
          y: H / 2 + (i - (n - 1) / 2) * (H / (n + 1)) + (rnd() - 0.5) * 10,
        })),
      );
    }
    nodes.slice(0, -1).forEach((layer, l) =>
      layer.forEach((a, i) =>
        nodes[l + 1].forEach((b, j) => {
          const wgt = rnd();
          if (wgt > 0.35)
            els.push(
              <line key={`e${l}-${i}-${j}`} x1={r2(a.x)} y1={r2(a.y)} x2={r2(b.x)} y2={r2(b.y)}
                stroke={wgt > 0.85 ? "var(--accent)" : "var(--mint)"} strokeOpacity={r2(wgt * 0.5)} strokeWidth={wgt > 0.85 ? 1.5 : 0.8} />,
            );
        }),
      ),
    );
    nodes.flat().forEach((p, i) =>
      els.push(<circle key={`n${i}`} cx={r2(p.x)} cy={r2(p.y)} r={4 + rnd() * 3} fill="var(--bg)" stroke="var(--text)" strokeWidth="1.2" />),
    );
  } else if (kind === "enterprise") {
    // Data bars + baseline grid.
    const n = 18;
    for (let i = 0; i < n; i++) {
      const bh = 20 + rnd() * (H - 70);
      const x = 30 + i * ((W - 60) / n);
      els.push(
        <rect key={i} x={r2(x)} y={r2(H - 30 - bh)} width={r2((W - 60) / n - 6)} height={r2(bh)}
          fill={i === Math.floor(rnd() * n) ? "var(--accent)" : "var(--mint)"} fillOpacity={r2(0.15 + rnd() * 0.5)} />,
      );
    }
    els.push(<line key="base" x1="20" y1={H - 30} x2={W - 20} y2={H - 30} stroke="var(--text)" strokeOpacity="0.5" />);
  } else if (kind === "web") {
    // Wireframe of a responsive layout.
    const cols = 3 + Math.floor(rnd() * 2);
    els.push(<rect key="hdr" x="30" y="24" width={W - 60} height="14" rx="3" fill="var(--text)" fillOpacity="0.18" />);
    els.push(<rect key="hero" x="30" y="48" width={r2((W - 60) * (0.5 + rnd() * 0.2))} height="56" rx="4" fill="var(--accent)" fillOpacity="0.55" />);
    for (let i = 0; i < cols; i++) {
      const cw = (W - 60 - (cols - 1) * 10) / cols;
      els.push(<rect key={`c${i}`} x={r2(30 + i * (cw + 10))} y="116" width={r2(cw)} height="76" rx="4" fill="none" stroke="var(--mint)" strokeOpacity="0.6" strokeDasharray="4 3" />);
    }
  } else {
    // Product: stacked device frames + flow arrows.
    const devices = 3;
    for (let i = 0; i < devices; i++) {
      const x = 60 + i * 110 + rnd() * 10;
      const y = 30 + rnd() * 20;
      els.push(<rect key={`d${i}`} x={r2(x)} y={r2(y)} width="72" height="150" rx="12" fill="none" stroke="var(--text)" strokeOpacity="0.55" strokeWidth="1.2" />);
      for (let k = 0; k < 4; k++)
        els.push(<rect key={`d${i}r${k}`} x={r2(x + 10)} y={r2(y + 22 + k * 28)} width={r2(30 + rnd() * 22)} height="14" rx="3"
          fill={k === 0 ? "var(--accent)" : "var(--mint)"} fillOpacity={k === 0 ? 0.7 : 0.25} />);
      if (i < devices - 1)
        els.push(<path key={`a${i}`} d={`M${r2(x + 78)} ${r2(y + 75)} q 16 -18 30 0`} fill="none" stroke="var(--accent)" strokeOpacity="0.8" strokeWidth="1.2" />);
    }
  }

  return (
    <svg className="project-art" viewBox={`0 0 ${W} ${H}`} role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`g-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--line)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#g-${id})`} />
      {els}
    </svg>
  );
}
