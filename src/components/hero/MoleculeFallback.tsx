export function MoleculeFallback({ className }: { className?: string }) {
  const atoms: { cx: number; cy: number; r: number; fill: string }[] = [
    { cx: 120, cy: 130, r: 10, fill: "#64748B" },
    { cx: 162, cy: 106, r: 10, fill: "#64748B" },
    { cx: 204, cy: 130, r: 11, fill: "#2563EB" },
    { cx: 204, cy: 178, r: 10, fill: "#64748B" },
    { cx: 162, cy: 202, r: 10, fill: "#64748B" },
    { cx: 120, cy: 178, r: 10, fill: "#64748B" },
    // Second ring (novelty scaffold)
    { cx: 248, cy: 106, r: 11, fill: "#7C3AED" },
    { cx: 292, cy: 124, r: 10, fill: "#7C3AED" },
    { cx: 294, cy: 172, r: 10, fill: "#64748B" },
    { cx: 252, cy: 196, r: 10, fill: "#64748B" },
    // Branches
    { cx: 82, cy: 108, r: 8, fill: "#94A3B8" },
    { cx: 84, cy: 200, r: 8, fill: "#94A3B8" },
    { cx: 162, cy: 64, r: 9, fill: "#2563EB" },
    { cx: 162, cy: 244, r: 8, fill: "#94A3B8" },
    { cx: 332, cy: 100, r: 9, fill: "#7C3AED" },
    { cx: 334, cy: 194, r: 8, fill: "#94A3B8" },
    { cx: 368, cy: 126, r: 7, fill: "#94A3B8" },
    { cx: 56, cy: 126, r: 6.5, fill: "#CBD5E1" },
    { cx: 266, cy: 68, r: 7, fill: "#94A3B8" },
    { cx: 252, cy: 238, r: 7, fill: "#CBD5E1" },
  ];

  const bonds: [number, number, boolean?][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
    [2, 6, true], // highlighted valence-violation bond
    [6, 7], [7, 8], [8, 9], [9, 3],
    [0, 10], [5, 11], [1, 12], [4, 13],
    [7, 14], [8, 15], [14, 16], [10, 17], [6, 18], [9, 19],
  ];

  return (
    <svg
      viewBox="0 0 420 300"
      className={className}
      role="img"
      aria-label="Schematic molecular graph showing a highlighted valence-violation bond in muted crimson"
    >
      <g opacity="0.16">
        <circle cx="210" cy="150" r="118" fill="none" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="210" cy="150" r="76" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      </g>
      {bonds.map(([a, b, isBroken], i) => {
        const A = atoms[a];
        const B = atoms[b];
        if (isBroken) {
          const mx = (A.cx + B.cx) / 2;
          const my = (A.cy + B.cy) / 2;
          return (
            <g key={i}>
              <line x1={A.cx} y1={A.cy} x2={mx - 4} y2={my + 2} stroke="var(--bond-break)" strokeWidth="3.2" strokeLinecap="round" />
              <line x1={mx + 4} y1={my - 2} x2={B.cx} y2={B.cy} stroke="var(--bond-break)" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx={mx} cy={my} r="10" fill="none" stroke="var(--bond-break)" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.7" />
            </g>
          );
        }
        return (
          <line
            key={i}
            x1={A.cx}
            y1={A.cy}
            x2={B.cx}
            y2={B.cy}
            stroke="#94A3B8"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        );
      })}
      {atoms.map((a, i) => (
        <circle
          key={i}
          cx={a.cx}
          cy={a.cy}
          r={a.r}
          fill={a.fill}
          stroke="var(--surface)"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
