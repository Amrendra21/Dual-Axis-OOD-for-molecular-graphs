# Design System — Dual-Axis OOD Detection Website

Tokens derived from the Stitch project **"Dual-Axis OOD"** (`assets/ad190fb0f78049a9b992f4a112f56ff1`, *Scientific Publication*) and reconciled against Section 3 of the project design brief. Where Stitch output conflicted with Section 3 (e.g., red badge accents), Section 3 wins.

## Aesthetic Principles
- **Calm, scientific, editorial minimalism.** Low-contrast hairline outlines over flat tonal layering.
- **No decorative gradients, no neon, no glassmorphism.**
- **Equal visual weight for positive and negative results** (both are core contributions).
- **Color is strictly semantic.**

## Color Tokens

### Light Theme (Default)
| Token | CSS Variable | Value | Usage |
|---|---|---|---|
| Canvas | `--bg` | `#FAFAF8` | Warm off-white page background |
| Surface | `--surface` | `#FFFFFF` | Cards, tables, chart frames |
| Surface Sub | `--surface-muted` | `#F3F4F1` | Inset equation blocks, table headers, subtle pills |
| Border | `--border` | `#E5E7EB` | 1px hairline structural dividers |
| Border Strong | `--border-strong` | `#D1D5DB` | Interactive hover/focus outlines |
| Ink | `--ink` | `#0B0F1A` | Primary headings, body copy, large metrics |
| Ink Muted | `--ink-muted` | `#4B5563` | Descriptions, captions, table sub-labels |
| Ink Subtle | `--ink-subtle` | `#6B7280` | Eyebrows, axis ticks, footnotes |

### Dark Theme (`html.dark`)
| Token | CSS Variable | Value |
|---|---|---|
| Canvas | `--bg` | `#0B0F1A` |
| Surface | `--surface` | `#111827` |
| Surface Sub | `--surface-muted` | `#1A2233` |
| Border | `--border` | `#1F2937` |
| Border Strong | `--border-strong` | `#374151` |
| Ink | `--ink` | `#F3F4F6` |
| Ink Muted | `--ink-muted` | `#9CA3AF` |
| Ink Subtle | `--ink-subtle` | `#6B7280` |

### Semantic Palette (Strictly Enforced)
| Meaning | Light Ink | Light Tint | Light Border | Dark Ink | Dark Tint | Dark Border |
|---|---|---|---|---|---|---|
| Axis 1 · Validity | `#1D4ED8` | `#EFF6FF` | `#BFDBFE` | `#60A5FA` | `#172554` | `#1E3A8A` |
| Axis 2 · Novelty | `#6D28D9` | `#F5F3FF` | `#DDD6FE` | `#A78BFA` | `#2E1065` | `#4C1D95` |
| Works (AUROC ≥ 0.99) | `#047857` | `#ECFDF5` | `#A7F3D0` | `#34D399` | `#064E3B` | `#065F46` |
| Weak / Near Chance (0.45–0.60) / Negative | `#B45309` | `#FFFBEB` | `#FDE68A` | `#FBBF24` | `#451A03` | `#78350F` |
| Neutral | `#374151` | `#F3F4F6` | `#E5E7EB` | `#D1D5DB` | `#1F2937` | `#374151` |

*Exception:* Only the single broken bond in the hero 3D molecule illustration uses muted crimson (`#B91C1C`) to illustrate a chemical valence violation. All UI negative/warning badges use **amber**.

## Typography
- **Sans (`--font-sans`):** `Geist` (via `next/font/google`), fallback `Inter`, system-ui.
- **Mono (`--font-mono`):** `JetBrains Mono` (via `next/font/google`), mandatory for all numbers, CIs, file paths, equations indices, and split IDs.
- **Weights:** Maximum 2 weights per view: `400` (regular) and `600` (semibold).
- **Numerals:** `font-variant-numeric: tabular-nums lining-nums` on every big number and table cell.

### Type Scale
- Display Hero: `clamp(2rem, 4.2vw, 2.75rem)` / `1.12` / `-0.025em` / `600`
- Section Title (H2): `clamp(1.5rem, 2.5vw, 1.875rem)` / `1.2` / `-0.02em` / `600`
- Card Heading (H3): `1.125rem` / `1.35` / `-0.01em` / `600`
- Body Large: `1.0625rem` / `1.6` / `400`
- Body: `0.9375rem` / `1.6` / `400` (prose measure max `68ch`)
- Small / Caption: `0.8125rem` / `1.5` / `400`
- Eyebrow / Label: `0.75rem` / `1.3` / `0.06em` uppercase / `JetBrains Mono` `600`
- Metric Large: `2rem` / `1.1` / `-0.02em` / `JetBrains Mono` `600` tabular
- Metric Medium: `1.25rem` / `1.2` / `JetBrains Mono` `600` tabular

## Spacing, Grid & Radii
- **Container:** max-width `1120px`, horizontal padding `1.5rem` (desktop) / `1rem` (mobile).
- **Section vertical rhythm:** `5rem` (desktop) / `3.5rem` (mobile), hairline top dividers between major sections.
- **Radii:** buttons/inputs/badges `0.375rem` (`6px`), cards/frames `0.5rem` (`8px`).
- **Elevation:** Flat `1px solid var(--border)` hairline borders; subtle `0 1px 2px rgba(11,15,26,0.03)` only on interactive controls.

## Motion
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Duration:** `400ms`–`600ms` for section reveals (`translateY(12px)` → `0`, `opacity: 0` → `1`).
- **Counters:** animate once on viewport entry (`CountUp`).
- **Looping:** ONLY the hero 3D molecule rotates gently. Static SVG fallback under `prefers-reduced-motion`, low-power devices, or missing WebGL.
- **Interactive micro-motion:** subtle hover spotlight/tilt on Headline cards (`SpotlightCard`).
- **Reduced motion:** all CSS transitions and Motion animations honor `@media (prefers-reduced-motion: reduce)`.
