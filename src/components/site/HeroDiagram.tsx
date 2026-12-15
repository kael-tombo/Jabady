/**
 * Hero visual: an abstract systems diagram — four layers (operations → data →
 * intelligence → decisions) connected by circuit paths with a travelling signal.
 * Server-rendered SVG, decorative (aria-hidden), animation disabled by
 * prefers-reduced-motion via globals.css.
 */
const layers = [
  { y: 52, label: 'DECISIONS', nodes: [150, 300, 450] },
  { y: 152, label: 'INTELLIGENCE', nodes: [100, 225, 375, 500] },
  { y: 252, label: 'DATA', nodes: [75, 175, 300, 425, 525] },
  { y: 352, label: 'OPERATIONS', nodes: [60, 150, 240, 330, 420, 510] },
];

function links() {
  const out: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let l = 0; l < layers.length - 1; l++) {
    const top = layers[l];
    const bottom = layers[l + 1];
    bottom.nodes.forEach((x, i) => {
      // connect each lower node to the nearest one or two upper nodes
      const sorted = [...top.nodes].sort((a, b) => Math.abs(a - x) - Math.abs(b - x));
      out.push({ x1: x, y1: bottom.y, x2: sorted[0], y2: top.y });
      if (i % 2 === 0 && sorted[1] !== undefined) out.push({ x1: x, y1: bottom.y, x2: sorted[1], y2: top.y });
    });
  }
  return out;
}

const edges = links();
const signalEdges = [1, 4, 7, 10, 13, 16];

export default function HeroDiagram() {
  return (
    <svg viewBox="0 0 600 404" aria-hidden className="h-auto w-full" fill="none">
      {layers.map((layer) => (
        <g key={layer.label}>
          <line x1="20" x2="580" y1={layer.y} y2={layer.y} stroke="white" strokeOpacity="0.06" />
          <text x="20" y={layer.y - 12} fill="white" fillOpacity="0.55" fontSize="14" letterSpacing="1.4" style={{ fontFamily: 'var(--font-mono)' }}>
            {layer.label}
          </text>
        </g>
      ))}
      {edges.map((e, i) => {
        const mid = (e.y1 + e.y2) / 2;
        const d = `M${e.x1} ${e.y1} C${e.x1} ${mid}, ${e.x2} ${mid}, ${e.x2} ${e.y2}`;
        return (
          <g key={i}>
            <path d={d} stroke="white" strokeOpacity="0.16" strokeWidth="1" />
            {signalEdges.includes(i) && (
              <path d={d} stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" className="signal-path" style={{ animationDelay: `${(i % 5) * -1.2}s` }} />
            )}
          </g>
        );
      })}
      {layers.map((layer, li) =>
        layer.nodes.map((x, ni) => {
          const key = li === 0 && ni === 1;
          return (
            <g key={`${li}-${ni}`}>
              <rect x={x - 5} y={layer.y - 5} width="10" height="10" rx="1.5" fill="var(--color-ink)" stroke={key ? 'var(--color-accent)' : 'white'} strokeOpacity={key ? 1 : 0.5} />
              {key && <rect x={x - 11} y={layer.y - 11} width="22" height="22" rx="3" stroke="var(--color-accent)" strokeOpacity="0.4" className="node-breathe" />}
            </g>
          );
        }),
      )}
    </svg>
  );
}
