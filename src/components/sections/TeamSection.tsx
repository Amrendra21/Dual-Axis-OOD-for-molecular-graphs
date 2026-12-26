import { Section } from "@/components/common/Section";
import { AUTHORS } from "@/data/results";

export function TeamSection() {
  return (
    <Section
      id="team"
      eyebrow="Authors"
      title="Research team"
      description="Dept. of CSE(AI), KIET Group of Institutions, Ghaziabad."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AUTHORS.map((a) => (
          <div
            key={a.name}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <h3 className="text-[15px] font-semibold text-[var(--ink)]">{a.name}</h3>
            <p className="mt-1 font-mono text-[11px] text-[var(--ink-subtle)]">
              Dept. of CSE(AI) · KIET
            </p>
            <p className="mt-2 text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">{a.role}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[12.5px] text-[var(--ink-muted)]">
        For code, issues, or reproduction questions, please visit the{" "}
        <a
          href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-2 hover:opacity-80"
          style={{ color: "var(--validity)" }}
        >
          GitHub repository
        </a>
        .
      </p>
    </Section>
  );
}
