import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <div className="container-page flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-[13px] font-semibold text-[var(--ink)]">
            Dual-Axis OOD Detection for Molecular Graphs
          </p>
          <p className="mt-1 text-[12px] text-[var(--ink-subtle)]">
            Findings are limited to this benchmark (Tox21/SIDER) and to valence-violating corruptions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-[12.5px] text-[var(--ink-muted)]">
          <Link href="/paper" className="hover:text-[var(--ink)]">
            Paper
          </Link>
          <Link href="/team" className="hover:text-[var(--ink)]">
            Team
          </Link>
          <a
            href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--ink)]"
          >
            GitHub
          </a>
          <a
            href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--ink)]"
          >
            MIT License
          </a>
          <a href="/#reproduce" className="hover:text-[var(--ink)]">
            BibTeX
          </a>
        </div>
      </div>
    </footer>
  );
}
