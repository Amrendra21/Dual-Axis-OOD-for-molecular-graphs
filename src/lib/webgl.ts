export function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return false;

    const nav = navigator as Navigator & { deviceMemory?: number };
    if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
    if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) return false;

    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}
