import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Github } from "lucide-react";
import { AUTHORS } from "@/data/results";

export const metadata: Metadata = {
  title: "Team — Dual-Axis OOD Detection",
  description: "Authors of the Dual-Axis OOD Detection diagnostic empirical study.",
};

export default function TeamPage() {
  return (
    <div className="container-page py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to overview
      </Link>

      <div className="mt-6 max-w-[64ch]">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
          Authors &amp; affiliation
        </p>
        <h1 className="mt-2 text-[2rem] font-semibold tracking-[-0.02em] text-[var(--ink)]">
          Research team
        </h1>
        <p className="mt-2 text-[15px] text-[var(--ink-muted)]">
          Dept. of CSE(AI), KIET Group of Institutions, Ghaziabad.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AUTHORS.map((a) => (
          <div
            key={a.name}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <h2 className="text-[16px] font-semibold text-[var(--ink)]">{a.name}</h2>
            <p className="mt-1 font-mono text-[11px] text-[var(--ink-subtle)]">
              Dept. of CSE(AI), KIET Group of Institutions, Ghaziabad
            </p>
            <p className="mt-3 text-[13px] leading-[1.55] text-[var(--ink-muted)]">{a.role}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <a
          href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
        >
          <Github className="h-4 w-4" />
          Contact via GitHub repository
        </a>
      </div>
    </div>
  );
}
