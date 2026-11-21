# Product

<!--
Durable product truth for coding and design agents, in the section layout that
impeccable reads. Derived from BRIEF.md, PRD.md, MVP-SCOPE.md, the specs under
docs/specs/ and the shipped code (2026-11-21). Facts only; decisions are not
reopened here. Colors, fonts and pixel values live in DESIGN.md. A fact that was
inferred and not confirmed is marked "(inferred)".
Written in English on purpose: tools parse these headings. Human-facing docs in
docs/ stay in pt-BR (project override, docs/specs/00-roadmap.md Decision Log).
-->

## Platform

web

## Stack

- Astro 7.2 in `output: 'server'` with `@astrojs/node` standalone, on Firebase App Hosting (`nandomoreira-dev`, `us-east4`). Push to `main` builds and rolls out.
- TypeScript, Tailwind CSS 4 (theme in `@theme` inside `src/styles/global.css`), Zod for content and payload schemas.
- Content Collections (`projects`, `profile`, `posts`, plus `posts-en` and `projects-en` overlays) as the single source of truth.
- Firestore for `hire_requests`; Vitest with `experimental_AstroContainer`.
- No UI library and no `client:*` islands. Client JavaScript exists only by named exception (see Capabilities and Constraints).
- Side tools: `tools/stats` (Rust TUI and web panel for visits, funnel and leads).

## Users

1. **Technical evaluator (primary).** A CTO, tech lead or head of engineering who decides in a few minutes whether a conversation is worth booking. They hire the site to show a working artifact and an explained technical decision, not a list of technologies. One visit, depth in two or three cases.
2. **AI agent (secondary, and the product thesis).** An MCP client, answer-engine crawler or triage agent acting for a human. It hires the site to extract skills, delivery evidence and availability in structured form, without scraping HTML and without hallucinating.
3. **Non-technical buyer of services (added with `sales-landing`, 2026-10-18).** A small business owner, freelancer or entrepreneur who needs a website, landing page, store, web product, automation or an AI app audit. They hire `/servicos` to understand the offer without jargon and to ask for a quote.

Out of scope: the non-technical agency recruiter who filters by keyword. `resume.json` covers their tools.

## Product Purpose

The public material sold a generic "full-stack web developer" while the real work of the last years is AI agent tooling, data pipelines and AI products in production. It was also invisible to the agents that now do first-pass triage of candidates and vendors. The cost: AI and agent opportunities never arrived, and positioning had to be explained one conversation at a time.

The site is the demonstration of what it claims: readable by humans in pt-BR and English, consumable by agents in English through `llms.txt`, `AGENTS.md`, JSON-LD, a structured resume, an MCP server and a hire endpoint.

Success (North Star): 2 or more qualified conversations started per month, by any channel including `/api/hire`. Qualified means the other side already knows what Fernando does and arrives with a concrete problem.

## Positioning

| Alternative | Its limit | This site's answer |
|---|---|---|
| Traditional dev portfolio | Project grid with stack badges; nothing for an agent to read | Cases with problem, decision and result, plus machine routes |
| LinkedIn | Uniform format, no room for technical depth | A case page per project |
| GitHub | The evaluator must read code to form an opinion | Curation with the narrative the repo does not tell |
| `nandomoreira.dev-chat` (previous site) | Slash commands force exploration; evaluators scan | Scannable sections; the chat survives only as a case |

The cost of the difference: a working MCP server, resume and hire endpoint must stay correct and safe forever, and every human page must keep its machine twin (the AI view at `<page>.md` and `<page>/ia`) in sync through the single content layer.

## Operating Context

- The evaluator reads on desktop during work hours, or on a phone from a LinkedIn or referral link (inferred). Attention is short: the first screen decides.
- The service buyer arrives on a phone more often than on desktop (inferred), reaches the quote dialog or WhatsApp, and expects plain language.
- Agents hit the machine routes at any time, with no rendering. Cold start on Cloud Run can push the first `/api/mcp` call past 1s; that is accepted.
- The author maintains everything alone, 10 to 15 hours a week. Content is versioned with the code; there is no CMS and no logged-in area.

## Capabilities and Constraints

**Must do**

