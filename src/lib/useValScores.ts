"use client";

import { useEffect, useState } from "react";
import type { ValScorePoint } from "@/lib/routing";

let cached: ValScorePoint[] | null = null;
let inflight: Promise<ValScorePoint[]> | null = null;

function loadScores(): Promise<ValScorePoint[]> {
  if (cached) return Promise.resolve(cached);
  if (!inflight) {
    inflight = fetch("/data/scores_val.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ValScorePoint[]>;
      })
      .then((data) => {
        cached = data;
        return data;
      })
      .catch(() => {
        inflight = null;
        return [];
      });
  }
  return inflight;
}

export function useValScores(): ValScorePoint[] {
  const [scores, setScores] = useState<ValScorePoint[]>(() => cached ?? []);

  useEffect(() => {
    let active = true;
    if (cached) {
      setScores(cached);
      return;
    }
    // Defer fetch slightly so hero paints cleanly first
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const start = () => {
      loadScores().then((d) => {
        if (active && d.length > 0) setScores(d);
      });
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 800 });
      return () => {
        active = false;
        w.cancelIdleCallback?.(id);
      };
    }
    const t = window.setTimeout(start, 150);
    return () => {
      active = false;
      window.clearTimeout(t);
    };
  }, []);

  return scores;
}
