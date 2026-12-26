import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, ExternalLink, FileCode2, FileText, Github, ShieldCheck } from "lucide-react";
import { CopyButton } from "@/components/common/CopyButton";
import { VerdictChip } from "@/components/common/VerdictChip";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BIBTEX } from "@/data/results";

export const metadata: Metadata = {
  title: "Paper, Integrity Reports & Figures — Dual-Axis OOD Detection",
  description:
    "Read and download the compiled IEEE research paper PDF, Turnitin similarity and AI-writing reports, LaTeX source, and all 7 publication figures.",
};

const FIGURES = [
  { file: "pipeline_diagram.png", caption: "Fig. 1 — Dual-axis OOD detection pipeline." },
  { file: "split_diagram.png", caption: "Fig. 2 — processed_v3 dataset partitioning and split structure (10,140 graphs)." },
  { file: "fig1_score_distributions.png", caption: "Fig. 3 — Empirical distributions of Validity (V) and Novelty (N) across validation splits." },
  { file: "fig2_separation_auroc.png", caption: "Fig. 4 — Size-matched corrupted vs. novel separation AUROC." },
  { file: "fig3_four_box_heatmap.png", caption: "Fig. 5 — Four-box operational routing heatmap (Table IX)." },
  { file: "fig4_control_b_auroc.png", caption: "Fig. 6 — Control B vs. historical id_val evaluation (seeds 0–2)." },
  { file: "fig5_novelty_vs_size.png", caption: "Fig. 7 — Mahalanobis novelty score vs. heavy-atom count (r = 0.6945 on id_val)." },
];

const DOCUMENTS = [
  {
    title: "Final Research Paper (IEEE)",
    meta: "7 pages · PDF · 343 KB",
    description: "Complete compiled IEEE manuscript covering methodology, results, diagnostics, and limitations.",
    href: "/paper.pdf",
    badge: "Paper",
    variant: "validity" as const,
    accent: "validity" as const,
  },
  {
    title: "Similarity Index Report",
    meta: "10 pages · Turnitin · 3% overall",
    description: "2% internet sources, 2% publications, 1% student papers across the submitted manuscript.",
    href: "/paper/similarity-index-report.pdf",
    badge: "3% Match",
    variant: "works" as const,
    accent: "works" as const,
  },
  {
    title: "AI Writing Assessment Report",
    meta: "9 pages · Turnitin · *% (< 20%)",
    description: "Report shows *% detected as AI — below Turnitin's 20% surfacing threshold.",
    href: "/paper/ai-plag-report.pdf",
    badge: "< 20% AI",
    variant: "works" as const,
    accent: "works" as const,
  },
];

export default function PaperPage() {
  return (
    <div className="container-page py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to overview
      </Link>

      <div className="mt-6 max-w-[72ch]">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
          Compiled manuscript &amp; integrity reports
        </p>
        <h1 className="mt-2 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[2.15rem]">
          Dual-Axis Out-of-Distribution Detection for Molecular Graphs
        </h1>
        <p className="mt-2 text-[15px] text-[var(--ink-muted)]">
          Disentangling Chemical Invalidity from Scaffold Novelty
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/paper.pdf"
            download="Dual-Axis-OOD-Paper.pdf"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2 text-[13px] font-semibold text-[var(--bg)] hover:opacity-90"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
          <a
            href="/paper.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            <ExternalLink className="h-4 w-4" />
            Open in new tab
          </a>
          <a
            href="/paper/main.tex"
            download
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            <FileCode2 className="h-4 w-4" />
            LaTeX source
          </a>
          <a
            href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection/tree/main/paper"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>

      {/* 3 Document Cards (Paper + Similarity + AI Report) */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {DOCUMENTS.map((doc) => (
          <SpotlightCard key={doc.href} accent={doc.accent} className="flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)]">
                  {doc.accent === "validity" ? (
                    <FileText className="h-4 w-4" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" style={{ color: "var(--works)" }} />
                  )}
                </div>
                <VerdictChip variant={doc.variant}>{doc.badge}</VerdictChip>
              </div>
              <h2 className="mt-3 text-[15px] font-semibold text-[var(--ink)]">{doc.title}</h2>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-subtle)]">{doc.meta}</p>
              <p className="mt-2 text-[12.5px] leading-[1.55] text-[var(--ink-muted)]">
                {doc.description}
              </p>
            </div>
            <div className="mt-4 flex flex-nowrap gap-2 border-t border-[var(--border)] pt-3">
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
              >
                <ExternalLink className="h-3 w-3" />
                View PDF
              </a>
              <a
                href={doc.href}
                download
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <Download className="h-3 w-3" />
                Download
              </a>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Embedded Research Paper PDF Viewer */}
      <div className="mt-8 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" style={{ color: "var(--works)" }} aria-hidden="true" />
            <span className="font-mono text-[12px] font-semibold text-[var(--ink)]">
              paper.pdf — Embedded viewer
            </span>
          </div>
          <a
            href="/paper.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-[var(--ink-muted)] underline underline-offset-2 hover:text-[var(--ink)]"
          >
            Open full screen
          </a>
        </div>
        <iframe
          src="/paper.pdf#view=FitH"
          title="Dual-Axis OOD Detection IEEE research paper PDF"
          className="h-[680px] w-full bg-[var(--bg)]"
        />
      </div>

      {/* Abstract */}
      <div className="mt-8 max-w-[72ch] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
          Abstract
        </h2>
        <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
          Out-of-distribution (OOD) detection for molecular graphs is commonly treated as a
          monolithic task with a single scalar score. In this diagnostic empirical study on
          10,140 molecular graphs from Tox21 and SIDER, we separate structural chemical
          invalidity (valence violations) from valid scaffold and dataset novelty. Conventional
          MSP-like and energy-like scores derived from a toxicity GINE perform near chance on
          corruptions (0.5191 and 0.4763). While an RDKit rule detects these synthetic valence
          corruptions exactly (1.0000) and a fine-tuned GINE detector matches it closely
          (0.9959 [0.9924, 0.9986] val; 0.9968 held-out Family C test), the novelty axis
          remains weak: id_val is scaffold-disjoint and not train-like, GNN Mahalanobis
          correlates strongly with heavy-atom count (r = 0.6945 on id_val) and collapses under
          size matching against Control B (0.5087 ± 0.0103), and ECFP4 (0.8440 ± 0.0051)
          largely reflects analog availability. Four-box routing quarantines 98.34% (534/543)
          of corrupted validation graphs but flags only 3.19% of novel scaffolds.
        </p>
      </div>

      {/* Publication Figures */}
      <div className="mt-10">
        <h2 className="mb-4 text-[18px] font-semibold text-[var(--ink)]">
          Publication figures (7)
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FIGURES.map((fig) => (
            <figure
              key={fig.file}
              className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/figures/${fig.file}`}
                alt={fig.caption}
                className="w-full h-auto bg-white object-contain"
                loading="lazy"
              />
              <figcaption className="border-t border-[var(--border)] px-4 py-3 text-[12.5px] text-[var(--ink-muted)]">
                {fig.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* BibTeX */}
      <div className="mt-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="text-[14px] font-semibold text-[var(--ink)]">BibTeX</h2>
          <CopyButton text={BIBTEX} label="Copy BibTeX" />
        </div>
        <pre className="overflow-x-auto rounded border border-[var(--border)] bg-[var(--surface-muted)] p-3.5 font-mono text-[12px] leading-[1.6] text-[var(--ink)]">
          {BIBTEX}
        </pre>
      </div>
    </div>
  );
}
