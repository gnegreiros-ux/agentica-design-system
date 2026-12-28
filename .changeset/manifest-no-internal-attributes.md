---
"@agentica-ds/components": patch
---

Remove internal state from the `attributes` list of `custom-elements.json`. Fields such as `_hasHeader` or `_showPassword` were already hidden from the members but still listed as attributes, so editors and tools saw attributes that do not exist.
