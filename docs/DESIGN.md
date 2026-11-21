---
version: alpha
status: final
name: Terminal Noir
description: Cold near-black surfaces stepped by luminance, one amber accent, editorial serif titles and a mono voice for the machine.
colors:
  primary: "#f5a623"
  primary-foreground: "#0b0b0c"
  background: "#0b0b0c"
  surface: "#121214"
  surface-elevated: "#18181b"
  border: "#222226"
  border-strong: "#6b6b74"
  selection: "#52525b"
  foreground: "#f4f4f5"
  muted-foreground: "#a1a1aa"
  success: "#34d399"
  warning: "#facf9e"
  destructive: "#ffb7b0"
  whatsapp: "#25d366"
  whatsapp-foreground: "#0b0b0c"
typography:
  hero:
    fontFamily: Newsreader
    fontSize: 67.2px
    fontWeight: 400
    lineHeight: 1.05
  display:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.1
  headline-lg:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.2
  headline-md:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  lead:
    fontFamily: Inter
    fontSize: 19.2px
    fontWeight: 400
    lineHeight: 1.65
  prose:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.2em
  mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  paragraph: 20px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  button-ghost:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  terminal-window:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.mono}"
    rounded: "{rounded.lg}"
  tech-badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  eyebrow:
    textColor: "{colors.primary}"
    typography: "{typography.label-sm}"
  popover:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  status-dot-available:
    backgroundColor: "{colors.success}"
    rounded: "{rounded.full}"
  alert-warning:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.warning}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  alert-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.destructive}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  whatsapp-button:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.whatsapp-foreground}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
---

# nandomoreira.dev - Design

