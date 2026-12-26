/**
 * SINGLE SOURCE OF TRUTH for every numerical result displayed on the site.
 * Every numeric entry carries `value`, optional `ci` or `std`, `label`, `source`
 * (repo-relative artifact path or "paper"), and `paperRef` (e.g. "Table II").
 *
 * Verified automatically before every build by `scripts/verify-numbers.mjs`.
 * Do NOT hand-type experimental metrics into React components.
 */

export interface MetricEntry {
  key: string;
  value: number;
  ci?: [number, number];
  std?: number;
  label: string;
  source: string;
  paperRef: string;
}

export const REGISTRY = {
  // --- Benchmark overview (Table I) ---
  totalGraphs: {
    key: "totalGraphs",
    value: 10140,
    label: "Total graphs in processed_v3",
    source: "processed_v3/tables/master_table.csv",
    paperRef: "Table I",
  },
  idTrainN: {
    key: "idTrainN",
    value: 5432,
    label: "id_train graphs",
    source: "processed_v3/tables/master_table.csv",
    paperRef: "Table I",
  },
  idValN: {
    key: "idValN",
    value: 679,
    label: "id_val graphs",
    source: "predictions/val_metrics.json",
    paperRef: "Table I",
  },
  idTestN: {
    key: "idTestN",
    value: 679,
    label: "id_test graphs",
    source: "predictions/test_metrics.json",
    paperRef: "Table I",
  },
  corruptTrainN: {
    key: "corruptTrainN",
    value: 1086,
    label: "corrupt_train graphs (543 A + 543 B)",
    source: "processed_v3/tables/master_table.csv",
    paperRef: "Table I",
  },
  corruptValN: {
    key: "corruptValN",
    value: 543,
    label: "corrupt_val graphs (272 A + 271 B)",
    source: "predictions/val_metrics.json",
    paperRef: "Table I",
  },
  corruptTestN: {
    key: "corruptTestN",
    value: 543,
    label: "corrupt_test graphs (181 A + 181 B + 181 C)",
    source: "predictions/test_metrics.json",
    paperRef: "Table I",
  },
  novelScaffoldValN: {
    key: "novelScaffoldValN",
    value: 408,
    label: "novel_scaffold_val graphs",
    source: "predictions/val_metrics.json",
    paperRef: "Table I",
  },
  novelScaffoldTestN: {
    key: "novelScaffoldTestN",
    value: 347,
    label: "novel_scaffold_test graphs",
    source: "predictions/test_metrics.json",
    paperRef: "Table I",
  },
  novelDatasetValN: {
    key: "novelDatasetValN",
    value: 225,
    label: "novel_dataset_val graphs (SIDER)",
    source: "predictions/val_metrics.json",
    paperRef: "Table I",
  },
  novelDatasetTestN: {
    key: "novelDatasetTestN",
    value: 198,
    label: "novel_dataset_test graphs (SIDER)",
    source: "predictions/test_metrics.json",
    paperRef: "Table I",
  },

  // --- Router thresholds (Eq. 12) ---
  tV: {
    key: "tV",
    value: 0.1068,
    label: "Validity threshold tV (95th percentile on id_val)",
    source: "step10_dual_axis/all_val_scores.csv",
    paperRef: "Eq. 12",
  },
  tN: {
    key: "tN",
    value: 23.7428,
    label: "Novelty threshold tN (95th percentile on id_val)",
    source: "step10_dual_axis/all_val_scores.csv",
    paperRef: "Eq. 12",
  },
  tNControlB: {
    key: "tNControlB",
    value: 17.41,
    label: "Mean Control B 95th-percentile threshold tN",
    source: "paper",
    paperRef: "Section VII-A",
  },

  // --- Table II: Validity Detection ---
  validityValAuroc: {
    key: "validityValAuroc",
    value: 0.9959,
    ci: [0.9924, 0.9986],
    label: "Validity GINE V — corrupt_val (Fam A+B) AUROC",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValAupr: {
    key: "validityValAupr",
    value: 0.9961,
    label: "Validity GINE V — corrupt_val (Fam A+B) AUPR",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFpr95: {
    key: "validityValFpr95",
    value: 0.0044,
    label: "Validity GINE V — corrupt_val (Fam A+B) FPR95",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFamAAuroc: {
    key: "validityValFamAAuroc",
    value: 0.9966,
    ci: [0.9934, 0.9988],
    label: "Validity GINE V — corrupt_val Family A AUROC",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFamAAupr: {
    key: "validityValFamAAupr",
    value: 0.9933,
    label: "Validity GINE V — corrupt_val Family A AUPR",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFamAFpr95: {
    key: "validityValFamAFpr95",
    value: 0.0103,
    label: "Validity GINE V — corrupt_val Family A FPR95",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFamBAuroc: {
    key: "validityValFamBAuroc",
    value: 0.9952,
    ci: [0.989, 0.9992],
    label: "Validity GINE V — corrupt_val Family B AUROC",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFamBAupr: {
    key: "validityValFamBAupr",
    value: 0.9934,
    label: "Validity GINE V — corrupt_val Family B AUPR",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityValFamBFpr95: {
    key: "validityValFamBFpr95",
    value: 0.0044,
    label: "Validity GINE V — corrupt_val Family B FPR95",
    source: "predictions/val_metrics.json",
    paperRef: "Table II",
  },
  validityTestAuroc: {
    key: "validityTestAuroc",
    value: 0.9958,
    label: "Validity GINE V — corrupt_test (Fam A+B+C) AUROC",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestAupr: {
    key: "validityTestAupr",
    value: 0.9965,
    label: "Validity GINE V — corrupt_test (Fam A+B+C) AUPR",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFpr95: {
    key: "validityTestFpr95",
    value: 0.0,
    label: "Validity GINE V — corrupt_test (Fam A+B+C) FPR95",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFamAAuroc: {
    key: "validityTestFamAAuroc",
    value: 0.9986,
    label: "Validity GINE V — Family A (test) AUROC",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFamAAupr: {
    key: "validityTestFamAAupr",
    value: 0.9961,
    label: "Validity GINE V — Family A (test) AUPR",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFamBAuroc: {
    key: "validityTestFamBAuroc",
    value: 0.9921,
    label: "Validity GINE V — Family B (test) AUROC",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFamBAupr: {
    key: "validityTestFamBAupr",
    value: 0.9885,
    label: "Validity GINE V — Family B (test) AUPR",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFamCAuroc: {
    key: "validityTestFamCAuroc",
    value: 0.9968,
    label: "Validity GINE V — Held-out Family C (test) AUROC",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  validityTestFamCAupr: {
    key: "validityTestFamCAupr",
    value: 0.9942,
    label: "Validity GINE V — Held-out Family C (test) AUPR",
    source: "predictions/test_metrics.json",
    paperRef: "Table II",
  },
  rdkitValAuroc: {
    key: "rdkitValAuroc",
    value: 1.0,
    ci: [1.0, 1.0],
    label: "RDKit sanitization rule — corrupt_val AUROC",
    source: "step10_dual_axis/part1_rdkit_validity.json",
    paperRef: "Table II",
  },

  // --- Table III: Hydrogen Shortcut Ablation (inference-time) ---
  ablationTotalH: {
    key: "ablationTotalH",
    value: 0.5252,
    label: "Total hydrogen count alone",
    source: "paper",
    paperRef: "Table III",
  },
  ablationMaxH: {
    key: "ablationMaxH",
    value: 0.5361,
    label: "Maximum hydrogen count alone",
    source: "paper",
    paperRef: "Table III",
  },
  ablationMeanDeg: {
    key: "ablationMeanDeg",
    value: 0.5083,
    label: "Mean vertex degree alone",
    source: "paper",
    paperRef: "Table III",
  },
  ablationZeroedH: {
    key: "ablationZeroedH",
    value: 0.7519,
    label: "Validity GINE V with zeroed H features (inference-time)",
    source: "paper",
    paperRef: "Table III",
  },

  // --- Table IV: Single-Score Baselines (val, vs id_val) ---
  mspCorruptVal: {
    key: "mspCorruptVal",
    value: 0.5191,
    ci: [0.4848, 0.5531],
    label: "MSP-like on corrupt_val (raw)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  energyCorruptVal: {
    key: "energyCorruptVal",
    value: 0.4763,
    ci: [0.4437, 0.5105],
    label: "Energy-like on corrupt_val (raw)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mahalCorruptVal: {
    key: "mahalCorruptVal",
    value: 0.5591,
    ci: [0.5265, 0.5922],
    label: "Mahalanobis N on corrupt_val (raw)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mspNovelScaffoldRaw: {
    key: "mspNovelScaffoldRaw",
    value: 0.5621,
    ci: [0.5291, 0.596],
    label: "MSP-like on novel_scaffold_val (raw)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mspNovelScaffoldMatched: {
    key: "mspNovelScaffoldMatched",
    value: 0.5079,
    ci: [0.4687, 0.5502],
    label: "MSP-like on novel_scaffold_val (matched)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mahalNovelScaffoldRaw: {
    key: "mahalNovelScaffoldRaw",
    value: 0.4566,
    ci: [0.4219, 0.4919],
    label: "Mahalanobis N on novel_scaffold_val (raw)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mahalNovelScaffoldMatched: {
    key: "mahalNovelScaffoldMatched",
    value: 0.4783,
    ci: [0.4352, 0.5183],
    label: "Mahalanobis N on novel_scaffold_val (matched)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mahalNovelDatasetRaw: {
    key: "mahalNovelDatasetRaw",
    value: 0.6074,
    ci: [0.5636, 0.6491],
    label: "Mahalanobis N on novel_dataset_val (raw)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  mahalNovelDatasetMatched: {
    key: "mahalNovelDatasetMatched",
    value: 0.5362,
    ci: [0.4805, 0.5903],
    label: "Mahalanobis N on novel_dataset_val (matched)",
    source: "step10_dual_axis/part2_single_score_metrics.csv",
    paperRef: "Table IV",
  },
  graphSizeCorruptVal: {
    key: "graphSizeCorruptVal",
    value: 0.5201,
    ci: [0.488, 0.5523],
    label: "Graph Size (heavy atoms) on corrupt_val",
    source: "step11_control/part_a1_corrupt_detection_baselines.csv",
    paperRef: "Table IV",
  },
  degreeEntropyCorruptVal: {
    key: "degreeEntropyCorruptVal",
    value: 0.5641,
    ci: [0.5321, 0.5968],
    label: "Degree Entropy on corrupt_val",
    source: "step11_control/part_a1_corrupt_detection_baselines.csv",
    paperRef: "Table IV",
  },

  // --- Table V: Classical Baselines (missing_baselines_results.json) ---
  knnScaffold: {
    key: "knnScaffold",
    value: 0.5342,
    label: "k-NN (k=5, ECFP4 cosine) — scaffold novelty",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  knnDataset: {
    key: "knnDataset",
    value: 0.5654,
    label: "k-NN (k=5, ECFP4 cosine) — dataset novelty",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  knnCorrupt: {
    key: "knnCorrupt",
    value: 1.0,
    label: "k-NN (k=5, ECFP4 cosine) — corrupt_val (zero-FP artifact)",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  ifScaffold: {
    key: "ifScaffold",
    value: 0.5662,
    label: "Isolation Forest (ECFP4) — scaffold novelty",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  ifDataset: {
    key: "ifDataset",
    value: 0.6457,
    label: "Isolation Forest (ECFP4) — dataset novelty",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  ifCorrupt: {
    key: "ifCorrupt",
    value: 0.0066,
    label: "Isolation Forest (ECFP4) — corrupt_val (zero-FP artifact)",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  adScaffold: {
    key: "adScaffold",
    value: 0.5474,
    label: "Applicability Domain (ECFP4) — scaffold novelty",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  adDataset: {
    key: "adDataset",
    value: 0.6593,
    label: "Applicability Domain (ECFP4) — dataset novelty",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },
  adCorrupt: {
    key: "adCorrupt",
    value: 0.0,
    label: "Applicability Domain (ECFP4) — corrupt_val (zero-FP artifact)",
    source: "paper/missing_baselines_results.json",
    paperRef: "Table V",
  },

  // --- Table VI: Corrupt vs Novel Separation (matched) ---
  sepVScaffold: {
    key: "sepVScaffold",
    value: 0.9972,
    ci: [0.9915, 1.0],
    label: "Validity V — corrupt vs novel_scaffold (matched)",
    source: "step11_control/part_a2_corrupted_vs_novel_separation.csv",
    paperRef: "Table VI",
  },
  sepVDataset: {
    key: "sepVDataset",
    value: 0.991,
    ci: [0.979, 0.9982],
    label: "Validity V — corrupt vs novel_dataset (matched)",
    source: "step11_control/part_a2_corrupted_vs_novel_separation.csv",
    paperRef: "Table VI",
  },
  sepZScaffold: {
    key: "sepZScaffold",
    value: 0.9995,
    ci: [0.9988, 0.9999],
    label: "Combined z(V)+z(N) — corrupt vs novel_scaffold (matched)",
    source: "step11_control/part_a2_corrupted_vs_novel_separation.csv",
    paperRef: "Table VI",
  },
  sepZDataset: {
    key: "sepZDataset",
    value: 0.9956,
    ci: [0.9904, 0.9989],
    label: "Combined z(V)+z(N) — corrupt vs novel_dataset (matched)",
    source: "step11_control/part_a2_corrupted_vs_novel_separation.csv",
    paperRef: "Table VI",
  },

  // --- Table VII: Frozen Test Novelty (Mahalanobis N) ---
  testNovelScaffoldRaw: {
    key: "testNovelScaffoldRaw",
    value: 0.5013,
    label: "Mahalanobis N — novel_scaffold_test (raw)",
    source: "predictions/test_metrics.json",
    paperRef: "Table VII",
  },
  testNovelScaffoldMatched: {
    key: "testNovelScaffoldMatched",
    value: 0.4536,
    label: "Mahalanobis N — novel_scaffold_test (matched)",
    source: "predictions/test_metrics.json",
    paperRef: "Table VII",
  },
  testNovelDatasetRaw: {
    key: "testNovelDatasetRaw",
    value: 0.666,
    label: "Mahalanobis N — novel_dataset_test (raw)",
    source: "predictions/test_metrics.json",
    paperRef: "Table VII",
  },
  testNovelDatasetMatched: {
    key: "testNovelDatasetMatched",
    value: 0.573,
    label: "Mahalanobis N — novel_dataset_test (matched)",
    source: "predictions/test_metrics.json",
    paperRef: "Table VII",
  },

  // --- Table VIII: Control B (mean ± std across seeds 0–2) ---
  cbEcfp4ScaffoldMatched: {
    key: "cbEcfp4ScaffoldMatched",
    value: 0.844,
    std: 0.0051,
    label: "Control B vs novel_scaffold_val (matched) — ECFP4",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },
  cbMahalScaffoldMatched: {
    key: "cbMahalScaffoldMatched",
    value: 0.5087,
    std: 0.0103,
    label: "Control B vs novel_scaffold_val (matched) — GNN Mahalanobis",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },
  cbSizeScaffoldMatched: {
    key: "cbSizeScaffoldMatched",
    value: 0.5046,
    std: 0.0037,
    label: "Control B vs novel_scaffold_val (matched) — Graph Size",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },
  cbEcfp4ScaffoldRaw: {
    key: "cbEcfp4ScaffoldRaw",
    value: 0.8064,
    std: 0.005,
    label: "Control B vs novel_scaffold_val (raw) — ECFP4",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },
  cbEcfp4DatasetMatched: {
    key: "cbEcfp4DatasetMatched",
    value: 0.8124,
    std: 0.0061,
    label: "Control B vs novel_dataset_val (matched) — ECFP4",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },
  cbMahalDatasetMatched: {
    key: "cbMahalDatasetMatched",
    value: 0.5524,
    std: 0.0041,
    label: "Control B vs novel_dataset_val (matched) — GNN Mahalanobis",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },
  cbEcfp4IdValMatched: {
    key: "cbEcfp4IdValMatched",
    value: 0.7571,
    std: 0.0049,
    label: "Control B vs id_val (matched) — ECFP4 (analog availability)",
    source: "step11_control/part_b4_summary_mean_std.csv",
    paperRef: "Table VIII",
  },

  // --- Size confounding correlation ---
  pearsonRIdVal: {
    key: "pearsonRIdVal",
    value: 0.6945,
    label: "Pearson r(Mahalanobis N, heavy-atom count) on id_val",
    source: "step10_dual_axis/all_val_scores.csv",
    paperRef: "Section VI-C / Fig. 5",
  },
  pearsonRNovelScaffold: {
    key: "pearsonRNovelScaffold",
    value: 0.5958,
    label: "Pearson r(Mahalanobis N, heavy-atom count) on novel_scaffold_val",
    source: "step10_dual_axis/all_val_scores.csv",
    paperRef: "Section VI-C / Fig. 5",
  },

  // --- Table IX: Four-Box Routing (%) ---
  routeIdValNormal: {
    key: "routeIdValNormal",
    value: 89.99,
    label: "id_val routed to Normal (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeCorruptNormal: {
    key: "routeCorruptNormal",
    value: 0.74,
    label: "corrupt_val routed to Normal (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeCorruptCorrupted: {
    key: "routeCorruptCorrupted",
    value: 94.11,
    label: "corrupt_val routed to Corrupted (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeCorruptNovel: {
    key: "routeCorruptNovel",
    value: 0.92,
    label: "corrupt_val routed to Novel (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeCorruptBoth: {
    key: "routeCorruptBoth",
    value: 4.24,
    label: "corrupt_val routed to Both (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeCorruptTotalQuarantine: {
    key: "routeCorruptTotalQuarantine",
    value: 98.34,
    label: "corrupt_val routed to Corrupted or Both (534/543, %)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeNovelScaffoldFlagged: {
    key: "routeNovelScaffoldFlagged",
    value: 3.19,
    label: "novel_scaffold_val routed to Novel (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },
  routeNovelDatasetFlagged: {
    key: "routeNovelDatasetFlagged",
    value: 11.11,
    label: "novel_dataset_val routed to Novel (%)",
    source: "step10_dual_axis/part4_four_box_table.csv",
    paperRef: "Table IX",
  },

  // --- Model metadata ---
  backboneValMacroAuroc: {
    key: "backboneValMacroAuroc",
    value: 0.8291,
    label: "Toxicity GINE backbone validation macro-AUROC (Epoch 19)",
    source: "paper",
    paperRef: "Section V-A",
  },
  lwShrinkageAlpha: {
    key: "lwShrinkageAlpha",
    value: 0.003779,
    label: "Ledoit-Wolf optimal shrinkage intensity alpha",
    source: "paper",
    paperRef: "Section V-C",
  },
} satisfies Record<string, MetricEntry>;

export const BENCHMARK_SPLITS = [
  { name: "id_train", count: 5432, shift: "In-Distribution", role: "Model training & covariance fitting", acyclicPct: 24.96 },
  { name: "id_val", count: 679, shift: "In-Distribution", role: "Validation & threshold calibration (tV, tN)", acyclicPct: 25.04 },
  { name: "id_test", count: 679, shift: "In-Distribution", role: "Frozen test evaluation", acyclicPct: 24.89 },
  { name: "corrupt_train", count: 1086, shift: "Syntactic (Fam A+B)", role: "Validity detector training (543 A + 543 B)", acyclicPct: 25.87 },
  { name: "corrupt_val", count: 543, shift: "Syntactic (Fam A+B)", role: "Validity validation (272 A + 271 B)", acyclicPct: 23.94 },
  { name: "corrupt_test", count: 543, shift: "Syntactic (Fam A+B+C)", role: "Frozen test (181 A + 181 B + 181 held-out C)", acyclicPct: 23.2 },
  { name: "novel_scaffold_val", count: 408, shift: "Scaffold novelty", role: "Validation novelty (unseen Murcko scaffolds)", acyclicPct: 0.0 },
  { name: "novel_scaffold_test", count: 347, shift: "Scaffold novelty", role: "Frozen test novelty", acyclicPct: 0.0 },
  { name: "novel_dataset_val", count: 225, shift: "External (SIDER)", role: "Validation domain novelty", acyclicPct: 11.11 },
  { name: "novel_dataset_test", count: 198, shift: "External (SIDER)", role: "Frozen test domain novelty", acyclicPct: 11.11 },
] as const;

export const AUTHORS = [
  {
    name: "Aryan Singh",
    role: "Dual-axis framing, GINE backbone & validity detector, four-box routing, manuscript",
  },
  {
    name: "Aditya Kanaujiya",
    role: "Dataset pipeline (processed_v3), Bemis-Murcko splits, caliper matching, leakage audit",
  },
  {
    name: "Amrendra Singh",
    role: "Repository curation, regression tests, Control B multi-seed experiments, release",
  },
  {
    name: "Aanjneya Nayak",
    role: "Ledoit-Wolf Mahalanobis estimator, ECFP4 baselines, size-confounding analysis",
  },
  {
    name: "Anish Chaudhary",
    role: "Classical baselines (k-NN, IF, AD), zero-fingerprint artifact audit, manuscript",
  },
  {
    name: "Bikki Kumar",
    role: "Corruption families (A, B, C), RDKit sanitization & H-ablation audits, figures",
  },
] as const;

export const BIBTEX = `@inproceedings{singh2026dualaxis,
  title={Dual-Axis Out-of-Distribution Detection for Molecular Graphs: Disentangling Chemical Invalidity from Scaffold Novelty},
  author={Singh, Aryan and Kanaujiya, Aditya and Singh, Amrendra and Nayak, Aanjneya and Chaudhary, Anish and Kumar, Bikki},
  booktitle={IEEE Conference on Artificial Intelligence (IEEE CAI)},
  year={2026}
}`;
