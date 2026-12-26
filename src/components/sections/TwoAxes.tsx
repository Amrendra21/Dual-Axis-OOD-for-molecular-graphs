import { Compass, ShieldAlert } from "lucide-react";
import { Section } from "@/components/common/Section";
import { VerdictChip } from "@/components/common/VerdictChip";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { FourBoxDiagram } from "@/components/viz/FourBoxDiagram";

const CONTRIBUTIONS = [
  "A curated benchmark (processed_v3) of 10,140 graphs with three synthetic valence-corruption families (one held out) and two kinds of valid novelty, with size-matched comparisons.",
  "Evidence that MSP-like and energy-like scores from a toxicity GINE are near chance on corruptions and weak or inconsistent on novelty. An RDKit rule solves the valence corruptions; a fine-tuned GINE matches it closely but does not exceed it.",
  "Fingerprint and applicability-domain baselines that are weak for novelty (with zero-fingerprint artifacts on corruptions), plus an inference-time hydrogen-feature sensitivity ablation.",
  "A diagnosis of why novelty evaluation is unreliable here: id_val is not a train-like reference, Mahalanobis scores correlate with molecule size (r = 0.6945), and Control B mainly measures analog availability.",
  "Four-box routing results showing that only the validity axis performs well in the current pipeline.",
];

export function TwoAxes() {
  return (
    <Section
      id="axes"
      eyebrow="Conceptual framing"
      title="Two distinct failure modes, not one"
      description="Molecular distribution shift separates into physical invalidity and valid unfamiliarity—two conditions that call for opposite downstream actions."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <SpotlightCard
          accent="validity"
          className="min-w-0 p-6"
        >
          <div className="h-[3px] -mx-6 -mt-6 mb-5" style={{ backgroundColor: "var(--validity)" }} aria-hidden="true" />
          <div className="flex items-center justify-between gap-2">
            <VerdictChip variant="validity">Axis 1 · Validity (V)</VerdictChip>
            <ShieldAlert className="h-5 w-5" style={{ color: "var(--validity)" }} aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-[18px] font-semibold text-[var(--ink)]">
            Reject structurally invalid graphs
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
            Graphs violating basic chemical valence rules (e.g., pentavalent carbon or hypervalent
            oxygen after a bond edit or atom swap). They are unphysical inputs, not discoveries.
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-3 text-[12px]">
            <div>
              <dt className="font-mono uppercase text-[var(--ink-subtle)]">Example</dt>
              <dd className="mt-0.5 text-[var(--ink)]">Family A bond inflation</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-[var(--ink-subtle)]">Action</dt>
              <dd className="mt-0.5 font-semibold" style={{ color: "var(--validity)" }}>
                Reject before prediction
              </dd>
            </div>
          </dl>
        </SpotlightCard>

        <SpotlightCard
          accent="novelty"
          className="min-w-0 p-6"
        >
          <div className="h-[3px] -mx-6 -mt-6 mb-5" style={{ backgroundColor: "var(--novelty)" }} aria-hidden="true" />
          <div className="flex items-center justify-between gap-2">
            <VerdictChip variant="novelty">Axis 2 · Novelty (N)</VerdictChip>
            <Compass className="h-5 w-5" style={{ color: "var(--novelty)" }} aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-[18px] font-semibold text-[var(--ink)]">
            Route valid but unfamiliar molecules
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
            Chemically valid molecules drawn from unseen Bemis–Murcko scaffolds (Tox21) or an
            external clinical domain (SIDER). They should never be silently discarded.
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-3 text-[12px]">
            <div>
              <dt className="font-mono uppercase text-[var(--ink-subtle)]">Example</dt>
              <dd className="mt-0.5 text-[var(--ink)]">Unseen scaffold / SIDER drug</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-[var(--ink-subtle)]">Action</dt>
              <dd className="mt-0.5 font-semibold" style={{ color: "var(--novelty)" }}>
                Send to expert review
              </dd>
            </div>
          </dl>
        </SpotlightCard>
      </div>

      <div className="mt-5">
        <FourBoxDiagram />
      </div>

      <div className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
          Contributions of this diagnostic study
        </p>
        <ol className="space-y-2.5 text-[14px] leading-[1.55] text-[var(--ink-muted)]">
          {CONTRIBUTIONS.map((item, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="font-mono text-[12px] font-semibold text-[var(--ink-subtle)] tabular-nums pt-0.5">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
