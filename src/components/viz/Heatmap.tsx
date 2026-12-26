import { fmtPct } from "@/lib/format";

export interface RoutingRow {
  split: string;
  n_total: number;
  normal_frac: number;
  corrupted_frac: number;
  novel_frac: number;
  both_frac: number;
}

const COLS: { key: keyof Pick<RoutingRow, "normal_frac" | "corrupted_frac" | "novel_frac" | "both_frac">; label: string; colorVar: string }[] = [
  { key: "normal_frac", label: "Normal", colorVar: "5, 150, 105" },
  { key: "corrupted_frac", label: "Corrupted", colorVar: "37, 99, 235" },
  { key: "novel_frac", label: "Novel", colorVar: "124, 58, 237" },
  { key: "both_frac", label: "Both", colorVar: "217, 119, 6" },
];

export function Heatmap({ rows }: { rows: RoutingRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-[var(--border)]">
            <th className="py-2.5 pr-4 font-semibold text-[var(--ink)]">Split (n)</th>
            {COLS.map((c) => (
              <th key={c.key} className="px-2 py-2.5 text-center font-semibold text-[var(--ink)]">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {rows.map((row) => (
            <tr key={row.split}>
              <td className="py-2.5 pr-4 font-mono text-[12px] text-[var(--ink)] whitespace-nowrap">
                {row.split}{" "}
                <span className="text-[var(--ink-subtle)]">(n={row.n_total})</span>
              </td>
              {COLS.map((c) => {
                const frac = row[c.key];
                const pct = frac * 100;
                const isLowNovelWarning =
                  row.split === "novel_scaffold_val" && c.key === "novel_frac";
                const alpha = Math.min(0.32, Math.max(0.03, frac * 0.34));
                const bg = isLowNovelWarning
                  ? "var(--weak-bg)"
                  : `rgba(${c.colorVar}, ${alpha.toFixed(3)})`;
                const border = isLowNovelWarning
                  ? "1px solid var(--weak-border)"
                  : "1px solid var(--border)";
                return (
                  <td key={c.key} className="px-1.5 py-2">
                    <div
                      style={{ backgroundColor: bg, border }}
                      className="flex items-center justify-center rounded py-2 font-mono text-[12px] font-semibold tabular-nums text-[var(--ink)]"
                    >
                      <span style={isLowNovelWarning ? { color: "var(--weak)" } : undefined}>
                        {fmtPct(pct, 2)}
                      </span>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
