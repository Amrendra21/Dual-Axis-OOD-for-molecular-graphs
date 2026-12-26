import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, "..");
const REPO_DIR = path.resolve(WEB_DIR, "..");
const OUT_DATA = path.join(WEB_DIR, "public", "data");
const OUT_FIGURES = path.join(WEB_DIR, "public", "figures");

const REQUIRED_SOURCE = path.join(REPO_DIR, "processed_v3/tables/master_table.csv");
if (!fs.existsSync(REQUIRED_SOURCE)) {
  if (fs.existsSync(path.join(OUT_DATA, "scores_val.json"))) {
    console.log("build-data: parent repo artifacts not found; using committed public/data/*.json.");
    process.exit(0);
  }
  throw new Error(`Missing both ${REQUIRED_SOURCE} and committed public/data/scores_val.json`);
}

fs.mkdirSync(OUT_DATA, { recursive: true });
fs.mkdirSync(OUT_FIGURES, { recursive: true });

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = parseCSVLine(lines[0]);
  return lines.slice(1).filter(Boolean).map((line) => {
    const vals = parseCSVLine(line);
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = vals[i] ?? "";
    });
    return obj;
  });
}

function parseCSVLine(line) {
  const vals = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQ = !inQ;
      }
    } else if (ch === "," && !inQ) {
      vals.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  vals.push(cur);
  return vals;
}

const num = (v) => (v === "" || v == null ? null : Number(v));
const r4 = (v) => (v == null || Number.isNaN(v) ? null : Number(v.toFixed(4)));
const r6 = (v) => (v == null || Number.isNaN(v) ? null : Number(v.toFixed(6)));

// 1. Read master_table metadata (n_heavy, is_acyclic, family) ONLY for validation UIDs
const masterRows = parseCSV(
  fs.readFileSync(path.join(REPO_DIR, "processed_v3/tables/master_table.csv"), "utf8")
);
const masterByUid = new Map();
const splitCounts = {};
const acyclicCounts = {};
for (const row of masterRows) {
  masterByUid.set(row.uid, {
    n_heavy: Number(row.n_heavy),
    n_bonds: Number(row.n_bonds),
    is_acyclic: row.is_acyclic === "True",
    family: row.family || null,
  });
  splitCounts[row.set_name] = (splitCounts[row.set_name] || 0) + 1;
  if (row.is_acyclic === "True") {
    acyclicCounts[row.set_name] = (acyclicCounts[row.set_name] || 0) + 1;
  }
}

// 2. scores_val.json (1,855 rows: uid, split, V, N, msp, energy, n_heavy)
const valScoreRows = parseCSV(
  fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/all_val_scores.csv"), "utf8")
);
const scoresVal = valScoreRows.map((row) => {
  const meta = masterByUid.get(row.uid);
  return {
    uid: row.uid,
    split: row.split,
    V: r6(num(row.validity_score)),
    N: r4(num(row.novelty_score)),
    msp: r4(num(row.msp_score)),
    energy: r4(num(row.energy_score)),
    n_heavy: meta ? meta.n_heavy : null,
  };
});
fs.writeFileSync(path.join(OUT_DATA, "scores_val.json"), JSON.stringify(scoresVal));

// 3. routing.json
const routingRows = parseCSV(
  fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/part4_four_box_table.csv"), "utf8")
).map((r) => ({
  split: r.split,
  n_total: Number(r.n_total),
  normal_count: Number(r.normal_count),
  corrupted_count: Number(r.corrupted_count),
  novel_count: Number(r.novel_count),
  both_count: Number(r.both_count),
  normal_frac: r6(num(r.normal_frac)),
  corrupted_frac: r6(num(r.corrupted_frac)),
  novel_frac: r6(num(r.novel_frac)),
  both_frac: r6(num(r.both_frac)),
}));
fs.writeFileSync(
  path.join(OUT_DATA, "routing.json"),
  JSON.stringify(
    {
      thresholds: { tV: 0.1068, tN: 23.7428, rule: "95th percentile on id_val (n=679)" },
      rows: routingRows,
    },
    null,
    2
  )
);

