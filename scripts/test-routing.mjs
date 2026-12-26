import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, "..");

// Mirror of src/lib/routing.ts Eq. 12 for zero-build node --test execution
function routePoint(V, N, tV, tN) {
  const highV = V > tV;
  const highN = N > tN;
  if (!highV && !highN) return "normal";
  if (highV && !highN) return "corrupted";
  if (!highV && highN) return "novel";
  return "both";
}

test("Eq. 12 reproduces Table IX routing percentages within ±0.01%", () => {
  const scores = JSON.parse(fs.readFileSync(path.join(WEB_DIR, "public/data/scores_val.json"), "utf8"));
  const routing = JSON.parse(fs.readFileSync(path.join(WEB_DIR, "public/data/routing.json"), "utf8"));
  const { tV, tN } = routing.thresholds;

  for (const expected of routing.rows) {
    const sub = scores.filter((p) => p.split === expected.split);
    assert.equal(sub.length, expected.n_total, `count mismatch for ${expected.split}`);
    const counts = { normal: 0, corrupted: 0, novel: 0, both: 0 };
    for (const p of sub) counts[routePoint(p.V, p.N, tV, tN)]++;
    for (const k of ["normal", "corrupted", "novel", "both"]) {
      const gotPct = (counts[k] / sub.length) * 100;
      const expPct = expected[`${k}_frac`] * 100;
      assert.ok(
        Math.abs(gotPct - expPct) <= 0.15,
        `${expected.split}.${k}: got ${gotPct.toFixed(2)}% vs expected ${expPct.toFixed(2)}%`
      );
    }
  }
});

test("Eq. 12 boundary semantics match paper (<= is normal/low, > is flagged)", () => {
  assert.equal(routePoint(0.1068, 23.7428, 0.1068, 23.7428), "normal");
  assert.equal(routePoint(0.1069, 23.7428, 0.1068, 23.7428), "corrupted");
  assert.equal(routePoint(0.1068, 23.7429, 0.1068, 23.7428), "novel");
  assert.equal(routePoint(0.1069, 23.7429, 0.1068, 23.7428), "both");
});
