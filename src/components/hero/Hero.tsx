"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, FileText, Github } from "lucide-react";
import { useEffect, useState } from "react";
import { canUseWebGL } from "@/lib/webgl";
import { MoleculeFallback } from "./MoleculeFallback";
import { StatStrip } from "./StatStrip";

const MoleculeScene = dynamic(() => import("./MoleculeScene"), {
  ssr: false,
  loading: () => <MoleculeFallback className="h-full w-full p-4" />,
});

export function Hero() {
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    if (!canUseWebGL()) return;
    // Defer 3D chunk until after first paint / idle so FCP & LCP stay fast on mobile
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const isSmall = window.matchMedia("(max-width: 767px)").matches;
    if (isSmall) {
      // On narrow mobile screens, only upgrade to WebGL once user interacts
      const enable = () => setUse3D(true);
      window.addEventListener("pointerdown", enable, { once: true, passive: true });
      window.addEventListener("scroll", enable, { once: true, passive: true });
      return () => {
        window.removeEventListener("pointerdown", enable);
        window.removeEventListener("scroll", enable);
      };
    }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setUse3D(true), { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setUse3D(true), 400);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section id="overview" className="scroll-mt-16 pt-12 pb-12 md:pt-16 md:pb-16">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--ink-subtle)]">
              Diagnostic empirical study · Tox21 &amp; SIDER · 10,140 graphs
            </p>
            <h1 className="text-[1.75rem] font-semibold leading-[1.14] tracking-[-0.025em] text-[var(--ink)] sm:text-[2.4rem] lg:text-[2.75rem] break-words">
              Dual-Axis Out-of-Distribution Detection for Molecular Graphs
            </h1>
            <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.55] text-[var(--ink-muted)]">
              Strong detection of invalid molecules does not mean detection of valid but unfamiliar
              ones.
            </p>
            <p className="mt-2 font-mono text-[12px] text-[var(--ink-subtle)]">
              Disentangling Chemical Invalidity from Scaffold Novelty
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/paper"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2.5 text-[14px] font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <FileText className="h-4 w-4" />
                Read the paper
              </Link>
              <a
                href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="#results"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-[14px] font-semibold transition-opacity hover:opacity-80"
                style={{ color: "var(--validity)" }}
              >
                Explore results
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              {use3D ? (
                <MoleculeScene />
              ) : (
                <MoleculeFallback className="h-full w-full p-4" />
              )}
              <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-3 rounded border border-[var(--border)] bg-[var(--bg)]/90 px-2.5 py-1 font-mono text-[10px] text-[var(--ink-subtle)]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#2563EB" }} />
                  V axis
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#7C3AED" }} />
                  N axis
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#B91C1C" }} />
                  valence break
                </span>
              </div>
            </div>
            <p className="mt-2 font-mono text-[11px] text-[var(--ink-subtle)] text-right">
              {use3D
                ? "Scroll to illustrate a valence-violating bond break."
                : "Static molecular graph schematic (WebGL off / reduced motion)."}
            </p>
          </div>
        </div>

        <StatStrip />
      </div>
    </section>
  );
}
