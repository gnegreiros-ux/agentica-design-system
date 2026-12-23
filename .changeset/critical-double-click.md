---
"@agentica-ds/components": patch
---

`agtc-button`: a double-click on a `critical` button no longer confirms the action. A double-click, a burst of taps or a
held Enter key now counts as one activation: it asks for confirmation, and only a second activation after a 500 ms pause
confirms. Automated tests that click twice in a row must wait between the two clicks.
