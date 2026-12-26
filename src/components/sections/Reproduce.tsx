import { Section } from "@/components/common/Section";
import { CopyButton } from "@/components/common/CopyButton";
import { BIBTEX } from "@/data/results";

const TREE = `Dual-Axis-OOD-Detection/
├── src/              # GINE models, Mahalanobis, eval
├── step10_dual_axis/ # Baselines, routing, val CSV
├── step11_control/   # Control B & size audits
├── predictions/      # val & test metrics JSON
├── paper/            # main.tex, bib, 7 figures
├── tests/            # Automated regression suites
└── web/              # Static companion site (out/)`;

const SETUP_CMD = `git clone https://github.com/Amrendra21/Dual-Axis-OOD-Detection.git
cd Dual-Axis-OOD-Detection
python -m venv .venv
source .venv/bin/activate
# Windows: .\\.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt`;

const AUDIT_CMD = `python paper/run_complete_audit.py
python paper/validate_tex.py
python step10_dual_axis/single_score_baselines.py`;

export function Reproduce() {
  return (
    <Section
      id="reproduce"
      eyebrow="Open code & citation"
      title="Reproduce and cite"
      description="All CSV/JSON artifacts power this site directly. Note that trained model checkpoints are excluded from git because .gitignore ignores checkpoints/."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-[14px] font-semibold text-[var(--ink)]">Repository layout</h3>
            <span className="font-mono text-[11px] text-[var(--ink-subtle)]">MIT License</span>
          </div>
          <pre className="overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3.5 font-mono text-[12px] leading-[1.6] text-[var(--ink)]">
            {TREE}
          </pre>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-[var(--ink)]">Clone &amp; install</h3>
              <CopyButton text={SETUP_CMD} />
            </div>
            <pre className="overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 font-mono text-[11.5px] leading-[1.6] text-[var(--ink)]">
              {SETUP_CMD}
            </pre>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-[var(--ink)]">Run audits &amp; validation</h3>
              <CopyButton text={AUDIT_CMD} />
            </div>
            <pre className="overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 font-mono text-[11.5px] leading-[1.6] text-[var(--ink)]">
              {AUDIT_CMD}
            </pre>
            <p className="mt-2 text-[11.5px] text-[var(--ink-subtle)]">
              Note: <code className="font-mono">step11_control/part_b_control_experiment.py</code> (singular) runs the Control B experiment.
            </p>
          </div>
        </div>
      </div>

      {/* Documents & Integrity Reports */}
      <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold text-[var(--ink)]">Paper &amp; integrity reports (PDF)</h3>
          <a href="/paper" className="font-mono text-[11px] font-semibold underline underline-offset-2" style={{ color: "var(--validity)" }}>
            Open full viewer →
          </a>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <a
            href="/paper.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[12.5px] transition-colors hover:border-[var(--border-strong)]"
          >
            <p className="font-semibold text-[var(--ink)]">Final Research Paper</p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-subtle)]">7 pp · 343 KB PDF</p>
          </a>
          <a
            href="/paper/similarity-index-report.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[12.5px] transition-colors hover:border-[var(--border-strong)]"
          >
            <p className="font-semibold text-[var(--ink)]">Similarity Index Report</p>
            <p className="mt-0.5 font-mono text-[11px]" style={{ color: "var(--works)" }}>3% similarity · Turnitin</p>
          </a>
          <a
            href="/paper/ai-plag-report.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[12.5px] transition-colors hover:border-[var(--border-strong)]"
          >
            <p className="font-semibold text-[var(--ink)]">AI Writing Report</p>
            <p className="mt-0.5 font-mono text-[11px]" style={{ color: "var(--works)" }}>*% (&lt; 20% threshold)</p>
          </a>
        </div>
      </div>

      {/* BibTeX */}
      <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold text-[var(--ink)]">BibTeX citation</h3>
          <CopyButton text={BIBTEX} label="Copy BibTeX" />
        </div>
        <pre className="overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3.5 font-mono text-[12px] leading-[1.6] text-[var(--ink)]">
          {BIBTEX}
        </pre>
      </div>
    </Section>
  );
}
