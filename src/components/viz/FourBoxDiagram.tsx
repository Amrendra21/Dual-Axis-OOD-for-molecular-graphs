"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_CALM } from "@/lib/motion";
import { REGISTRY } from "@/data/results";
import { fmt } from "@/lib/format";

const BOXES = [
  {
    id: "normal",
    label: "Normal",
    rule: `V ≤ ${fmt(REGISTRY.tV.value)} ∧ N ≤ ${fmt(REGISTRY.tN.value)}`,
    action: "Run toxicity prediction",
    dot: "var(--works)",
    bg: "var(--works-bg)",
    border: "var(--works-border)",
  },
  {
    id: "corrupted",
    label: "Corrupted",
    rule: `V > ${fmt(REGISTRY.tV.value)} ∧ N ≤ ${fmt(REGISTRY.tN.value)}`,
    action: "Reject · Axis 1 invalid",
    dot: "var(--validity)",
    bg: "var(--validity-bg)",
    border: "var(--validity-border)",
  },
  {
    id: "novel",
    label: "Novel",
    rule: `V ≤ ${fmt(REGISTRY.tV.value)} ∧ N > ${fmt(REGISTRY.tN.value)}`,
    action: "Expert review · Axis 2 shift",
    dot: "var(--novelty)",
    bg: "var(--novelty-bg)",
    border: "var(--novelty-border)",
  },
  {
    id: "both",
    label: "Both",
    rule: `V > ${fmt(REGISTRY.tV.value)} ∧ N > ${fmt(REGISTRY.tN.value)}`,
    action: "Quarantine · both axes high",
    dot: "var(--weak)",
    bg: "var(--weak-bg)",
    border: "var(--weak-border)",
  },
];

export function FourBoxDiagram() {
  const reduced = useReducedMotion();

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
            Four-box decision router · Eq. 12
          </p>
          <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">
            Thresholds calibrated at the 95th percentile of <code className="font-mono text-[12px]">id_val</code> (
            <span className="font-mono tabular-nums">tV = {fmt(REGISTRY.tV.value)}</span>,{" "}
            <span className="font-mono tabular-nums">tN = {fmt(REGISTRY.tN.value)}</span>).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {BOXES.map((box, idx) => (
          <motion.div
            key={box.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_CALM }}
            className="rounded-md border p-4"
            style={{ backgroundColor: box.bg, borderColor: box.border }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-semibold text-[var(--ink)]">{box.label}</span>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: box.dot }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
              {box.rule}
            </p>
            <p className="mt-2 text-[12px] font-semibold" style={{ color: box.dot }}>
              {box.action}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