// 4. control_b.json
const controlBRows = parseCSV(
  fs.readFileSync(path.join(REPO_DIR, "step11_control/part_b4_summary_mean_std.csv"), "utf8")
).map((r) => ({
  comparison: r.comparison,
  setting: r.setting,
  method: r.method,
  auroc_mean: r6(num(r.auroc_mean)),
  auroc_std: r6(num(r.auroc_std)),
  aupr_mean: r6(num(r.aupr_mean)),
  fpr95_mean: r6(num(r.fpr95_mean)),
}));
fs.writeFileSync(path.join(OUT_DATA, "control_b.json"), JSON.stringify(controlBRows, null, 2));

// 5. separation.json (size-matched & raw from step11_control/part_a2)
const separationRows = parseCSV(
  fs.readFileSync(
    path.join(REPO_DIR, "step11_control/part_a2_corrupted_vs_novel_separation.csv"),
    "utf8"
  )
).map((r) => ({
  novel_split: r.novel_split,
  setting: r.setting,
  score_id: r.score_id,
  score_name: r.score_name,
  auroc: r6(num(r.auroc)),
  auroc_ci_lo: r6(num(r.auroc_ci_lo)),
  auroc_ci_hi: r6(num(r.auroc_ci_hi)),
  aupr: r6(num(r.aupr)),
  fpr95: r6(num(r.fpr95)),
  ci_includes_0_5: r.ci_includes_0_5 === "True" || r["ci_includes_0.5"] === "True",
}));
fs.writeFileSync(path.join(OUT_DATA, "separation.json"), JSON.stringify(separationRows, null, 2));

// 6. single_score.json (from step10_dual_axis/part2_single_score_metrics.csv)
// Note: n_matched_pairs intentionally omitted from display per project audit flag.
const singleScoreRows = parseCSV(
  fs.readFileSync(path.join(REPO_DIR, "step10_dual_axis/part2_single_score_metrics.csv"), "utf8")
).map((r) => ({
  score: r.score,
  comparison: r.comparison,
  setting: r.setting,
  auroc: r6(num(r.auroc)),
  aupr: r6(num(r.aupr)),
  fpr95: r6(num(r.fpr95)),
  auroc_ci_lo: r6(num(r.auroc_ci_lo)),
  auroc_ci_hi: r6(num(r.auroc_ci_hi)),
}));
fs.writeFileSync(
  path.join(OUT_DATA, "single_score.json"),
  JSON.stringify(singleScoreRows, null, 2)
);

// 7. test_metrics.json & val_metrics.json & classical baselines
const testMetrics = JSON.parse(
  fs.readFileSync(path.join(REPO_DIR, "predictions/test_metrics.json"), "utf8")
);
fs.writeFileSync(path.join(OUT_DATA, "test_metrics.json"), JSON.stringify(testMetrics, null, 2));

// 8. Copy 7 publication figures from paper/images/
const figures = [
  "pipeline_diagram.png",
  "split_diagram.png",
  "fig1_score_distributions.png",
  "fig2_separation_auroc.png",
  "fig3_four_box_heatmap.png",
  "fig4_control_b_auroc.png",
  "fig5_novelty_vs_size.png",
];
for (const fig of figures) {
  const src = path.join(REPO_DIR, "paper/images", fig);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(OUT_FIGURES, fig));
  } else {
    throw new Error(`Missing paper figure: ${src}`);
  }
}

// 9. Copy paper/main.tex and references.bib for /paper page download
const OUT_PAPER = path.join(WEB_DIR, "public", "paper");
fs.mkdirSync(OUT_PAPER, { recursive: true });
fs.copyFileSync(path.join(REPO_DIR, "paper/main.tex"), path.join(OUT_PAPER, "main.tex"));
fs.copyFileSync(path.join(REPO_DIR, "paper/references.bib"), path.join(OUT_PAPER, "references.bib"));

console.log(
  `Built web/public/data: ${scoresVal.length} val scores, ${routingRows.length} routing rows, ${controlBRows.length} control B rows, ${separationRows.length} separation rows, ${singleScoreRows.length} single-score rows, ${figures.length} figures.`
);
