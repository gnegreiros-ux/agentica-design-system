---
"@agentica-ds/tokens": minor
---

28 new tokens. No existing token changes.

- Marketing typography (ADR-117): `semantic.marketing.typography.family` (Special Gothic) and
  `semantic.marketing.typography.hero` (page title, 104px at most), with the two primitives behind them.
  Load Special Gothic yourself: the package does not include the font. The README shows how, for both contexts.
- Illustration colors (ADR-118): five materials under `semantic.color.illustration.volume-*`, each with
  `top`, `left`, `right` and `edge`, plus `icon` and `icon-on-brand`. All 22 have a dark value.
