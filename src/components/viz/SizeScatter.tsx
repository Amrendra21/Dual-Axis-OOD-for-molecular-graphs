"use client";

import { useEffect, useMemo, useRef } from "react";
import type { ValScorePoint } from "@/lib/routing";
import { REGISTRY } from "@/data/results";
import { fmt } from "@/lib/format";

export function SizeScatter({ points }: { points: ValScorePoint[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { idPts, novPts, maxX, maxY } = useMemo(() => {
    const id = points.filter((p) => p.split === "id_val" && p.n_heavy != null);
    const nov = points.filter((p) => p.split === "novel_scaffold_val" && p.n_heavy != null);
    const mx = Math.max(
      ...id.map((p) => p.n_heavy ?? 0),
      ...nov.map((p) => p.n_heavy ?? 0),
      60
    );
    const my = Math.max(...id.map((p) => p.N), ...nov.map((p) => p.N), 40);
    return {
      idPts: id,
      novPts: nov,
      maxX: Math.min(80, Math.ceil(mx / 10) * 10),
      maxY: Math.min(50, Math.ceil(my / 10) * 10),
    };
  }, [points]);

  const W = 420;
  const H = 250;
  const PAD = { t: 16, r: 16, b: 36, l: 42 };
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;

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

    const draw = (arr: ValScorePoint[], color: string, alpha: number) => {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      for (const p of arr) {
        const x = (Math.min(p.n_heavy ?? 0, maxX) / maxX) * iw;
        const y = ih - (Math.min(p.N, maxY) / maxY) * ih;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    draw(idPts, "#64748B", 0.4);
    draw(novPts, "#7C3AED", 0.48);
    ctx.globalAlpha = 1;
  }, [idPts, novPts, maxX, maxY, iw, ih]);

  const sx = (x: number) => PAD.l + (Math.min(x, maxX) / maxX) * iw;
  const sy = (y: number) => PAD.t + ih - (Math.min(y, maxY) / maxY) * ih;

  return (
    <div>
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: `${(PAD.l / W) * 100}%`,
            top: `${(PAD.t / H) * 100}%`,
            width: `${(iw / W) * 100}%`,
            height: `${(ih / H) * 100}%`,
          }}
        />
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Scatter plot of Mahalanobis novelty score N versus heavy-atom count for id_val and novel_scaffold_val"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const yVal = Math.round(t * maxY);
            const y = sy(yVal);
            return (
              <g key={t}>
                <line x1={PAD.l} y1={y} x2={W - PAD.r} y2={y} stroke="var(--border)" strokeWidth="1" />
                <text
                  x={PAD.l - 6}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--ink-subtle)"
                  fontFamily="var(--font-mono)"
                >
                  {yVal}
                </text>
              </g>
            );
          })}
          {[0, 20, 40, 60, maxX]
            .filter((v, i, a) => a.indexOf(v) === i && v <= maxX)
            .map((xVal) => (
              <text
                key={xVal}
                x={sx(xVal)}
                y={H - PAD.b + 14}
                textAnchor="middle"
                fontSize="10"
                fill="var(--ink-subtle)"
                fontFamily="var(--font-mono)"
              >
                {xVal}
              </text>
            ))}
          <text
            x={PAD.l + iw / 2}
            y={H - 6}
            textAnchor="middle"
            fontSize="10.5"
            fill="var(--ink-muted)"
            fontFamily="var(--font-mono)"
          >
            Heavy-atom count (clipped at {maxX})
          </text>
          <text
            x={12}
            y={PAD.t + ih / 2}
            textAnchor="middle"
            fontSize="10.5"
            fill="var(--ink-muted)"
            fontFamily="var(--font-mono)"
            transform={`rotate(-90 12 ${PAD.t + ih / 2})`}
          >
            Mahalanobis N
          </text>
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--ink-subtle)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#64748B]" />
          id_val (r = {fmt(REGISTRY.pearsonRIdVal.value, 4)})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
          novel_scaffold (r = {fmt(REGISTRY.pearsonRNovelScaffold.value, 4)})
        </span>
      </div>
    </div>
  );
}
