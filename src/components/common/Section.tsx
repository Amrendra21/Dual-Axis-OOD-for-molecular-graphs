"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_CALM } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  noBorder?: boolean;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  noBorder = false,
}: SectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-16 py-14 md:py-20",
        !noBorder && "border-t border-[var(--border)]",
        className
      )}
    >
      <div className="container-page">
        {(eyebrow || title || description) && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_CALM }}
            className="mb-8 max-w-[68ch] md:mb-10"
          >
            {eyebrow && (
              <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--ink-subtle)]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--ink)] md:text-[1.875rem]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-muted)]">
                {description}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
