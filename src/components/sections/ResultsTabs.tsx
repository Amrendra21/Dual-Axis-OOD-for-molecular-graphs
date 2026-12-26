"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Section } from "@/components/common/Section";
import { AurocCell } from "@/components/viz/AurocCell";
import { Heatmap, type RoutingRow } from "@/components/viz/Heatmap";
import { REGISTRY } from "@/data/results";
import { fmt, toCSV } from "@/lib/format";

export interface SingleScoreRow {
  score: string;
  comparison: string;
  setting: string;
  auroc: number;
  aupr: number;
  fpr95: number;
  auroc_ci_lo: number | null;
  auroc_ci_hi: number | null;
}

export interface SeparationRow {
  novel_split: string;
  setting: string;
  score_id: string;
  score_name: string;
  auroc: number;
  auroc_ci_lo: number | null;
  auroc_ci_hi: number | null;
  aupr: number;
  fpr95: number;
  ci_includes_0_5: boolean;
}

export interface ControlBRow {
  comparison: string;
  setting: string;
  method: string;
  auroc_mean: number;
  auroc_std: number;
  aupr_mean: number;
  fpr95_mean: number;
}

interface ResultsTabsProps {
  singleScore: SingleScoreRow[];
  separation: SeparationRow[];
  controlB: ControlBRow[];
  routingRows: RoutingRow[];
}