<!--
Format: Google Labs DESIGN.md spec (version alpha), https://github.com/google-labs-code/design.md
Extracted from the built system on 2026-11-21: src/styles/global.css (@theme and
the Paper blocks), src/components/ui/*.astro and docs/DESIGN-GUIDELINES.md, which
holds the pt-BR history and rationale of each decision. Front matter tokens are the
Noir (default) values; Paper is mapped in Colors > Named Rules.
Source of the palette: ~/dev/projects/terminalnoir/palette/palette.json.
Validate with: npx -y @google/design.md lint docs/DESIGN.md
Written in English on purpose: DESIGN.md-aware tools parse these headings.
-->

## Overview

Terminal Noir: a technical, editorial dark interface with comfortable density and generous breathing room between sections. The temperature is cold and neutral, and all the warmth sits in one amber accent that marks where the eye should go. Noir (dark) is the default; Paper (light) follows `prefers-color-scheme` on the first visit and a footer toggle afterwards. The UI should read as competent and calm: evidence, tables and real data carry the aesthetic, not illustration.

Three families, one job each: Newsreader gives titles editorial weight, Inter carries body and chrome, JetBrains Mono is the voice of the machine (navigation, eyebrows, dates, technologies, code).

Discarded: the warm Exquisitus ramp (replaced 2026-10-16), the minimal editorial light look, phosphor-green brutalism, multicolor palettes, 3D or WebGL heroes. The dark terminal with amber is a known developer-portfolio cliche; differentiation comes from content and the machine layer, not from the palette.

**References:** Linear: type hierarchy and restraint with color. Vercel: dark surfaces separated by hairlines instead of shadows. Raycast: information density without noise. Stitch project `3626158459540278205`: the Terminal Noir screens the site was rebuilt from.

## Colors

Semantic tokens only; no loose hex in components (`tests/design-system/no-ad-hoc-values.test.ts`). Values are sRGB hex because the contrast gate reads hex.

- **Primary (#f5a623):** amber accent for primary CTA, links, commands, eyebrows and the focus ring. 9.71:1 on `background`. Text on it is always `primary-foreground`.
- **Background (#0b0b0c):** the page.
- **Surface (#121214):** cards and panels (layer 1).
- **Surface elevated (#18181b):** popovers, dialogs, floating elements (layer 2).
- **Border (#222226):** decorative hairline, 1.24:1. Never the only delimiter of an interactive target or the only carrier of information.
- **Border strong (#6b6b74):** outline of fields, hovered and interactive targets, 3.73:1.
- **Foreground (#f4f4f5) / Muted foreground (#a1a1aa):** primary text (17.90:1) and secondary text or metadata (7.68:1). Nothing darker than muted is used for text.
- **Success (#34d399), Warning (#facf9e), Destructive (#ffb7b0):** availability and passing state, archived or caution, form error and failure.
- **WhatsApp (#25d366):** only on the floating WhatsApp button, with a dark icon.

Minimum contrast 4.5:1 for every text token on `background`, `surface` and `surface-elevated`, in both themes; 3:1 for graphic components. No information is conveyed by color alone: catalog blocks and project states always carry a text label.

### Named Rules

- **Paper mapping (light):** background `#fbfaf7`, surface `#f1efea`, surface-elevated `#e9e6df`, border `#dcd8cf` (1.36:1, same restriction as Noir), border-strong `#88837a`, selection `#d6d2c8`, foreground `#1c1a17`, muted-foreground `#5e5a53`, primary `#865700`, primary-foreground `#fbfaf7`, success `#0b7656`, warning `#8a5300`, destructive `#b42318`, whatsapp `#075e54` with a `#fbfaf7` icon. The block exists twice in `global.css` (system media query and `[data-theme="paper"]`) and `paper-contrast.test.ts` fails if they diverge.
- **Accent discipline:** amber is reserved for action, link, focus and the active state. Never decoration, never a background fill outside the primary button.
- **Focus ring:** `outline-2 outline-offset-2 outline-primary` on every interactive element.
- **Disabled:** opacity 60% and `cursor-not-allowed`; hover and active are removed.
- **Overlay:** the header turns translucent (`background` at 90%) with `backdrop-blur` on scroll; translucency always comes with blur.
- **Selection:** `selection` token with foreground text (7.03:1 in Noir).
- **Code blocks:** the Shiki port of Terminal Noir (`terminal-noir` and `terminal-noir-paper`, `src/lib/code/themes/`), switched by the effective theme.
- **Reading mode:** black (`#000000` / `#e6e2d9` / `#f5a623`), sepia (`#f4ecd8` / `#3b2f22` / `#8a5300`) and light (`#fbfaf7` / `#1c1a17` / `#865700`) repoint the color tokens and win over the site theme while the mode is on.

## Typography

- **Headlines:** Newsreader, variable, weight 400 to 500 and optical size 24 to 72. Hero, page, post and case titles, and long-form section headings. Weight stays at 400 or 500; `font-semibold` caps at 500.
- **Body and interface:** Inter, variable, 400 to 600. Post and case body through `Prose`, lead paragraphs, summaries, button labels, interface text.
- **Labels and machine voice:** JetBrains Mono 400 and 500. Navigation, eyebrows (11px, 0.2em tracking, uppercase), dates, technologies, counters, endpoints and code; `tabular-nums` on numbers. Never mono as a costume for prose.

Fonts are self-hosted WOFF2 with `font-display: swap` and a Latin subset. No external font host.

Running text stays between 65 and 75 characters per line; `Prose` limits the measure.

### Named Rules

- Long-form body is sans, 18px/1.7 (decided 2026-10-15 after comparing with a serif body on the dark ground).
- Inline code is `0.875em`, so it follows the text around it.
- `StatItem` values use Newsreader at the `headline-lg` size in the accent, always with a label and a context line.
- Tracking is never tighter than -0.04em; only eyebrows widen it (0.2em).

## Layout

Single-column flow, mobile-first, no horizontal scroll from 320px. The horizontal lock is `overflow-x: clip`, never `hidden`, so the sticky header keeps working (gated in `tests/design-system/global-tags.test.ts`).

- **Containers:** `page` and `frame` 1280px (header, footer and page column align); `list` 848px for blog and archive columns; `sheet` 1024px for the resume; `narrow` 768px and `measure` 672px for sales reading columns. Header and footer rules cross the full viewport; the container applies to the inner row.
- **Breakpoints:** base 320px (one column, collapsed navigation), sm 640px (catalog in 2 columns), lg 1024px (catalog in 3 columns, full horizontal navigation, contact in two columns), xl 1280px (container at its cap, availability pill in the header).
- **Spacing rhythm:** xs 4, sm 8, md 16, paragraph 20, lg 24, xl 40, 2xl 64 (between sections on mobile), 3xl 96 (between sections on desktop). Hero on desktop: 200px above the text, 120px below. No value outside the scale.
- **Navigation:** sticky header with brand (status dot plus mono wordmark, "moreira" in amber) and links; a command palette loaded on demand (key `T` toggles the theme); a one-line mono footer with Privacy, GitHub, LinkedIn, RSS, AGENTS.md, Top and the theme button.
- **Work layouts:** home in sections separated by `SectionRule`; catalogs as galleries with generative case art; blog as a list of `PostRow`; resume as a sheet; contact as master-detail (form left, terminal brief and MCP card right) from lg.
- Anchors scroll smoothly with `scroll-padding-top` of 96px; tables inside cases scroll inside their own container.

## Elevation & Depth

Hierarchy comes from luminance steps and hairlines, never from drop shadows on the page.

| Level | Mechanism | Use |
|---|---|---|
| 0 | `background`, no border | Page |
| 1 | `surface` with 1px `border` | Card, panel, project card |
| 2 | `surface-elevated` with 1px `border-strong` | Popover, tooltip, palette |
| 3 | `surface-elevated`, border and a backdrop over the page | Modal (`quote-dialog`) |

### Named Rules

- **Glow:** `0 0 24px rgb(245 166 35 / 0.25)` on the primary button hover. It is the only glow in the system.
- **Window shadow:** `0 12px 32px rgb(0 0 0 / 0.45)` only under the sales hero's stacked windows. It is the only drop shadow.
- Interactive cards raise their hairline from `border` to `border-strong` on hover; they never gain a shadow.

## Shapes

- **Radius:** 4px (`sm`) for badges, technology tags, chips and `kbd`; 6px (`md`) for buttons, inputs, controls and cards; 8px (`lg`) for panels, code blocks and terminal windows; full for avatar and status dot. No pill buttons.
- **Borders:** 1px everywhere; 2px only for the focus outline. Edges use the `border` token, never white at low alpha.
- **Icons:** Lucide through `astro-icon`, outline style, 16 to 20px; service icons at 20px inside a 32px box. Icon-only controls carry an `aria-label`.

## Components

Own components in Astro under `src/components/ui/`, with no UI library and no client islands. Variants compose Tailwind utilities in the markup; `@apply` is allowed only for pure global tags (`html`, `body`, `*`).

- **Button:** primary (amber fill, glow on hover), secondary (`surface` with `border-strong`, amber border on hover), ghost (text, `surface-elevated` and amber text on hover). Optional trailing arrow that steps forward on hover. `min-h-11 min-w-11`. Can open the quote dialog through invoker commands.
- **Card:** level 1 surface, optional `interactive` variant.
- **TerminalWindow:** bar with three dots, file name and an `actions` slot; body on `background`; server-side highlight of the AGENTS.md brief.
- **SectionHeader:** eyebrow in mono and amber; with `step`, shows `01 //` (hidden from screen readers) and the title in Inter.
- **StatItem, TechBadge, StatusDot, ListRow, PostRow, Prose, CodeBlock, CopyButton, Alert, EmptyState, PageHeader, UpdatedAt, SectionRule, Portrait, AvailabilityCard, ServiceCards, TocColumns.**
- **ClosingCta:** card with mono eyebrow, Newsreader title and a primary button with arrow.
- **Case art fallback:** deterministic generative block from the slug; never an empty slot or a broken-image icon.

Every interactive component has `default`, `hover`, `focus-visible`, `active` and `disabled`; forms add `loading` and `error` states with text, not color alone. Every list has a filled and an empty state. Motion stays smooth and respects `prefers-reduced-motion`.

Interaction patterns in use: native `<dialog>` for the quote form, a command palette loaded on demand, Giscus comments loaded near the viewport, CSS-only reading mode (`:has()` with switch and radios) with steppers operated by arrow keys. No toasts, no infinite scroll.

### Motion

- **Durations:** fast 150ms (hover, color), base 250ms (element entrance, reveal), slow 500ms (page transition, page block entrance, menu underline).
- **Easing:** `cubic-bezier(0, 0, 0.2, 1)` (ease-out) for every token.
- **Authored moment:** page entrance, blocks rise 1.5rem with fade in five staggered levels 100ms apart; the top is readable at 400ms and the last level ends at 1.2s.
- **Navigation:** cross-document View Transitions in CSS; the header keeps `view-transition-name: site-header`.
- **Menu underline:** a 1px amber stroke animated by `transform: scaleX`, entering left and leaving right.
- Only `transform`, `opacity` and color properties animate. Under `prefers-reduced-motion: reduce`, movement stops, state changes stay and smooth scroll becomes instant.

## Do's and Don'ts

- Do keep a visible amber focus ring on every interactive element.
- Do give every field an associated label and every icon-only control an `aria-label`.
- Do keep touch targets at 44px or more.
- Do pair every number with its narrative and every status color with a text label.
- Don't hardcode a value that is not a token; a loose hex or an arbitrary Tailwind value fails the suite.
- Don't use `border` alone to delimit an interactive target; use `border-strong` or `primary`.
- Don't add a second primary button to the hero or a second accent hue to the palette.
- Don't add drop shadows for depth or alpha surfaces over the page; step luminance instead.
- Don't add a client script or a `client:*` directive without a named exception and a gzip budget.
- Don't put amber text on an amber fill; text on `primary` is always `primary-foreground`.
