# Usage contexts — Product Mode vs Marketing Mode

> Editorial "direction" decision — how to distinguish pages that persuade from pages that document.
> **Type:** guideline
> **Logical path:** guidelines/foundations/contextes.md
> **Read before:** DESIGN.md, governance/rules/contexts-utilisation.md
> **Relations:** decisions/ADR-057, decisions/ADR-117, decisions/ADR-118, decisions/ADR-119, tokens/semantic.json (semantic.marketing.*)

---

## Why two contexts?

A design system produces homogeneous output by default. Without an explicit distinction, a
product's home page looks like its documentation page: same spacing, same typography, same
visual density.

The two contexts formalize a difference in intent:

| | Product Mode (SaaS) | Marketing Mode (Narrative) |
|-|---------------------|--------------------------|
| **Purpose** | Enable action | Communicate a vision |
| **Reader** | User who is working | Visitor who is evaluating |
| **Tone** | Precision, efficiency | Clarity, conviction |
| **Typeface** | Atkinson Hyperlegible | Special Gothic. Code stays in Atkinson Hyperlegible Mono |
| **Space** | Normal density | Generous breathing room |
| **Hierarchy** | Repeatable, predictable | Editorial, unique |
| **Themes** | Light and dark | Light and dark |

---

## Declaration — how to activate each mode

```html
<!-- Marketing Mode (persuasion pages) -->
<body data-context="marketing">

<!-- Product Mode (default — documentation, components) -->
<body>
```

The attribute has no effect alone: your style sheet gives each context its typeface, and the components
inherit it. [Load and apply the fonts](typography.md#load-and-apply-the-fonts) shows how to install them.

```css
body {
  font-family: var(--agtc-semantic-typography-fontFamily);              /* Atkinson Hyperlegible */
}
body[data-context="marketing"] {
  font-family: var(--agtc-semantic-marketing-typography-family);        /* Special Gothic */
}
```

---

## Tokens by context

### Product Mode — allowed tokens

```css
/* Typography — maximum heading.1 */
font-size: var(--agtc-semantic-typography-heading-1-size);      /* 40px */

/* Spacing — density=normal */
gap: var(--agtc-semantic-space-layout-section);                 /* 48px */
padding: var(--agtc-semantic-space-layout-component);           /* 24px */
```

### Marketing Mode — additional tokens

```css
/* Font — set once on the page, components inherit it */
font-family: var(--agtc-semantic-marketing-typography-family);            /* Special Gothic */

/* Page title — maximum size, shrinks with the viewport */
font-size: clamp(2.625rem, 6.5vw, var(--agtc-semantic-marketing-typography-hero-size)); /* up to 104px */
font-weight: var(--agtc-semantic-marketing-typography-hero-weight);       /* regular */
line-height: var(--agtc-semantic-marketing-typography-hero-line-height);  /* display */
letter-spacing: var(--agtc-semantic-typography-letter-spacing-tighter);

/* Section title */
font-size: var(--agtc-semantic-marketing-typography-display-size);        /* 60px */
font-weight: var(--agtc-semantic-marketing-typography-display-weight);    /* regular */
line-height: var(--agtc-semantic-marketing-typography-display-line-height); /* display */

/* Eyebrow label */
font-size: var(--agtc-semantic-marketing-typography-eyebrow-size);            /* 12px */
font-weight: var(--agtc-semantic-marketing-typography-eyebrow-weight);        /* bold */
letter-spacing: var(--agtc-semantic-marketing-typography-eyebrow-letter-spacing); /* 0.12em — ADR-067 */

/* Section spacing */
gap: var(--agtc-semantic-marketing-space-section-breathing);   /* 96px */
padding-top: var(--agtc-semantic-marketing-space-hero-gap);    /* 120px */
```

---

## Current page mapping

| Page | Mode | Justification |
|------|------|---------------|
| `/` (home) | Marketing | Presents the vision — onboards |
| `/get-started.html` | Marketing | Persuades and onboards the visitor |
| `/agents/` | Marketing | Explains the agentic system |
| `/foundations/*` | Product | Documents the foundations |
| `/components/*` | Product | Documents the components |
| `/decisions/*` | Product | Archives the decisions |

---

## Anti-patterns

> Originally distilled from `Redesign/AI anti-patters.md` (exploration folder deleted on
> 2026-06-20) — content fully carried over below; this section is now the sole source.

These mistakes apply specifically to Marketing Mode:

### Spacing

```
❌ Section spacing outside the scale (96, 120px for marketing sections)
❌ Hardcoded values — always via semantic.marketing.space.*
✅ Section breathing = 96px via var(--agtc-semantic-marketing-space-section-breathing)
✅ Hero gap = 120px via var(--agtc-semantic-marketing-space-hero-gap)
```

### Typography

```
❌ More than 3 sizes per section (headline, body, caption — max)
❌ More than 2 weights in the text of the page (components keep their own)
❌ Page title > 104px (beyond marketing.typography.hero)
❌ Section title > 60px (beyond marketing.typography.display)
❌ Italic in body text
❌ All-caps except for 11-12px labels
✅ Page title up to 104px regular → section title up to 60px → body 16px regular: clear hierarchy
```

### Visuals

```
❌ Gradient on more than one element on the page
❌ Gradient on buttons
❌ Decorative shadows (glassmorphism, backdrop-filter, colored shadows > 4px)
❌ 3D orbs, spheres, floating blobs in the hero
❌ Particles, mesh gradients, "cosmic" images
✅ Hero image = real UI, real artifact, or a drawing made in code that shows a relation (ADR-118)
```

### Motion

```
❌ Scroll-triggered animations (scroll-triggered entrances)
❌ Parallax, stagger reveals, blur-to-focus
❌ Scale-on-hover, rotate-on-hover, elastic easing
✅ Hover: 150ms ease-out, opacity 0.7 or translateY(-1px) only
```

### Copywriting

```
❌ Buzzwords: "leverage", "unlock", "empower", "supercharge", "revolutionize", "seamless"
❌ Tease headlines: "Ready to transform your tokens?"
✅ Statement headlines: "Design tokens that work." — assertion, not promise
✅ Feature cards: title = concrete thing name, description = concrete benefit with at least one noun
```

---

## Do / Don't

### DO — Controlled asymmetry (home page)

```
[H1 up to 104px]      "Design tokens agents understand."
[body 16px]           "Agentica encodes interface decisions for humans and AI alike."
[CTA]                 → 96px of breathing room before the next section
```

### DON'T — Generic SaaS card on the hero page

```
[H2 24px]  "Why Agentica?"
[4 cards with abstract icons]
  ⚡ Fast    — "Fast."
  🔒 Secure  — "Secure."
  🎨 Design  — "Beautiful."
  🤖 AI-ready — "AI-ready."
```

→ Abstract icons with no content, adjective titles, descriptions with no noun.

---

## Pre-publication checklist

- [ ] The mode is declared (`data-context="marketing"` or absent)
- [ ] Typography: max 3 sizes per section, max 2 weights in the text of the page
- [ ] Spacing: values from `semantic.marketing.space.*` or `semantic.space.*`
- [ ] No gradient on more than one element
- [ ] Hero image: real content, a drawing that shows a relation, or text only
- [ ] Seen in light and in dark, on a phone and on a desktop
- [ ] Headlines: assertions, no buzzwords
