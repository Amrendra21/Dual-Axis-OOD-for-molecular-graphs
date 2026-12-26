import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, "..");
const REPO_DIR = path.resolve(WEB_DIR, "..");

const HAS_REPO_ARTIFACTS =
  fs.existsSync(path.join(REPO_DIR, "predictions/val_metrics.json")) &&
  fs.existsSync(path.join(REPO_DIR, "step10_dual_axis/part2_single_score_metrics.csv"));

if (!HAS_REPO_ARTIFACTS) {
  console.log("verify-numbers: parent repo artifacts not found; skipping drift check (standalone build).");
  process.exit(0);
}

const TOL = 1e-4;
let failures = 0;
let checks = 0;

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines[0].split(",");
  return lines.slice(1).filter(Boolean).map((line) => {
    const vals = [];
    let cur = "";
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') inQ = !inQ;
      else if (ch === "," && !inQ) {
        vals.push(cur);
        cur = "";
      } else cur += ch;
    }
    vals.push(cur);
    const o = {};
    headers.forEach((h, i) => (o[h] = vals[i] ?? ""));
    return o;
  });
}

function readRegistryValues() {
  const src = fs.readFileSync(path.join(WEB_DIR, "src/data/results.ts"), "utf8");
  const out = {};
  const re = /(\w+):\s*\{\s*key:\s*"\1",\s*value:\s*(-?\d+(?:\.\d+)?)/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    out[m[1]] = Number(m[2]);
  }
  return out;
}

function assertClose(name, registryVal, artifactVal, tol = TOL) {
  checks++;
  const diff = Math.abs(registryVal - artifactVal);
  if (diff > tol) {
    console.error(
      `[DRIFT] ${name}: registry=${registryVal}, artifact=${artifactVal}, diff=${diff.toExponential(2)} (tol=${tol})`
    );
    failures++;
  }
}

const reg = readRegistryValues();

// 1. predictions/val_metrics.json
const valM = JSON.parse(fs.readFileSync(path.join(REPO_DIR, "predictions/val_metrics.json"), "utf8"));
assertClose("validityValAuroc", reg.validityValAuroc, valM.validity_all.auroc);
assertClose("validityValAupr", reg.validityValAupr, valM.validity_all.aupr);
assertClose("validityValFpr95", reg.validityValFpr95, valM.validity_all.fpr95);
assertClose("validityValFamAAuroc", reg.validityValFamAAuroc, valM.validity_family_a.auroc);
assertClose("validityValFamAAupr", reg.validityValFamAAupr, valM.validity_family_a.aupr);
assertClose("validityValFamAFpr95", reg.validityValFamAFpr95, valM.validity_family_a.fpr95);
assertClose("validityValFamBAuroc", reg.validityValFamBAuroc, valM.validity_family_b.auroc);
assertClose("validityValFamBAupr", reg.validityValFamBAupr, valM.validity_family_b.aupr);
assertClose("validityValFamBFpr95", reg.validityValFamBFpr95, valM.validity_family_b.fpr95);
assertClose("idValN", reg.idValN, valM.validity_all.n_neg, 0);
assertClose("corruptValN", reg.corruptValN, valM.validity_all.n_pos, 0);
assertClose("novelScaffoldValN", reg.novelScaffoldValN, valM.novelty_scaffold_raw.n_pos, 0);
assertClose("novelDatasetValN", reg.novelDatasetValN, valM.novelty_dataset_raw.n_pos, 0);

// 2. predictions/test_metrics.json
const testM = JSON.parse(fs.readFileSync(path.join(REPO_DIR, "predictions/test_metrics.json"), "utf8"));
assertClose("validityTestAuroc", reg.validityTestAuroc, testM.validity_all_test.auroc);
assertClose("validityTestAupr", reg.validityTestAupr, testM.validity_all_test.aupr);
assertClose("validityTestFpr95", reg.validityTestFpr95, testM.validity_all_test.fpr95);
assertClose("validityTestFamAAuroc", reg.validityTestFamAAuroc, testM.validity_family_a_test.auroc);
assertClose("validityTestFamAAupr", reg.validityTestFamAAupr, testM.validity_family_a_test.aupr);
assertClose("validityTestFamBAuroc", reg.validityTestFamBAuroc, testM.validity_family_b_test.auroc);
assertClose("validityTestFamBAupr", reg.validityTestFamBAupr, testM.validity_family_b_test.aupr);
assertClose("validityTestFamCAuroc", reg.validityTestFamCAuroc, testM.validity_family_c_test.auroc);
assertClose("validityTestFamCAupr", reg.validityTestFamCAupr, testM.validity_family_c_test.aupr);
assertClose("testNovelScaffoldRaw", reg.testNovelScaffoldRaw, testM.novelty_scaffold_raw_test.auroc);
assertClose("testNovelScaffoldMatched", reg.testNovelScaffoldMatched, testM.novelty_scaffold_matched_test.auroc);
assertClose("testNovelDatasetRaw", reg.testNovelDatasetRaw, testM.novelty_dataset_raw_test.auroc);
assertClose("testNovelDatasetMatched", reg.testNovelDatasetMatched, testM.novelty_dataset_matched_test.auroc);

