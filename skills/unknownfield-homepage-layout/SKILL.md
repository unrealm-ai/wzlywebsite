---
name: unknownfield-homepage-layout
description: Use when editing, redesigning, reviewing, or adding any page or section of the UnknownField/未知领域 website. Describes the v2 design system (Klein blue + paper + ink, editorial grid, mono labels, generative field visual) and the shared components every section must reuse.
---

# 未知领域 Website · Design System v2

The site was redesigned from scratch. Every new or edited section must follow this system instead of inventing new styles.

## Brand tokens (defined in `src/app/globals.css` via Tailwind v4 `@theme`)

| Token | Value | Use |
| --- | --- | --- |
| `klein` | `#0000FF` | The **only** accent hue. Taken from the logo. CTAs, highlights, active states, small square bullets. |
| `klein-deep` / `klein-soft` | `#0000C4` / `#8C8CFF` | Hover state / blue text on dark backgrounds (pure `#0000FF` fails contrast on ink). |
| `paper` / `paper-2` | `#F4F4F0` / `#E9E9E3` | Default page background / subtle filled surfaces. |
| `ink` / `ink-2` / `ink-3` | `#0A0A0D` … | Dark sections, footer, dark cards. |
| `muted` / `subtle` | grey text | Body copy / tertiary text. |
| `line` / `line-strong` / `line-dark` | translucent | Hairlines on paper / stronger borders / hairlines on ink. |

Do **not** introduce new hues (no gold, orange, gradients of other colours). Derive variants with opacity (`text-white/55`, `bg-ink/70`).

## Typography

- `display` class: large headings, weight 600, tracking −0.035em. Sizes use `clamp()` (hero ≈ `clamp(3.4rem,10.4vw,10.5rem)`, section ≈ `clamp(2.25rem,5.2vw,4.75rem)`).
- `eyebrow` class: mono, 11px, uppercase, 0.14em tracking. Used for labels, indices, metadata rows.
- Chinese falls back to PingFang SC / Hiragino / YaHei; Latin uses Geist + Geist Mono.

## Layout grammar

- `Container` (max 1400px, `width="narrow"` = 880px for articles).
- 12-column grid on `lg`. Typical split: title `lg:col-span-7`, description `lg:col-span-4 lg:col-start-9`, bottom-aligned.
- Every section opens with `SectionHeader` (`src/components/layout/SectionHeader.tsx`): hairline + `■ Label / 中文` on the left, `(0N)` on the right, then title + description. Inner pages use `PageHero`.
- Section rhythm on the homepage: paper → ink → paper → paper-2 → paper → klein CTA → ink footer.
- Radii: cards `rounded-[24px]`, hero visual `rounded-[28px]`, buttons `rounded-full`.
- Small solid squares (`h-2 w-2 bg-klein`) are the recurring bullet/marker — echoing the logo's block geometry.

## Components to reuse

- `ButtonLink` (`ui/Button.tsx`): variants `primary | ink | outline | outline-light | white`, sizes `md | lg`, animated arrow.
- `Logo` / `LogoMark` (`brand/Logo.tsx`): vector logo, colour follows `currentColor`.
- `FieldCanvas` (`visual/FieldCanvas.tsx`): generative perspective dot-field used in the hero. Pauses off-screen, respects reduced motion.
- `ContactSection`: full-bleed Klein-blue closing CTA, reused at the bottom of home / products / about.

## Rules

- Content must stay visible without JS. No scroll-reveal that hides content; only the CSS `animate-rise` entrance on hero elements.
- Hover states: lift (`-translate-y-1`), arrow nudge, or Klein fill. Keep transitions on `ease-[var(--ease-out-expo)]`.
- Keep product / news / team data in `src/lib/*` and page-level constants; don't duplicate copy across components.
- Avoid `setState` inside `useEffect` bodies (eslint `react-hooks` rules) — use `useSyncExternalStore` or event handlers.
- After edits run `pnpm typecheck`, `pnpm lint`, `pnpm build`, and visually check desktop (1440px) and mobile (390px).
