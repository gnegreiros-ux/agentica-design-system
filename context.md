# Agentica: AI brief

> Agentica is a design system built on written decisions. Site: https://agentica.design. Source: https://github.com/gnegreiros-ux/agentica-design-system

Paste this whole file as the first message to your AI assistant. Its answers will then follow the rules of the system.

## 1. Four principles

1. A human always has the final word. An agent proposes, a person approves.
2. If it is not a token, it is not a decision. A value written by hand is debt.
3. The documentation instructs machines as well as people.
4. Tools, data and decisions stay under the control of the organization.

## 2. Tokens: three levels

| Level | File | Example |
|---|---|---|
| Primitive: a raw value | tokens/primitives.json | `primitive.color.teal.11` = #008573 |
| Semantic: an intention | tokens/semantic.json | `semantic.color.action.primary` reads `primitive.color.teal.11` |
| Component: a contract | tokens/component.json | `component.button.primary.background` reads `semantic.color.action.primary` |

In CSS, a token is a variable: `--agtc-component-button-primary-background`, `--agtc-semantic-color-action-primary`.

- Never write a color, a spacing or a radius by hand.
- Never use a primitive token in a component. Use the semantic token that says the intention.
- Dark mode needs no extra code: the semantic tokens change value under `data-theme="dark"`.
- The files follow the W3C Design Tokens format: https://www.designtokens.org/

| Change | Who can make it | Who approves it |
|---|---|---|
| Value of a primitive token | Developer or agent | Principal Designer |
| New semantic token | Developer or agent, in a pull request | Design System Lead |
| Component token | Human only | Principal Designer |
| Token removed | Human only | Principal Designer, after an impact audit |

## 3. Components: 19 native web components

Install: `npm install @agentica-ds/tokens @agentica-ds/components lit`

| Component | What it is for | Guide |
|---|---|---|
| `<agtc-button>` | It triggers an action. Four variants say how much that action matters. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/button.md |
| `<agtc-icon>` | A drawing from the Lucide library, in three sizes. It carries a name, or stays silent. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/icon.md |
| `<agtc-input>` | A line of text to fill in. Its label is always visible. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/input.md |
| `<agtc-textarea>` | Several lines of text to fill in. A character limit is optional, and it never blocks typing. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/textarea.md |
| `<agtc-select>` | A choice from a list, when there are too many options for radio buttons. The open list follows Agentica’s colors. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/select.md |
| `<agtc-badge>` | A short label that says where something stands. It is not clickable. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/badge.md |
| `<agtc-image>` | An image that keeps its place before it arrives. The page does not jump while loading. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/image.md |
| `<agtc-card>` | A frame that brings together what belongs together. It is not clickable. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/card.md |
| `<agtc-checkbox>` | One box per option. Check none, one or several. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/checkbox.md |
| `<agtc-radio>` | Several options, a single answer. Radio buttons always come in a group. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/radio.md |
| `<agtc-toggle>` | A setting that is on or off. It applies right away, with no Save button. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/toggle.md |
| `<agtc-table>` | Data to read and compare. It comes as a component and as a class, on an HTML table. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/table.md |
| `<agtc-code-block>` | Code to read and copy. It keeps a dark background in both themes. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/code-block.md |
| `<agtc-banner>` | A message in the page: information, success, a warning or an error. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/banner.md |
| `<agtc-link>` | It leads somewhere else. The underline says so, even without color. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/link.md |
| `<agtc-segmented>` | A choice between two and five short options. The effect is immediate. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/segmented.md |
| `<agtc-tabs>` | Several contents in the same place. A tab shows its own and hides the others. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/tabs.md |
| `<agtc-feature-card>` | An idea in a few words, with a heading and an icon. It sits on a dark background. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/feature-card.md |
| `<agtc-top-nav>` | The main menu of a site. Each entry opens a page. | https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/top-nav.md |

Rules for `<agtc-button>`:

- Its variants are `primary`, `critical`, `secondary`, `ghost`. Never invent another one, such as `danger`: ask a person.
- One `primary` button at most per section or form.
- `critical` is for an action that cannot be undone. It always asks for confirmation.
- The label says the action. Never "OK" alone.

## 4. Accessibility: WCAG 2.2 AA, not negotiable

- Text contrast: 4.5 to 1 at least, 3 to 1 for large text. Icons, borders and focus outlines: 3 to 1.
- A visible focus on every interactive element, and every action available from the keyboard.
- Targets of 24 by 24 px at least.
- No information carried by color alone.
- Animations stop when the person asks for reduced motion.

## 5. Two contexts

- Product, by default: documentation and applications. Typeface: Atkinson Hyperlegible.
- Marketing, with `data-context="marketing"`: pages that present or convince. Typeface: Special Gothic.

On this site, the marketing pages are index.html, pourquoi.html, architecture.html, qualite.html, ia.html, get-started.html, documentation.html, resources.html, agents/index.html. Every other page is in the product context.

## 6. What an agent can do

