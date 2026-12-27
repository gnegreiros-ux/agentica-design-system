# ADR-117 — Special Gothic for marketing pages, Atkinson Hyperlegible for the product

> **Date:** 2026-12-25
> **Status:** ✅ Active
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-117-marketing-typeface-special-gothic.md
> **Read before:** DESIGN.md, governance/rules/contexts-utilisation.md, governance/rules/tokens-system.md
> **Relations:** ADR-021-atkinson-hyperlegible.md, ADR-023-echelle-typographique-minor-third.md, ADR-028-atkinson-hyperlegible-mono.md, ADR-057-deux-contextes-utilisation.md (amended: maximum title size), ADR-118-illustrations-drawn-in-code.md, ADR-119-every-page-light-and-dark.md, tokens/primitives.json, tokens/semantic.json

This ADR is also the Token Change Request for typography (DESIGN.md section 5). The request for
the illustration colors is in ADR-118. Both parts were approved by Guilherme Negreiros on
2026-12-25. In force on `main`: part A since #384, part B since the new pages of the site.

---

## Approval

| Part | Change | Approval level | Decision |
|------|--------|----------------|----------|
| **A** | Add 2 primitives: the marketing font and the 104px step | Principal Designer | Approved |
| **A** | Add 4 semantic tokens under `marketing.typography` | Design System Lead | Approved |
| **B** | Change `marketing.typography.display.weight` from bold to regular | Design System Lead | Approved |

Part A only adds names: no page changed its look. Part B changes the titles of the marketing
pages, so it shipped with the new pages, not before.

---

## Context

ADR-057 gives Agentica two contexts: marketing pages convince, product pages document. It
separates their spacing and title size, but both use the same typeface. A visitor sees one voice.

The redesign of agentica.design gives each context its own voice. The marketing title also needs
more room: the maximum is 60px today.

---

## Decision

- **Marketing pages use Special Gothic.** These are the pages with `data-context="marketing"`. The list in `governance/rules/contexts-utilisation.md` does not change.
- **The product keeps Atkinson Hyperlegible** (ADR-021): documentation, tokens, components, decisions, and every product screen built with Agentica.
- **Both contexts are part of the design system** (clarified on 2026-12-27). A team that builds a marketing page with Agentica uses Special Gothic too, so the installation guide loads the fonts of both contexts.
- **Code stays in Atkinson Hyperlegible Mono everywhere** (ADR-028), marketing pages included.
- **A marketing page title goes up to 104px.** Section titles stay at 60px at most. Both use the regular weight.
- **Components do not change.** They inherit the font of the page.

### Part A — New tokens

| Token | Value | Use |
|-------|-------|-----|
| `primitive.fontFamily.marketing` | `'Special Gothic', Arial, sans-serif` | Source of the semantic token |
| `primitive.fontSize.9xl` | `6.5rem` (104px) | Source of the semantic token |
| `semantic.marketing.typography.family` | `{primitive.fontFamily.marketing}` | All text of a marketing page, except code |
| `semantic.marketing.typography.hero.size` | `{primitive.fontSize.9xl}` | Page title: maximum size |
| `semantic.marketing.typography.hero.weight` | `{primitive.fontWeight.regular}` | Page title |
| `semantic.marketing.typography.hero.line-height` | `{primitive.lineHeight.display}` | Page title |

Each token has a `$description` and a `com.agentica.usage` block (ADR-102).

104px is three steps of the Minor Third scale above 60px (60 × 1.2³ = 103.7, rounded to a multiple
of 4). The name `9xl` keeps `7xl` (72px) and `8xl` (88px) free for the steps in between.

### Part B — Changed token

| Token | Today | Proposed |
|-------|-------|----------|
| `semantic.marketing.typography.display.weight` | `{primitive.fontWeight.bold}` | `{primitive.fontWeight.regular}` |

`display` becomes the section title of marketing pages. Its size stays at 60px.

---

## Rationale

- The typeface is the first thing that tells the two contexts apart.
- At 104px, the regular weight is strong enough. Bold would be heavy.
- Special Gothic is under the SIL Open Font License and served by Google Fonts, like Atkinson.
- One 32KB file covers weights 400 to 700. The whole range must be requested: components on marketing pages use 500 and 700.
- The existing letter spacing tokens are enough (`tighter`, -0.03em, for large titles).

### Accessibility

Atkinson Hyperlegible is designed for low vision; Special Gothic is not. This is a real cost, and
it is limited on purpose:

- text to work with stays in Atkinson: documentation, rules, tokens, components;
- names that must be read letter by letter stay in Atkinson Hyperlegible Mono;
- reading text on marketing pages is short and at least 16px;
- text colors, and therefore contrasts, do not change;
- titles stay readable at 200% zoom (WCAG 1.4.4).

---

## Impact

| Surface | Effect |
|---------|--------|
| `@agentica-ds/tokens` | Part A: minor release (new names). Part B: a value change that keeps the intent. No name is removed |
| `@agentica-ds/components` | None |
| Site | Marketing pages change typeface and title size. The font link of the site gains one family |
| Figma | Two primitives and four semantic variables to add, one to change |

---

## Token naming benchmark

Required for new tokens by `governance/rules/design-systems-benchmark.md`.

| Source | Convention observed | Decision |
|--------|---------------------|----------|
| [Atlassian](https://atlassian.design/foundations/typography) | One typeface for brand and marketing (Charlie Sans), another for the product (Atlassian Sans) | Adopted ✅ |
| [Material Web](https://material-web.dev/theming/typography) | Two typeface tokens, `brand` and `plain` | Diverged ❌: `marketing` is already the name of the context (ADR-057) |
| [Carbon](https://carbondesignsystem.com/elements/typography/type-sets/) | The largest sizes (up to 92px) exist only in the expressive set; three of its four display styles are light | Adopted ✅: the largest size is marketing only, without bold |

---

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Keep Atkinson Hyperlegible everywhere | The two contexts keep the same voice. |
| Special Gothic everywhere | The product would lose the legibility that ADR-021 chose Atkinson for. |
| Raise `display` to 104px instead of adding `hero` | Page titles and section titles would have the same maximum size. |
| Name the 104px step `7xl` | The scale would have no name left for 72px and 88px. |

---

## Rollout

- **First:** part A, with the rules and guides below. No page changes its look.
- **Then:** part B, with the new pages.

To update with this decision: `governance/rules/contexts-utilisation.md` and
`guidelines/foundations/contextes.md` (maximum title size, weights, font),
`guidelines/foundations/typography.md`, `DESIGN.md` section 6.

## Consequences

- An agent can choose the typeface from the context alone.
- `semantic.marketing.typography.family` is forbidden on a product page and in a component.
- A page loads a second family only if it uses it.
