"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  accent?: "validity" | "novelty" | "works" | "weak" | "neutral";
  className?: string;
}

const SPOT_COLOR: Record<NonNullable<SpotlightCardProps["accent"]>, string> = {
  validity: "rgba(37, 99, 235, 0.08)",
  novelty: "rgba(124, 58, 237, 0.08)",
  works: "rgba(5, 150, 105, 0.08)",
  weak: "rgba(217, 119, 6, 0.09)",
  neutral: "rgba(107, 114, 128, 0.07)",
};

export function SpotlightCard({
  children,
  accent = "neutral",
  className,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    setPos({ x, y, active: true });
    setTilt({ rx: -ny * 5.0, ry: nx * 5.0 });
  };

  const onLeave = () => {
    setPos((p) => ({ ...p, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: reduced
          ? undefined
          : `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: pos.active
          ? "transform 120ms ease-out, border-color 180ms ease"
          : "transform 400ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease",
      }}
      className={cn(
        "relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6 hover:border-[var(--border-strong)]",
        className
      )}
    >
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${SPOT_COLOR[accent]}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