| Allowed | Needs a person first |
|---|---|
| Read and apply the component contracts | Change tokens/component.json |
| Write code with semantic tokens and components | Remove or rename a token |
| Report drift and propose a fix | Merge into main |
| Open a pull request with a clear description | Deploy to production |

## 7. The 122 decisions

Each one is at https://agentica.design/decisions/adr-NNN.html, with its context, its rejected options and its consequences.

- 001: Three levels of tokens
- 002: Components are Lit web components
- 003: Style Dictionary compiles the tokens
- 004: A human always has the final word
- 005: We no longer say danger, we say critical
- 006: Chromatic for visual tests (superseded)
- 007: axe-core checks accessibility
- 008: Radix Colors as the base palette
- 009: Storybook documents the components
- 010: Playwright tests journeys and accessibility
- 011: Tokens Studio links Figma and code
- 012: A script detects drift
- 013: A portable contract, versioned with the code
- 014: One format for commit messages
- 015: A reminder before any critical change
- 016: An automatic build log (superseded)
- 017: Fixed contrast for disabled text
- 018: One notation for color references
- 019: Tokens are resolved at build time
- 020: Everything is measured in multiples of 4 px
- 021: Atkinson Hyperlegible as the main typeface
- 022: Lucide as the icon library
- 023: A type scale in minor thirds
- 024: Brand palette: teal, rose, burgundy
- 025: Spacing density follows the grid
- 026: Syncing the brand palettes with Figma
- 027: Impact analysis and human approval before each commit
- 028: Atkinson Hyperlegible Mono for code
- 029: A modular quality gate before each commit
- 030: One build for every platform
- 031: The button
- 032: A convention for stories
- 033: The input
- 034: The badge
- 035: The card
- 036: Study UX patterns before publishing
- 037: The checkbox
- 038: The radio button and its group
- 039: The toggle
- 040: The table
- 041: The code block
- 042: The banner
- 043: The link
- 044: The segmented control
- 045: The feedback color family is complete
- 046: Inverse surfaces, shadows and decorative tokens
- 047: No visited state in navigation
- 048: A readable teal for actions
- 049: The card shadow becomes a token
- 050: Contrast is measured on the real surface
- 051: An illustration style and its palette (superseded)
- 052: Conformance to the open W3C standard
- 053: The mobile menu becomes a drawer
- 054: Tables scroll on small screens
- 055: A visible focus everywhere, in both languages
- 056: The tabs
- 057: Two contexts: product and marketing
- 058: The site moves to a dark theme
- 059: No component skips a token level
- 060: The navigation bar
- 061: Bilingual, mobile navigation
- 062: The site uses its own components
- 063: The feature card
- 064: Light mode, separate from dark mode
- 065: Two modes, one source
- 066: Two distinct test scopes
- 067: Letter spacing becomes a token
- 068: A complete scale for letter spacing
- 069: Project tracking moves to GitHub Projects
- 070: English, the default language of the repository
- 071: English for all new content
- 072: Two published packages: tokens and components
- 073: A new name for the npm packages
- 074: npm publishing is automated
- 075: File names in English
- 076: The main branches are protected
- 077: Protection also applies to administrators
- 078: Restricted write access for Tokens Studio
- 079: A full Figma audit every week
- 080: The brand identity stays private
- 081: CC BY 4.0 license for the Figma file (superseded)
- 082: The brand has its own Figma file
- 083: The image
- 084: Illustrations use the image component
- 085: Sorting out the token debt
- 086: A registry of relationships between components
- 087: The navigation architecture is confirmed
- 088: The logo colors are formalized
- 089: Critical token debt reaches zero
- 090: A Figma audit before closing each session
- 091: Icon stroke and color per variant
- 092: A Safari incident, documented once and for all
- 093: A visible border for controls at rest
- 094: Minimum and maximum widths for fields
- 095: Apache 2.0 license for the code
- 096: Semantic page widths
- 097: A fixed address for each agent skill
- 098: An error blocks any primitive used directly
- 099: The version follows the published packages (deprecated)
- 100: The compliance badge shows a real audit verdict
- 101: Tests become mandatory on the main branch
- 102: A schema to annotate tokens
- 103: Shadows in dark mode
- 104: Storybook is hosted with the site
- 105: One word no longer means two things
- 106: The site rebuilds after each merge (proposed)
- 107: A rule for prototypes
- 108: A registry to compare design systems
- 109: Agentica owns its foundations
- 110: A versioning and support policy
- 111: Controls speak natively to forms
- 112: The success green becomes Radix Grass
- 113: The teal takes the exact Radix steps
- 114: Every color comes from Radix, unmodified
- 115: Built-in text can be replaced with attributes
- 116: Focusing a component reaches its control
- 117: Two typefaces: one for marketing, one for the product
- 118: Illustrations drawn in code
- 119: Every page in light and dark
- 120: Closed token scales
- 121: A multi-line field whose limit never blocks typing
- 122: A fully styled single-choice list on the select-only combobox model (proposed)

---

Generated from the source files of the system. To change it: https://github.com/gnegreiros-ux/agentica-design-system
