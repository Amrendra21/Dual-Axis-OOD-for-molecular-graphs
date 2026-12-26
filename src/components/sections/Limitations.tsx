import { Section } from "@/components/common/Section";
import { VerdictChip } from "@/components/common/VerdictChip";

const LIMITATIONS = [
  {
    title: "One dataset and one backbone",
    body: "Primary experiments run on Tox21 (with SIDER as external shift) using a single 4-layer GINE architecture. Broad generalization across other datasets or graph encoders is untested.",
  },
  {
    title: "Synthetic valence-violating corruptions only",
    body: "Families A, B, and C all introduce explicit valence errors caught by RDKit SanitizeMol. Valence-preserving structural corruptions (e.g., ring strain, stereochemistry flips) are untested.",
  },
  {
    title: "Learned detector adds no power over RDKit here",
    body: "On these valence-violating corruptions, RDKit achieves 1.0000 AUROC while GINE V reaches 0.9959. The neural detector is a differentiable surrogate, not an improvement over chemical rules.",
  },
  {
    title: "Weak novelty axis (effectively single-axis)",
    body: "Because GNN Mahalanobis collapses under size matching (0.5087 ± 0.0103) and flags only 3.19% of novel scaffolds, the working router operates reliably along the validity axis only.",
  },
  {
    title: "Reference-population problem",
    body: "Scaffold-disjoint id_val is not a train-like reference. Control B fixes overlap for cyclic molecules but introduces analog-availability bias toward multi-exemplar training scaffolds.",
  },
  {
    title: "No multiplicity correction; i.i.d. bootstrap CIs",
    body: "Reported 95% percentile bootstrap intervals treat molecules as independent draws, and no Bonferroni/Holm correction was applied across multiple comparisons.",
  },
  {
    title: "Test set accessed more than once (4 stages)",
    body: "Initial split locking (Steps 1–3), first scoring in Step 5 (predictions/test_metrics.json), read-only regression audits in Steps 8–9, and documentation cross-checks. Never used for tuning.",
  },
  {
    title: "No comparison to GOOD-D, GNNSafe, or single-score routing",
    body: "We did not re-implement external graph OOD methods or test whether two-axis routing outperforms a tuned single-score router.",
  },
];

const FUTURE_WORK = [
  "Integrate ECFP4 Tanimoto (or another topology-aware novelty score) into the four-box router and evaluate recall/precision trade-offs.",
  "Construct valence-preserving synthetic corruption families (protocol sketched in step11_control/PART_C_PROTOCOL.md).",
  "Retrain the GINE validity detector from scratch with hydrogen-count features completely removed to measure shortcut dependence.",
  "Repeat the diagnostic protocol across additional benchmarks (QM9, PCBA, MolHIV) and contrastive/self-supervised backbones.",
];

export function Limitations() {
  return (
    <Section
      id="limitations"
      eyebrow="Scientific integrity & scope"
      title="Limitations and scope"
      description="All findings are strictly scoped to one dataset (Tox21/SIDER), one GINE backbone, and synthetic valence-violating corruptions."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {LIMITATIONS.map((item, idx) => (
          <div
            key={item.title}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                <span className="mr-2 font-mono text-[11px] text-[var(--ink-subtle)]">
                  L{idx + 1}
                </span>
                {item.title}
              </h3>
              <VerdictChip variant="weak">Scope</VerdictChip>
            </div>
            <p className="mt-2 text-[13px] leading-[1.55] text-[var(--ink-muted)]">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
          Future work
        </p>
        <ul className="grid grid-cols-1 gap-2.5 text-[13.5px] leading-[1.55] text-[var(--ink-muted)] md:grid-cols-2">
          {FUTURE_WORK.map((fw, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="font-mono text-[11px] font-semibold text-[var(--ink-subtle)] pt-0.5">
                F{i + 1}
              </span>
              <span>{fw}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
