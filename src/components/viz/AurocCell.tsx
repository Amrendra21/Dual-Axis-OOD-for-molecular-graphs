import { classifyAuroc, fmt, fmtCI } from "@/lib/format";
import { cn } from "@/lib/utils";

interface AurocCellProps {
  value: number | null;
  ci?: [number, number] | null;
  std?: number | null;
  artifactNote?: boolean;
  className?: string;
}

export function AurocCell({ value, ci, std, artifactNote = false, className }: AurocCellProps) {
  if (value == null) {
    return <span className="font-mono text-[12px] text-[var(--ink-subtle)]">—</span>;
  }

  const band = artifactNote ? "neutral" : classifyAuroc(value);
  const style: React.CSSProperties =
    band === "works"
      ? { color: "var(--works)", backgroundColor: "var(--works-bg)", borderColor: "var(--works-border)" }
      : band === "weak"
      ? { color: "var(--weak)", backgroundColor: "var(--weak-bg)", borderColor: "var(--weak-border)" }
      : { color: "var(--ink)", backgroundColor: "var(--surface-muted)", borderColor: "var(--border)" };

  return (
    <div className={cn("inline-flex flex-col items-end gap-0.5", className)}>
      <span
        style={style}
        className="inline-block rounded border px-2 py-0.5 font-mono text-[13px] font-semibold tabular-nums"
      >
        {fmt(value, 4)}
        {std != null ? ` ± ${std.toFixed(4)}` : ""}
        {artifactNote ? "†" : ""}
      </span>
      {ci && (
        <span className="font-mono text-[10px] text-[var(--ink-subtle)] tabular-nums">
          {fmtCI(ci, 3)}
        </span>
      )}
    </div>
  );
}
