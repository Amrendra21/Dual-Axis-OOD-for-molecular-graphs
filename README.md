# Dual-Axis OOD Detection — Project Website

Static companion website built with Next.js (App Router, TypeScript strict, `output: "export"`), Tailwind CSS, Motion, React Three Fiber, and KaTeX.

All displayed experimental metrics are sourced from repository CSV/JSON artifacts via `src/data/results.ts` and checked before every build by `scripts/verify-numbers.mjs`.

## Local development

```bash
cd web
npm install
npm run build:data
npm run dev
```

## Build & verification

```bash
npm run build        # runs prebuild (build:data + verify:numbers) then next build -> out/
npm run typecheck    # tsc --noEmit
npm run test:routing # verifies Eq. 12 reproduces Table IX
```

## Updating data from artifacts

Edit repo CSV/JSON artifacts (or `src/data/results.ts`), then run:

```bash
npm run build:data
npm run verify:numbers
```

Note: This site contains **no live model inference**. The Router Explorer operates interactively over the 1,855 precomputed validation scores exported to `public/data/scores_val.json`.

## Deployment (Vercel)

- **Root Directory:** `web/`
- **Build Command:** `npm run build`
- **Output Directory:** `out/`
- **Framework Preset:** Next.js (static export)

Design tokens are documented in [DESIGN.md](./DESIGN.md).
