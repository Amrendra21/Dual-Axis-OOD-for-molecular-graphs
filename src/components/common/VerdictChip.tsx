import { cn } from "@/lib/utils";

export type VerdictVariant = "works" | "weak" | "validity" | "novelty" | "neutral";

const STYLES: Record<VerdictVariant, React.CSSProperties> = {
  works: {
    color: "var(--works)",
    backgroundColor: "var(--works-bg)",
    borderColor: "var(--works-border)",
  },
  weak: {
    color: "var(--weak)",
    backgroundColor: "var(--weak-bg)",
    borderColor: "var(--weak-border)",
  },
  validity: {
    color: "var(--validity)",
    backgroundColor: "var(--validity-bg)",
    borderColor: "var(--validity-border)",
  },
  novelty: {
    color: "var(--novelty)",
    backgroundColor: "var(--novelty-bg)",
    borderColor: "var(--novelty-border)",
  },
  neutral: {
    color: "var(--neutral)",
    backgroundColor: "var(--neutral-bg)",
    borderColor: "var(--neutral-border)",
  },
};

interface VerdictChipProps {
  variant?: VerdictVariant;
  children: React.ReactNode;
  className?: string;
}

export function VerdictChip({ variant = "neutral", children, className }: VerdictChipProps) {
  return (
    <span
      style={STYLES[variant]}
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide uppercase border whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  );
}
