export function fmt(v: number, digits = 4): string {
  return v.toFixed(digits);
}

export function fmtPct(v: number, digits = 2): string {
  return `${v.toFixed(digits)}%`;
}

export function fmtCI(ci: [number, number], digits = 3): string {
  return `[${ci[0].toFixed(digits)}, ${ci[1].toFixed(digits)}]`;
}

export type AurocBand = "works" | "weak" | "neutral";

export function classifyAuroc(v: number): AurocBand {
  if (v >= 0.99) return "works";
  if (v >= 0.45 && v <= 0.6) return "weak";
  return "neutral";
}

export function toCSV(headers: string[], rows: (string | number | null | undefined)[][]): string {
  const esc = (cell: string | number | null | undefined) => {
    const s = cell == null ? "" : String(cell);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
}
