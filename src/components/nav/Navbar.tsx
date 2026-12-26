"use client";

import Link from "next/link";
import { Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/#overview", label: "Overview" },
  { href: "/#results", label: "Results" },
  { href: "/#method", label: "Method" },
  { href: "/#explorer", label: "Explorer" },
  { href: "/#limitations", label: "Limitations" },
  { href: "/#reproduce", label: "Reproduce" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-sans text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] whitespace-nowrap"
        >
          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "var(--validity)" }} />
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "var(--novelty)" }} />
          </span>
          <span>Dual-Axis OOD</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-normal text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Amrendra21/Dual-Axis-OOD-Detection"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2 text-[14px] text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 flex gap-4 border-t border-[var(--border)] pt-2 px-2">
              <Link href="/paper" onClick={() => setOpen(false)} className="text-[13px] text-[var(--ink-muted)]">
                Paper
              </Link>
              <Link href="/team" onClick={() => setOpen(false)} className="text-[13px] text-[var(--ink-muted)]">
                Team
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
