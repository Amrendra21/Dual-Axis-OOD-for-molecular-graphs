"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Info, RotateCcw } from "lucide-react";
import { Section } from "@/components/common/Section";
import {
  computeRoutingBySplit,
  PAPER_THRESHOLDS,
  type ValScorePoint,
} from "@/lib/routing";
import { useValScores } from "@/lib/useValScores";
import { fmtPct } from "@/lib/format";
import { REGISTRY } from "@/data/results";

const SPLIT_META: {
  id: ValScorePoint["split"];
  label: string;
  count: number;
  color: string;
}[] = [
  { id: "id_val", label: "id_val", count: 679, color: "#64748B" },
  { id: "corrupt_val", label: "corrupt_val", count: 543, color: "#2563EB" },
  { id: "novel_scaffold_val", label: "novel_scaffold_val", count: 408, color: "#7C3AED" },
  { id: "novel_dataset_val", label: "novel_dataset_val", count: 225, color: "#D97706" },
];

const N_MAX = 45;
const V_MAX = 1.0;

export function RouterExplorer() {
  const points = useValScores();
  const [tV, setTV] = useState<number>(PAPER_THRESHOLDS.tV);
  const [tN, setTN] = useState<number>(PAPER_THRESHOLDS.tN);
  const [visible, setVisible] = useState<Record<ValScorePoint["split"], boolean>>({
    id_val: true,
    corrupt_val: true,
    novel_scaffold_val: true,
    novel_dataset_val: true,
  });
  const [dragging, setDragging] = useState<"v" | "n" | null>(null);
  const [parallax, setParallax] = useState<{ rx: number; ry: number; tx: number; ty: number }>({
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0,
  });
  const reduced = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const routing = useMemo(() => computeRoutingBySplit(points, tV, tN), [points, tV, tN]);
  const scaffoldStats = routing.find((r) => r.split === "novel_scaffold_val");

  const W = 680;
  const H = 400;
  const PAD = { t: 24, r: 24, b: 44, l: 50 };
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;

  const sx = (n: number) => PAD.l + (Math.min(N_MAX, Math.max(0, n)) / N_MAX) * iw;
  const sy = (v: number) => PAD.t + ih - (Math.min(V_MAX, Math.max(0, v)) / V_MAX) * ih;

  // Draw 1,855 points onto crisp 2D Canvas layer (zero SVG DOM bloat)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = iw * dpr;
    canvas.height = ih * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, iw, ih);

    for (const sm of SPLIT_META) {
      if (!visible[sm.id]) continue;
      ctx.fillStyle = sm.color;
      ctx.globalAlpha = sm.id === "id_val" ? 0.36 : 0.58;
      for (const p of points) {
        if (p.split !== sm.id) continue;
        const x = (Math.min(N_MAX, Math.max(0, p.N)) / N_MAX) * iw;
        const y = ih - (Math.min(V_MAX, Math.max(0, p.V)) / V_MAX) * ih;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }, [points, visible, iw, ih]);

  const onCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || dragging || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ rx: -ny * 2.2, ry: nx * 2.2, tx: nx * 4, ty: ny * 4 });
  };

  const onCardLeave = () => {
    setParallax({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    if (dragging === "n") {
      const nextN = ((x - PAD.l) / iw) * N_MAX;
      setTN(Number(Math.min(N_MAX, Math.max(0, nextN)).toFixed(2)));
    } else {
      const nextV = 1 - (y - PAD.t) / ih;
      setTV(Number(Math.min(V_MAX, Math.max(0, nextV)).toFixed(4)));
    }
  };

  const toggleSplit = (id: ValScorePoint["split"]) => {
    setVisible((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetPaper = () => {
    setTV(PAPER_THRESHOLDS.tV);
    setTN(PAPER_THRESHOLDS.tN);
  };

  const setControlB = () => {
    setTV(PAPER_THRESHOLDS.tV);
    setTN(REGISTRY.tNControlB.value);
  };

  return (
    <Section
      id="explorer"
      eyebrow="Interactive over stored validation scores · n = 1,855"
      title="Router Explorer"
      description="Drag the dashed threshold lines or adjust the sliders to inspect how Eq. 12 routes validation molecules across all four boxes."
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-[12px] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0" style={{ color: "var(--validity)" }} aria-hidden="true" />
          Precomputed validation scores from <code className="font-mono text-[11px]">step10_dual_axis/all_val_scores.csv</code> — no live model inference runs in the browser.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Flat 2D Scatter Plot (8 cols) with soft 3D depth parallax */}
        <div
          ref={cardRef}
          onPointerMove={onCardMove}
          onPointerLeave={onCardLeave}
          style={{
            transform:
              reduced || dragging
                ? undefined
                : `perspective(1200px) rotateX(${parallax.rx}deg) rotateY(${parallax.ry}deg)`,
            transition: dragging
              ? "none"
              : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 md:p-5 lg:col-span-8"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">
                Validation score space (V vs N)
              </h3>
              <p className="text-[12px] text-[var(--ink-subtle)]">
                Drag dashed lines to move thresholds. N clipped at {N_MAX} for legibility.
              </p>
            </div>
            <span className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-subtle)]">
              2D flat projection
            </span>
          </div>

          <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
            {/* Background plot fill */}
            <div
              className="pointer-events-none absolute rounded-sm border border-[var(--border)] bg-[var(--bg)]"
              style={{
                left: `${(PAD.l / W) * 100}%`,
                top: `${(PAD.t / H) * 100}%`,
                width: `${(iw / W) * 100}%`,
                height: `${(ih / H) * 100}%`,
              }}
            />
            {/* Canvas 2D point cloud with soft parallax offset */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                left: `${(PAD.l / W) * 100}%`,
                top: `${(PAD.t / H) * 100}%`,
                width: `${(iw / W) * 100}%`,
                height: `${(ih / H) * 100}%`,
                transform:
                  reduced || dragging
                    ? undefined
                    : `translate(${parallax.tx}px, ${parallax.ty}px)`,
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            {/* SVG Overlay: grid, labels, draggable threshold crosshairs */}
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              onPointerMove={onPointerMove}
              onPointerUp={() => setDragging(null)}
              onPointerLeave={() => setDragging(null)}
              className="absolute inset-0 h-full w-full touch-none select-none"
              role="img"
              aria-label="Interactive scatter plot of Validity score V versus Mahalanobis novelty N for 1,855 stored validation molecules"
            >
              {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
                <g key={`v-${v}`}>
                  <line x1={PAD.l} y1={sy(v)} x2={PAD.l + iw} y2={sy(v)} stroke="var(--border)" strokeWidth="0.7" />
                  <text x={PAD.l - 8} y={sy(v) + 3.5} textAnchor="end" fontSize="10.5" fill="var(--ink-subtle)" fontFamily="var(--font-mono)">
                    {v.toFixed(1)}
                  </text>
                </g>
              ))}
              {[0, 10, 20, 30, 40].map((n) => (
                <g key={`n-${n}`}>
                  <line x1={sx(n)} y1={PAD.t} x2={sx(n)} y2={PAD.t + ih} stroke="var(--border)" strokeWidth="0.7" />
                  <text x={sx(n)} y={PAD.t + ih + 16} textAnchor="middle" fontSize="10.5" fill="var(--ink-subtle)" fontFamily="var(--font-mono)">
                    {n}
                  </text>
                </g>
              ))}

              <text x={PAD.l + 8} y={PAD.t + 16} fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--validity)" fontWeight="600">
                Corrupted
              </text>
              <text x={PAD.l + iw - 8} y={PAD.t + 16} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--weak)" fontWeight="600">
                Both
              </text>
              <text x={PAD.l + 8} y={PAD.t + ih - 8} fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--works)" fontWeight="600">
                Normal
              </text>
              <text x={PAD.l + iw - 8} y={PAD.t + ih - 8} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--novelty)" fontWeight="600">
                Novel
              </text>

              <g
                className="cursor-ew-resize"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                  setDragging("n");
                }}
              >
                <line x1={sx(tN)} y1={PAD.t} x2={sx(tN)} y2={PAD.t + ih} stroke="transparent" strokeWidth="14" />
                <line x1={sx(tN)} y1={PAD.t} x2={sx(tN)} y2={PAD.t + ih} stroke="#7C3AED" strokeWidth="1.8" strokeDasharray="5 4" />
                <rect x={Math.min(W - PAD.r - 82, Math.max(PAD.l, sx(tN) - 41))} y={PAD.t - 18} width="82" height="17" rx="3" fill="#7C3AED" />
                <text x={Math.min(W - PAD.r - 41, Math.max(PAD.l + 41, sx(tN)))} y={PAD.t - 6} textAnchor="middle" fontSize="10" fill="#FFFFFF" fontFamily="var(--font-mono)" fontWeight="600">
                  tN = {tN.toFixed(2)}
                </text>
              </g>

              <g
                className="cursor-ns-resize"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                  setDragging("v");
                }}
              >
                <line x1={PAD.l} y1={sy(tV)} x2={PAD.l + iw} y2={sy(tV)} stroke="transparent" strokeWidth="14" />
                <line x1={PAD.l} y1={sy(tV)} x2={PAD.l + iw} y2={sy(tV)} stroke="#2563EB" strokeWidth="1.8" strokeDasharray="5 4" />
                <rect x={PAD.l + 6} y={Math.max(PAD.t + 2, sy(tV) - 21)} width="88" height="17" rx="3" fill="#2563EB" />
                <text x={PAD.l + 50} y={Math.max(PAD.t + 14, sy(tV) - 9)} textAnchor="middle" fontSize="10" fill="#FFFFFF" fontFamily="var(--font-mono)" fontWeight="600">
                  tV = {tV.toFixed(4)}
                </text>
              </g>

              <text x={PAD.l + iw / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--ink-muted)" fontFamily="var(--font-mono)">
                Mahalanobis Novelty N (non-squared)
              </text>
              <text
                x={14}
                y={PAD.t + ih / 2}
                textAnchor="middle"
                fontSize="11"
                fill="var(--ink-muted)"
                fontFamily="var(--font-mono)"
                transform={`rotate(-90 14 ${PAD.t + ih / 2})`}
              >
                Validity Score V
              </text>
            </svg>
          </div>

          {/* Split Toggles */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
            <div className="flex flex-wrap gap-2">
              {SPLIT_META.map((sm) => {
                const on = visible[sm.id];
                return (
                  <button
                    key={sm.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleSplit(sm.id)}
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[11px] transition-opacity ${
                      on
                        ? "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
                        : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-subtle)] opacity-60"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: sm.color }} />
                    {sm.label} ({sm.count})
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={resetPaper}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset (0.1068 / 23.74)
            </button>
          </div>
        </div>

        {/* Live Readout Panel (4 cols) */}
        <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-4 flex flex-col justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-[var(--ink)]">Threshold controls</h3>
            <p className="mt-0.5 text-[12px] text-[var(--ink-subtle)]">
              Live recomputation using Eq. 12.
            </p>

            <div className="mt-4 space-y-3">
              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                <div className="flex items-center justify-between text-[12px]">
                  <label htmlFor="slider-tv" className="font-semibold" style={{ color: "var(--validity)" }}>
                    Validity (tV)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">
                    {tV.toFixed(4)}
                  </span>
                </div>
                <input
                  id="slider-tv"
                  type="range"
                  min={0}
                  max={1}
                  step={0.002}
                  value={tV}
                  onChange={(e) => setTV(Number(e.target.value))}
                  className="mt-2 w-full accent-[#2563EB]"
                />
              </div>

              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                <div className="flex items-center justify-between text-[12px]">
                  <label htmlFor="slider-tn" className="font-semibold" style={{ color: "var(--novelty)" }}>
                    Novelty (tN)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">
                    {tN.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-tn"
                  type="range"
                  min={0}
                  max={N_MAX}
                  step={0.1}
                  value={tN}
                  onChange={(e) => setTN(Number(e.target.value))}
                  className="mt-2 w-full accent-[#7C3AED]"
                />
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
                Live quadrant routing (%)
              </p>
              <table className="w-full border-collapse text-left font-mono text-[11px] tabular-nums">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--ink-subtle)]">
                    <th className="pb-1.5 pr-2 font-normal">Split</th>
                    <th className="pb-1.5 px-1 text-right font-normal">Norm</th>
                    <th className="pb-1.5 px-1 text-right font-normal" style={{ color: "var(--validity)" }}>Corr</th>
                    <th className="pb-1.5 px-1 text-right font-normal" style={{ color: "var(--novelty)" }}>Nov</th>
                    <th className="pb-1.5 pl-1 text-right font-normal">Both</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {routing.map((r) => (
                    <tr key={r.split}>
                      <td className="py-2 pr-2 text-[var(--ink)] whitespace-nowrap">{r.split.replace("_val", "").replace("novel_", "n_")}</td>
                      <td className="py-2 px-1 text-right text-[var(--ink-muted)]">{r.pct.normal.toFixed(1)}%</td>
                      <td className="py-2 px-1 text-right font-semibold" style={{ color: "var(--validity)" }}>
                        {r.pct.corrupted.toFixed(1)}%
                      </td>
                      <td className="py-2 px-1 text-right font-semibold" style={{ color: "var(--novelty)" }}>
                        {r.pct.novel.toFixed(1)}%
                      </td>
                      <td className="py-2 pl-1 text-right text-[var(--ink-muted)]">{r.pct.both.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {scaffoldStats && (
              <div
                className="mt-4 rounded-md border p-3 text-[12px]"
                style={{ backgroundColor: "var(--weak-bg)", borderColor: "var(--weak-border)" }}
              >
                <span className="font-mono font-semibold tabular-nums" style={{ color: "var(--weak)" }}>
                  {fmtPct(scaffoldStats.pct.novel, 2)}
                </span>{" "}
                of <code className="font-mono text-[11px]">novel_scaffold_val</code> routed to{" "}
                <strong>Novel</strong> at these thresholds.
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
              Quick presets
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={resetPaper}
                className="rounded border border-[var(--border)] bg-[var(--ink)] px-2.5 py-2 font-mono text-[11px] font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                Paper (id_val)
              </button>
              <button
                type="button"
                onClick={setControlB}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 font-mono text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
              >
                Control B (17.41)
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