// 3. step10_dual_axis/part1_rdkit_validity.json
const rdkit = JSON.parse(fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/part1_rdkit_validity.json"), "utf8"));
assertClose("rdkitValAuroc", reg.rdkitValAuroc, rdkit.validity_metrics_rdkit.all_binary.auroc);

// 4. step10_dual_axis/part2_single_score_metrics.csv
const ss = parseCSV(fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/part2_single_score_metrics.csv"), "utf8"));
const findSS = (score, comp) => Number(ss.find((r) => r.score === score && r.comparison === comp)?.auroc);
assertClose("mspCorruptVal", reg.mspCorruptVal, findSS("msp", "corrupt_val_all"));
assertClose("energyCorruptVal", reg.energyCorruptVal, findSS("energy", "corrupt_val_all"));
assertClose("mahalCorruptVal", reg.mahalCorruptVal, findSS("novelty", "corrupt_val_all"));
assertClose("mspNovelScaffoldRaw", reg.mspNovelScaffoldRaw, findSS("msp", "novel_scaffold_val"));
assertClose("mspNovelScaffoldMatched", reg.mspNovelScaffoldMatched, findSS("msp", "novel_scaffold_val_matched"));
assertClose("mahalNovelScaffoldRaw", reg.mahalNovelScaffoldRaw, findSS("novelty", "novel_scaffold_val"));
assertClose("mahalNovelScaffoldMatched", reg.mahalNovelScaffoldMatched, findSS("novelty", "novel_scaffold_val_matched"));
assertClose("mahalNovelDatasetRaw", reg.mahalNovelDatasetRaw, findSS("novelty", "novel_dataset_val"));
assertClose("mahalNovelDatasetMatched", reg.mahalNovelDatasetMatched, findSS("novelty", "novel_dataset_val_matched"));

// 5. step10_dual_axis/part4_four_box_table.csv (percentages -> allow 0.01 rounding)
const fb = parseCSV(fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/part4_four_box_table.csv"), "utf8"));
const fbRow = (sp) => fb.find((r) => r.split === sp);
assertClose("routeIdValNormal", reg.routeIdValNormal, Number(fbRow("id_val").normal_frac) * 100, 0.01);
assertClose("routeCorruptNormal", reg.routeCorruptNormal, Number(fbRow("corrupt_val").normal_frac) * 100, 0.01);
assertClose("routeCorruptCorrupted", reg.routeCorruptCorrupted, Number(fbRow("corrupt_val").corrupted_frac) * 100, 0.01);
assertClose("routeCorruptNovel", reg.routeCorruptNovel, Number(fbRow("corrupt_val").novel_frac) * 100, 0.01);
assertClose("routeCorruptBoth", reg.routeCorruptBoth, Number(fbRow("corrupt_val").both_frac) * 100, 0.01);
const corrTotal = (Number(fbRow("corrupt_val").corrupted_frac) + Number(fbRow("corrupt_val").both_frac)) * 100;
assertClose("routeCorruptTotalQuarantine", reg.routeCorruptTotalQuarantine, corrTotal, 0.01);
assertClose("routeNovelScaffoldFlagged", reg.routeNovelScaffoldFlagged, Number(fbRow("novel_scaffold_val").novel_frac) * 100, 0.01);
assertClose("routeNovelDatasetFlagged", reg.routeNovelDatasetFlagged, Number(fbRow("novel_dataset_val").novel_frac) * 100, 0.01);

// 6. paper/missing_baselines_results.json
const mb = JSON.parse(fs.readFileSync(path.join(REPO_DIR, "paper/missing_baselines_results.json"), "utf8"));
assertClose("knnScaffold", reg.knnScaffold, mb.knn_scaffold_auroc);
assertClose("knnDataset", reg.knnDataset, mb.knn_dataset_auroc);
assertClose("knnCorrupt", reg.knnCorrupt, mb.knn_corrupt_auroc);
assertClose("ifScaffold", reg.ifScaffold, mb.if_scaffold_auroc);
assertClose("ifDataset", reg.ifDataset, mb.if_dataset_auroc);
assertClose("ifCorrupt", reg.ifCorrupt, mb.if_corrupt_auroc);
assertClose("adScaffold", reg.adScaffold, mb.ad_scaffold_auroc);
assertClose("adDataset", reg.adDataset, mb.ad_dataset_auroc);
assertClose("adCorrupt", reg.adCorrupt, mb.ad_corrupt_auroc);

// 7. step11_control/part_a1_corrupt_detection_baselines.csv
const a1 = parseCSV(fs.readFileSync(path.join(REPO_DIR, "step11_control/part_a1_corrupt_detection_baselines.csv"), "utf8"));
const findA1 = (id) => Number(a1.find((r) => r.score_id === id)?.auroc);
assertClose("graphSizeCorruptVal", reg.graphSizeCorruptVal, findA1("graph_size"));
assertClose("degreeEntropyCorruptVal", reg.degreeEntropyCorruptVal, findA1("degree_entropy"));

// 8. step11_control/part_a2_corrupted_vs_novel_separation.csv
const a2 = parseCSV(fs.readFileSync(path.join(REPO_DIR, "step11_control/part_a2_corrupted_vs_novel_separation.csv"), "utf8"));
const findA2 = (sp, id) => Number(a2.find((r) => r.novel_split === sp && r.setting === "matched" && r.score_id === id)?.auroc);
assertClose("sepVScaffold", reg.sepVScaffold, findA2("novel_scaffold_val", "validity_score"));
assertClose("sepVDataset", reg.sepVDataset, findA2("novel_dataset_val", "validity_score"));
assertClose("sepZScaffold", reg.sepZScaffold, findA2("novel_scaffold_val", "z_combined"));
assertClose("sepZDataset", reg.sepZDataset, findA2("novel_dataset_val", "z_combined"));

// 9. step11_control/part_b4_summary_mean_std.csv
const b4 = parseCSV(fs.readFileSync(path.join(REPO_DIR, "step11_control/part_b4_summary_mean_std.csv"), "utf8"));
const findB4 = (comp, setting, method) =>
  Number(b4.find((r) => r.comparison === comp && r.setting === setting && r.method === method)?.auroc_mean);
assertClose("cbEcfp4ScaffoldMatched", reg.cbEcfp4ScaffoldMatched, findB4("B (neg) vs novel_scaffold_val (pos)", "matched", "ECFP4"));
assertClose("cbMahalScaffoldMatched", reg.cbMahalScaffoldMatched, findB4("B (neg) vs novel_scaffold_val (pos)", "matched", "Mahalanobis_Retrained"));
assertClose("cbSizeScaffoldMatched", reg.cbSizeScaffoldMatched, findB4("B (neg) vs novel_scaffold_val (pos)", "matched", "GraphSize"));
assertClose("cbEcfp4ScaffoldRaw", reg.cbEcfp4ScaffoldRaw, findB4("B (neg) vs novel_scaffold_val (pos)", "raw", "ECFP4"));
assertClose("cbEcfp4DatasetMatched", reg.cbEcfp4DatasetMatched, findB4("B (neg) vs novel_dataset_val (pos)", "matched", "ECFP4"));
assertClose("cbMahalDatasetMatched", reg.cbMahalDatasetMatched, findB4("B (neg) vs novel_dataset_val (pos)", "matched", "Mahalanobis_Retrained"));
assertClose("cbEcfp4IdValMatched", reg.cbEcfp4IdValMatched, findB4("B (neg) vs id_val (pos) [scaffold-novel ID]", "matched", "ECFP4"));

// 10. step10_dual_axis/all_val_scores.csv thresholds & Pearson r
const scores = parseCSV(fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/all_val_scores.csv"), "utf8"));
const idv = scores.filter((s) => s.split === "id_val");
const quant = (arr, p) => {
  const s = [...arr].sort((a, b) => a - b);
  const idx = (s.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  return s[lo] + (s[hi] - s[lo]) * (idx - lo);
};
assertClose("tV", reg.tV, quant(idv.map((r) => Number(r.validity_score)), 0.95));
assertClose("tN", reg.tN, quant(idv.map((r) => Number(r.novelty_score)), 0.95));

const masterPath = path.join(REPO_DIR, "processed_v3/tables/master_table.csv");
if (fs.existsSync(masterPath)) {
  const master = parseCSV(fs.readFileSync(masterPath, "utf8"));
  assertClose("totalGraphs", reg.totalGraphs, master.length, 0);
  const heavyByUid = new Map(master.map((r) => [r.uid, Number(r.n_heavy)]));
  const pearson = (rows) => {
    const xs = rows.map((r) => heavyByUid.get(r.uid));
    const ys = rows.map((r) => Number(r.novelty_score));
    const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const my = ys.reduce((a, b) => a + b, 0) / ys.length;
    let num = 0, dx = 0, dy = 0;
    for (let i = 0; i < xs.length; i++) {
      const a = xs[i] - mx;
      const b = ys[i] - my;
      num += a * b;
      dx += a * a;
      dy += b * b;
    }
    return num / Math.sqrt(dx * dy);
  };
  assertClose("pearsonRIdVal", reg.pearsonRIdVal, pearson(idv));
  assertClose("pearsonRNovelScaffold", reg.pearsonRNovelScaffold, pearson(scores.filter((s) => s.split === "novel_scaffold_val")));
} else {
  console.log("verify-numbers: skipped master_table.csv checks (file not present).");
}

if (failures > 0) {
  console.error(`\nverify-numbers FAILED: ${failures} / ${checks} checks drifted.`);
  process.exit(1);
}
console.log(`verify-numbers PASSED: ${checks} / ${checks} checks match repo artifacts within tolerance.`);