const TABS = [
  { id: "validity", label: "Validity (II)" },
  { id: "single", label: "Single-Score (IV)" },
  { id: "classical", label: "Classical (V)" },
  { id: "separation", label: "Separation (VI)" },
  { id: "controlb", label: "Control B (VIII)" },
  { id: "testnovel", label: "Test Novelty (VII)" },
  { id: "fourbox", label: "Four-Box (IX)" },
  { id: "hablation", label: "H-Ablation (III)" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function downloadCSV(filename: string, headers: string[], rows: (string | number | null | undefined)[][]) {
  const csv = toCSV(headers, rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const VALIDITY_ROWS = [
  { split: "corrupt_val (Fam A+B)", model: "GINE Validity V", nPos: 543, auroc: REGISTRY.validityValAuroc.value, ci: REGISTRY.validityValAuroc.ci, aupr: REGISTRY.validityValAupr.value, fpr95: REGISTRY.validityValFpr95.value },
  { split: "corrupt_val (Fam A)", model: "GINE Validity V", nPos: 272, auroc: REGISTRY.validityValFamAAuroc.value, ci: REGISTRY.validityValFamAAuroc.ci, aupr: REGISTRY.validityValFamAAupr.value, fpr95: REGISTRY.validityValFamAFpr95.value },
  { split: "corrupt_val (Fam B)", model: "GINE Validity V", nPos: 271, auroc: REGISTRY.validityValFamBAuroc.value, ci: REGISTRY.validityValFamBAuroc.ci, aupr: REGISTRY.validityValFamBAupr.value, fpr95: REGISTRY.validityValFamBFpr95.value },
  { split: "corrupt_test (Fam A+B+C)", model: "GINE Validity V", nPos: 543, auroc: REGISTRY.validityTestAuroc.value, ci: undefined, aupr: REGISTRY.validityTestAupr.value, fpr95: REGISTRY.validityTestFpr95.value },
  { split: "corrupt_test (Fam A)", model: "GINE Validity V", nPos: 181, auroc: REGISTRY.validityTestFamAAuroc.value, ci: undefined, aupr: REGISTRY.validityTestFamAAupr.value, fpr95: 0.0 },
  { split: "corrupt_test (Fam B)", model: "GINE Validity V", nPos: 181, auroc: REGISTRY.validityTestFamBAuroc.value, ci: undefined, aupr: REGISTRY.validityTestFamBAupr.value, fpr95: 0.0 },
  { split: "corrupt_test (Fam C · Held-out)", model: "GINE Validity V", nPos: 181, auroc: REGISTRY.validityTestFamCAuroc.value, ci: undefined, aupr: REGISTRY.validityTestFamCAupr.value, fpr95: 0.0 },
  { split: "corrupt_val (Fam A+B)", model: "RDKit SanitizeMol", nPos: 543, auroc: REGISTRY.rdkitValAuroc.value, ci: REGISTRY.rdkitValAuroc.ci, aupr: 1.0, fpr95: 0.0 },
];

const CLASSICAL_ROWS = [
  { method: "k-NN (k=5, ECFP4 cosine)", scaffold: REGISTRY.knnScaffold.value, dataset: REGISTRY.knnDataset.value, corrupt: REGISTRY.knnCorrupt.value, note: "Zero-FP cosine distance = 1.0" },
  { method: "Isolation Forest (ECFP4)", scaffold: REGISTRY.ifScaffold.value, dataset: REGISTRY.ifDataset.value, corrupt: REGISTRY.ifCorrupt.value, note: "Inverted: zero-FP enters deep leaves" },
  { method: "Applicability Domain (Centroid)", scaffold: REGISTRY.adScaffold.value, dataset: REGISTRY.adDataset.value, corrupt: REGISTRY.adCorrupt.value, note: "Inverted: zero-FP closer to centroid" },
];

const TEST_NOVEL_ROWS = [
  { split: "novel_scaffold_test (raw)", nPos: 347, auroc: REGISTRY.testNovelScaffoldRaw.value, neg: "id_test (679)" },
  { split: "novel_scaffold_test (matched)", nPos: null, auroc: REGISTRY.testNovelScaffoldMatched.value, neg: "id_test caliper-matched" },
  { split: "novel_dataset_test (raw)", nPos: 198, auroc: REGISTRY.testNovelDatasetRaw.value, neg: "id_test (679)" },
  { split: "novel_dataset_test (matched)", nPos: null, auroc: REGISTRY.testNovelDatasetMatched.value, neg: "id_test caliper-matched" },
];

const H_ABLATION_ROWS = [
  { metric: "Total hydrogen count alone", auroc: REGISTRY.ablationTotalH.value, note: "Near chance" },
  { metric: "Maximum hydrogen count alone", auroc: REGISTRY.ablationMaxH.value, note: "Near chance" },
  { metric: "Mean vertex degree alone", auroc: REGISTRY.ablationMeanDeg.value, note: "Near chance" },
  { metric: "Validity GINE V (zeroed H, inference-time)", auroc: REGISTRY.ablationZeroedH.value, note: "Drops from 0.9959; partial H reliance" },
  { metric: "Validity GINE V (all features)", auroc: REGISTRY.validityValAuroc.value, note: "Full validation reference" },
];

export function ResultsTabs({ singleScore, separation, controlB, routingRows }: ResultsTabsProps) {
  const [active, setActive] = useState<TabId>("validity");

  const metaByTab: Record<TabId, { pos: string; neg: string; dir: string; note?: string }> = {
    validity: {
      pos: "Corrupted graphs (valence violations)",
      neg: "id_val (n=679) or id_test (n=679)",
      dir: "Higher V = more corrupted",
      note: "Family A & B validation metrics follow predictions/val_metrics.json (see discrepancy notes in report). RDKit solves all valence-violating corruptions exactly.",
    },
    single: {
      pos: "corrupt_val / novel_scaffold_val / novel_dataset_val",
      neg: "id_val (n=679 raw; size-matched subset)",
      dir: "Higher score = more anomalous",
      note: "Caliper matching controls heavy-atom count within |Δatoms| ≤ 2.",
    },
    classical: {
      pos: "novel_scaffold_val / novel_dataset_val / corrupt_val",
      neg: "id_val (n=679)",
      dir: "Higher score = more anomalous",
      note: "† The corrupt_val column is a zero-fingerprint artifact, not a valid detector result: corrupted SMILES fail RDKit sanitization and map to all-zero ECFP4 vectors.",
    },
    separation: {
      pos: "corrupt_val (valence-violating)",
      neg: "novel_scaffold_val or novel_dataset_val",
      dir: "Higher score = more corrupted",
      note: "High separation AUROC reflects validity V isolating invalid graphs from valid novel ones—it does not mean novelty itself is detected against id_val.",
    },
    controlb: {
      pos: "novel_scaffold_val / novel_dataset_val / id_val",
      neg: "Control B (train-like holdout, n=1,168)",
      dir: "Higher score = more novel (mean ± SD, seeds 0–2)",
      note: "Notice Control B vs id_val: ECFP4 scores 0.7571 ± 0.0049 (matched), reflecting analog availability.",
    },
    testnovel: {
      pos: "novel_scaffold_test / novel_dataset_test",
      neg: "id_test (n=679 raw; size-matched subset)",
      dir: "Higher Mahalanobis N = more novel",
      note: "Frozen test set scored in Step 5 and reproduced read-only in Steps 8–9.",
    },
    fourbox: {
      pos: "Row split percentages sum to ~100%",
      neg: "Calibrated on id_val 95th percentile",
      dir: "tV = 0.1068, tN = 23.7428",
      note: "Only 3.19% of novel_scaffold_val enters the Novel box, while 98.34% (534/543) of corrupt_val enters Corrupted or Both.",
    },
    hablation: {
      pos: "corrupt_val (n=543)",
      neg: "id_val (n=679)",
      dir: "Higher score = more corrupted",
      note: "Inference-time feature zeroing only (frozen model). Retraining without H features is required for a definitive shortcut test.",
    },
  };

  const handleDownload = () => {
    if (active === "validity") {
      downloadCSV(
        "table2_validity.csv",
        ["split", "model", "n_pos", "auroc", "aupr", "fpr95"],
        VALIDITY_ROWS.map((r) => [r.split, r.model, r.nPos, r.auroc, r.aupr, r.fpr95])
      );
    } else if (active === "single") {
      downloadCSV(
        "table4_single_score.csv",
        ["score", "comparison", "setting", "auroc", "ci_lo", "ci_hi", "aupr", "fpr95"],
        singleScore.map((r) => [r.score, r.comparison, r.setting, r.auroc, r.auroc_ci_lo, r.auroc_ci_hi, r.aupr, r.fpr95])
      );
    } else if (active === "classical") {
      downloadCSV(
        "table5_classical_baselines.csv",
        ["method", "scaffold_auroc", "dataset_auroc", "corrupt_zero_fp_artifact", "note"],
        CLASSICAL_ROWS.map((r) => [r.method, r.scaffold, r.dataset, r.corrupt, r.note])
      );
    } else if (active === "separation") {
      downloadCSV(
        "table6_separation.csv",
        ["novel_split", "setting", "score_name", "auroc", "ci_lo", "ci_hi", "aupr", "fpr95"],
        separation.map((r) => [r.novel_split, r.setting, r.score_name, r.auroc, r.auroc_ci_lo, r.auroc_ci_hi, r.aupr, r.fpr95])
      );
    } else if (active === "controlb") {
      downloadCSV(
        "table8_control_b.csv",
        ["comparison", "setting", "method", "auroc_mean", "auroc_std", "aupr_mean", "fpr95_mean"],
        controlB.map((r) => [r.comparison, r.setting, r.method, r.auroc_mean, r.auroc_std, r.aupr_mean, r.fpr95_mean])
      );
    } else if (active === "testnovel") {
      downloadCSV(
        "table7_test_novelty.csv",
        ["split", "negative_class", "auroc"],
        TEST_NOVEL_ROWS.map((r) => [r.split, r.neg, r.auroc])
      );
    } else if (active === "fourbox") {
      downloadCSV(
        "table9_four_box_routing.csv",
        ["split", "n_total", "normal_pct", "corrupted_pct", "novel_pct", "both_pct"],
        routingRows.map((r) => [
          r.split,
          r.n_total,
          (r.normal_frac * 100).toFixed(2),
          (r.corrupted_frac * 100).toFixed(2),
          (r.novel_frac * 100).toFixed(2),
          (r.both_frac * 100).toFixed(2),
        ])
      );
    } else {
      downloadCSV(
        "table3_h_ablation.csv",
        ["metric", "auroc", "note"],
        H_ABLATION_ROWS.map((r) => [r.metric, r.auroc, r.note])
      );
    }
  };

  // Group single-score rows by score
  const scoresOrder = ["validity", "novelty", "msp", "energy"] as const;
  const scoreLabels: Record<string, string> = {
    validity: "Validity (V)",
    novelty: "Mahalanobis (N)",
    msp: "MSP-like",
    energy: "Energy-like",
  };
  const getSS = (score: string, comparison: string) =>
    singleScore.find((r) => r.score === score && r.comparison === comparison);

  // Control B grouped rows (unique comparison + setting)
  const cbCombos = [
    { comp: "B (neg) vs novel_scaffold_val (pos)", label: "B vs novel_scaffold_val", setting: "matched" },
    { comp: "B (neg) vs novel_scaffold_val (pos)", label: "B vs novel_scaffold_val", setting: "raw" },
    { comp: "B (neg) vs novel_dataset_val (pos)", label: "B vs novel_dataset_val", setting: "matched" },
    { comp: "B (neg) vs novel_dataset_val (pos)", label: "B vs novel_dataset_val", setting: "raw" },
    { comp: "B (neg) vs id_val (pos) [scaffold-novel ID]", label: "B vs id_val [analog control]", setting: "matched" },
    { comp: "B (neg) vs id_val (pos) [scaffold-novel ID]", label: "B vs id_val [analog control]", setting: "raw" },
    { comp: "id_val (neg) vs novel_scaffold_val (pos) [old setup]", label: "id_val vs novel_scaffold_val [old]", setting: "matched" },
  ];
  const getCB = (comp: string, setting: string, method: string) =>
    controlB.find((r) => r.comparison === comp && r.setting === setting && r.method === method);

  const meta = metaByTab[active];

  return (
    <Section
      id="results"
      eyebrow="Benchmark results · processed_v3"
      title="Full experimental tables"
      description="Every table states its positive class, negative class, and score direction. Cells are shaded strictly by semantic band."
    >
      {/* Tabs + CSV Download */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)]">
        <div role="tablist" aria-label="Paper result tables" className="flex min-w-0 max-w-full gap-1 overflow-x-auto pb-px">
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? "border-[var(--validity)] text-[var(--ink)]"
                    : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleDownload}
          className="mb-2 inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
        >
          <Download className="h-3.5 w-3.5" />
          Download CSV
        </button>
      </div>

      {/* Main Table Card */}
      <div className="min-w-0 max-w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        {/* Legend Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              <strong className="font-semibold text-[var(--ink)]">Positive:</strong>{" "}
              <span className="font-mono text-[var(--ink-muted)]">{meta.pos}</span>
            </span>
            <span>
              <strong className="font-semibold text-[var(--ink)]">Negative:</strong>{" "}
              <span className="font-mono text-[var(--ink-muted)]">{meta.neg}</span>
            </span>
            <span>
              <strong className="font-semibold text-[var(--ink)]">Direction:</strong>{" "}
              <span className="font-mono text-[var(--ink-muted)]">{meta.dir}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] text-[var(--ink-subtle)]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm border" style={{ backgroundColor: "var(--weak-bg)", borderColor: "var(--weak-border)" }} />
              0.45–0.60 weak
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm border" style={{ backgroundColor: "var(--surface-muted)", borderColor: "var(--border)" }} />
              other
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm border" style={{ backgroundColor: "var(--works-bg)", borderColor: "var(--works-border)" }} />
              ≥ 0.99 works
            </span>
          </div>
        </div>

        {/* Tab Bodies */}
        <div className="overflow-x-auto p-5">
          {active === "validity" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Split / Family</th>
                  <th className="pb-2.5 pr-4 font-semibold">Model</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">n_pos</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">AUROC</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">AUPR</th>
                  <th className="pb-2.5 text-right font-semibold">FPR95</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {VALIDITY_ROWS.map((r) => (
                  <tr key={`${r.split}-${r.model}`}>
                    <td className="py-3 pr-4 font-mono text-[12px] text-[var(--ink)]">{r.split}</td>
                    <td className="py-3 pr-4 text-[var(--ink-muted)]">{r.model}</td>
                    <td className="py-3 pr-4 text-right font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">{r.nPos}</td>
                    <td className="py-3 pr-4 text-right">
                      <AurocCell value={r.auroc} ci={r.ci} />
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-[13px] tabular-nums text-[var(--ink)]">{fmt(r.aupr)}</td>
                    <td className="py-3 text-right font-mono text-[13px] tabular-nums text-[var(--ink)]">{fmt(r.fpr95)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {active === "single" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Score</th>
                  <th className="pb-2.5 pr-3 text-right font-semibold">corrupt_val (raw)</th>
                  <th className="pb-2.5 pr-3 text-right font-semibold">scaffold (raw)</th>
                  <th className="pb-2.5 pr-3 text-right font-semibold">scaffold (matched)</th>
                  <th className="pb-2.5 pr-3 text-right font-semibold">SIDER (raw)</th>
                  <th className="pb-2.5 text-right font-semibold">SIDER (matched)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {scoresOrder.map((sc) => {
                  const c = getSS(sc, "corrupt_val_all");
                  const sr = getSS(sc, "novel_scaffold_val");
                  const sm = getSS(sc, "novel_scaffold_val_matched");
                  const dr = getSS(sc, "novel_dataset_val");
                  const dm = getSS(sc, "novel_dataset_val_matched");
                  return (
                    <tr key={sc}>
                      <td className="py-3 pr-4 font-semibold text-[var(--ink)] whitespace-nowrap">{scoreLabels[sc]}</td>
                      {[c, sr, sm, dr, dm].map((cell, i) => (
                        <td key={i} className="py-3 pr-3 last:pr-0 text-right">
                          {cell ? (
                            <AurocCell
                              value={cell.auroc}
                              ci={
                                cell.auroc_ci_lo != null && cell.auroc_ci_hi != null
                                  ? [cell.auroc_ci_lo, cell.auroc_ci_hi]
                                  : undefined
                              }
                            />
                          ) : (
                            "—"
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {active === "classical" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Classical Baseline</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">Scaffold Novelty</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">SIDER Dataset</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">corrupt_val†</th>
                  <th className="pb-2.5 font-semibold">Artifact Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {CLASSICAL_ROWS.map((r) => (
                  <tr key={r.method}>
                    <td className="py-3 pr-4 font-semibold text-[var(--ink)]">{r.method}</td>
                    <td className="py-3 pr-4 text-right"><AurocCell value={r.scaffold} /></td>
                    <td className="py-3 pr-4 text-right"><AurocCell value={r.dataset} /></td>
                    <td className="py-3 pr-4 text-right"><AurocCell value={r.corrupt} artifactNote /></td>
                    <td className="py-3 text-[12px] text-[var(--ink-muted)]">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {active === "separation" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Score (size-matched)</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">vs novel_scaffold_val</th>
                  <th className="pb-2.5 text-right font-semibold">vs novel_dataset_val</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {[
                  "rdkit_binary",
                  "validity_score",
                  "z_combined",
                  "novelty_score",
                  "msp_score",
                  "energy_score",
                  "graph_size",
                  "degree_entropy",
                ].map((sid) => {
                  const sc = separation.find((r) => r.setting === "matched" && r.novel_split === "novel_scaffold_val" && r.score_id === sid);
                  const ds = separation.find((r) => r.setting === "matched" && r.novel_split === "novel_dataset_val" && r.score_id === sid);
                  if (!sc || !ds) return null;
                  return (
                    <tr key={sid}>
                      <td className="py-3 pr-4 font-semibold text-[var(--ink)]">{sc.score_name}</td>
                      <td className="py-3 pr-4 text-right">
                        <AurocCell
                          value={sc.auroc}
                          ci={sc.auroc_ci_lo != null && sc.auroc_ci_hi != null ? [sc.auroc_ci_lo, sc.auroc_ci_hi] : undefined}
                        />
                      </td>
                      <td className="py-3 text-right">
                        <AurocCell
                          value={ds.auroc}
                          ci={ds.auroc_ci_lo != null && ds.auroc_ci_hi != null ? [ds.auroc_ci_lo, ds.auroc_ci_hi] : undefined}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {active === "controlb" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Comparison</th>
                  <th className="pb-2.5 pr-3 font-semibold">Eval</th>
                  <th className="pb-2.5 pr-3 text-right font-semibold">ECFP4</th>
                  <th className="pb-2.5 pr-3 text-right font-semibold">GNN Mahalanobis</th>
                  <th className="pb-2.5 text-right font-semibold">Graph Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {cbCombos.map((c) => {
                  const e = getCB(c.comp, c.setting, "ECFP4");
                  const m = getCB(c.comp, c.setting, "Mahalanobis_Retrained");
                  const g = getCB(c.comp, c.setting, "GraphSize");
                  return (
                    <tr key={`${c.comp}-${c.setting}`}>
                      <td className="py-3 pr-4 font-mono text-[12px] text-[var(--ink)]">{c.label}</td>
                      <td className="py-3 pr-3 font-mono text-[11px] uppercase text-[var(--ink-subtle)]">{c.setting}</td>
                      <td className="py-3 pr-3 text-right"><AurocCell value={e?.auroc_mean ?? null} std={e?.auroc_std} /></td>
                      <td className="py-3 pr-3 text-right"><AurocCell value={m?.auroc_mean ?? null} std={m?.auroc_std} /></td>
                      <td className="py-3 text-right"><AurocCell value={g?.auroc_mean ?? null} std={g?.auroc_std} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {active === "testnovel" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Frozen Test Split</th>
                  <th className="pb-2.5 pr-4 font-semibold">Negative Reference</th>
                  <th className="pb-2.5 text-right font-semibold">Mahalanobis N AUROC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {TEST_NOVEL_ROWS.map((r) => (
                  <tr key={r.split}>
                    <td className="py-3 pr-4 font-mono text-[12px] text-[var(--ink)]">{r.split}</td>
                    <td className="py-3 pr-4 text-[var(--ink-muted)]">{r.neg}</td>
                    <td className="py-3 text-right"><AurocCell value={r.auroc} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {active === "fourbox" && <Heatmap rows={routingRows} />}

          {active === "hablation" && (
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="pb-2.5 pr-4 font-semibold">Evaluated Metric / Model</th>
                  <th className="pb-2.5 pr-4 text-right font-semibold">AUROC</th>
                  <th className="pb-2.5 font-semibold">Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {H_ABLATION_ROWS.map((r) => (
                  <tr key={r.metric}>
                    <td className="py-3 pr-4 font-semibold text-[var(--ink)]">{r.metric}</td>
                    <td className="py-3 pr-4 text-right"><AurocCell value={r.auroc} /></td>
                    <td className="py-3 text-[12px] text-[var(--ink-muted)]">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {meta.note && (
          <div className="border-t border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3 text-[12px] text-[var(--ink-muted)]">
            {meta.note}
          </div>
        )}
      </div>
    </Section>
  );
}