- Home in sections, proof first; portfolio and lab catalogs with case pages; blog (`/posts`) with RSS; `/sobre`, `/contato`, `/curriculo`, `/mcp`, `/now`, `/setup`, `/privacidade`, `/releases`.
- Services hub at `/servicos` and `/en/services`, AI app audit first, with a global `<dialog id="quote-dialog">` that posts to `/api/hire`.
- English human layer under `/en`; every new post ships in pt-BR first, then English.
- Machine layer in English: `llms.txt`, `llms-full.txt`, `AGENTS.md`, `robots.txt`, `sitemap.xml`, JSON-LD (`Person`, `SoftwareApplication`/`CreativeWork`, `WebSite`), `/api/resume.json` (JSON Resume), `/api/resume.txt`, `/api/mcp`, `/api/hire`.
- Server-side visit measurement (middleware, `/v.gif` pixel, `/go` redirects). No analytics script.

**Hard limits**

- Only `src/lib/content/projects.ts` and `src/lib/content/profile.ts` call `getCollection`. A test enforces it.
- Client JavaScript only by named exception, each with a gzip budget enforced by `tests/design-system/no-client-js.build-test.ts`: site controls, theme boot, `/now` audio preview, on-demand command palette, Giscus loader, Turnstile loader.
- Every case has at least one of `repoUrl` or `liveUrl`. Every profile service points to a case that proves it.
- No number without narrative: `StatItem` throws on `value` without `context` (RISK-004, legacy Jekyll stars).
- No email, key, absolute path or private IP on machine routes. `robots.txt` is guidance, not access control.
- `/api/hire` validates strictly, caps size before parse, rate-limits, uses a honeypot and Turnstile when configured, and never returns internals.
- No price, range, deadline or invented metric on any sales page. Everything comes from the proposal.
- Performance: Lighthouse above 90, LCP under 2.5s on 4G, CLS under 0.1. Minimum viewport 320px; current browsers, last two versions.

## Brand Commitments

- **Name:** wordmark `nandomoreira.dev`; display name Fernando Moreira; legal name Fernando Moreira Costa.
- **Headline:** "Desenvolvedor full stack e engenheiro de IA: sistemas web, dados e agentes".
- **Voice:** direct, technical, first person, evidence before claim. Decisions are explained with what was discarded and why. Sales pages switch to plain language for non-technical buyers, with analogies instead of jargon.
- **Language split:** human layer in pt-BR and English; machine layer in English, no exceptions in either direction.
- **Liquid AI** is always mentioned in the past tense. The exit is never mentioned unless he asks; if needed, "saí da Liquid AI".
- **Never:** invented numbers, uptime or speed badges, fake testimonials, "clique aqui" or a bare "saiba mais", em dashes in English translated bodies.

## Evidence on Hand

- Public footprint at kickoff (2026-08-07): GitHub bio with no mention of AI; 964 stars, about 700 from 2018 Jekyll themes.
- Liquid AI result in the profile: base preparation for 20+ real estate developers cut from about five days to at most 30 minutes.
- 30 project files and 71 posts in the content collections (2026-11-21).
- Server-side visit, funnel and lead data read by `tools/stats`. Conversion against the North Star: baseline pending.
- External MCP and `resume.json` calls (hypothesis H3): baseline pending.

## Product Principles

1. **Evidence before claim:** no section, card or number ships without a case, artifact or context behind it.
2. **One primary action per fold:** the home hero carries at most one primary button (zero since 2026-10-19); a second equal-weight CTA is rejected.
3. **Machine parity:** a human page without its machine counterpart is not done; anything that cannot be safely exposed to a hostile crawler stays off public routes.
4. **Server first:** a feature that needs client JavaScript must justify a named exception and a gzip budget, or it is rejected.
5. **Single source of truth:** content is read only through `src/lib/content/`; a page that reads a collection directly is rejected.
6. **Gates over intentions:** a rule that matters becomes a failing test; a gate is never relaxed to make the suite pass.

## Accessibility & Inclusion

- WCAG 2.1 AA. Every text token clears 4.5:1 on `background`, `surface` and `surface-elevated` in both themes, enforced by `tests/design-system/contrast.test.ts` and `paper-contrast.test.ts`.
- Full keyboard navigation with a visible amber focus ring, a skip link, logical tab order and no heading level skips.
- Touch targets of at least 44px. No information by color alone; status and catalog block always carry a text label.
- `prefers-reduced-motion` removes movement and keeps state changes. `prefers-color-scheme` picks the first theme; the choice is remembered.
- Reading mode on posts: black, sepia and light backgrounds, text size 14 to 28px, line height 1.3 to 2.1, column 480 to 960px; works without JavaScript.
- Languages: pt-BR at the root, English under `/en`, with `hreflang` pairs. No pt-BR string leaks into `/en` (gated).
