# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/components/all-components.spec.js >> toggle — visual regressions >> page toggle — light
- Location: tests/visual/components/all-components.spec.js:14:7

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  2 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: toggle-light.png

Call log:
  - Expect "toHaveScreenshot(toggle-light.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 2 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 2 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=e3]:
    - link "Agentica, home" [ref=e4] [cursor=pointer]:
      - /url: ../index.html
      - generic [ref=e5]: Agentica, home
    - navigation "Main menu" [ref=e6]:
      - generic [ref=e7]: Main menu
      - link "Why" [ref=e8] [cursor=pointer]:
        - /url: ../pourquoi.html
        - generic [ref=e9]: Why
      - link "Foundations" [ref=e10] [cursor=pointer]:
        - /url: ../foundations/index.html
        - generic [ref=e11]: Foundations
      - link "Tokens" [ref=e12] [cursor=pointer]:
        - /url: ../tokens/index.html
      - link "Components" [ref=e13] [cursor=pointer]:
        - /url: ../components/index.html
        - generic [ref=e14]: Components
      - link "Decisions" [ref=e15] [cursor=pointer]:
        - /url: ../decisions/index.html
        - generic [ref=e16]: Decisions
      - link "Get started" [ref=e17] [cursor=pointer]:
        - /url: ../get-started.html
        - generic [ref=e18]: Get started
      - generic [ref=e19]:
        - link "Storybook" [ref=e20] [cursor=pointer]:
          - /url: https://agentica.design/storybook/
          - img [ref=e21]
          - generic [ref=e23]: Storybook
        - link "GitHub" [ref=e24] [cursor=pointer]:
          - /url: https://github.com/gnegreiros-ux/agentica-design-system
          - img [ref=e25]
          - generic [ref=e28]: GitHub
        - button "Lire en français" [ref=e30] [cursor=pointer]: Français
    - button "Dark theme" [ref=e31] [cursor=pointer]:
      - generic [ref=e32]: Dark theme
      - img [ref=e34]
    - status [ref=e36]
  - generic [ref=e37]:
    - navigation "Components" [ref=e38]:
      - generic [ref=e39]: Components
      - list [ref=e40]:
        - listitem [ref=e41]:
          - link "Button" [ref=e42] [cursor=pointer]:
            - /url: ../components/button.html
        - listitem [ref=e43]:
          - link "Icon" [ref=e44] [cursor=pointer]:
            - /url: ../components/icon.html
        - listitem [ref=e45]:
          - link "Input" [ref=e46] [cursor=pointer]:
            - /url: ../components/input.html
        - listitem [ref=e47]:
          - link "Textarea" [ref=e48] [cursor=pointer]:
            - /url: ../components/textarea.html
        - listitem [ref=e49]:
          - link "Badge" [ref=e50] [cursor=pointer]:
            - /url: ../components/badge.html
        - listitem [ref=e51]:
          - link "Image" [ref=e52] [cursor=pointer]:
            - /url: ../components/image.html
        - listitem [ref=e53]:
          - link "Card" [ref=e54] [cursor=pointer]:
            - /url: ../components/card.html
        - listitem [ref=e55]:
          - link "Checkbox" [ref=e56] [cursor=pointer]:
            - /url: ../components/checkbox.html
        - listitem [ref=e57]:
          - link "Radio" [ref=e58] [cursor=pointer]:
            - /url: ../components/radio.html
        - listitem [ref=e59]:
          - link "Toggle" [ref=e60] [cursor=pointer]:
            - /url: ../components/toggle.html
        - listitem [ref=e61]:
          - link "Table" [ref=e62] [cursor=pointer]:
            - /url: ../components/table.html
        - listitem [ref=e63]:
          - link "Code block" [ref=e64] [cursor=pointer]:
            - /url: ../components/code-block.html
        - listitem [ref=e65]:
          - link "Banner" [ref=e66] [cursor=pointer]:
            - /url: ../components/banner.html
        - listitem [ref=e67]:
          - link "Link" [ref=e68] [cursor=pointer]:
            - /url: ../components/link.html
        - listitem [ref=e69]:
          - link "Segmented control" [ref=e70] [cursor=pointer]:
            - /url: ../components/segmented.html
        - listitem [ref=e71]:
          - link "Tabs" [ref=e72] [cursor=pointer]:
            - /url: ../components/tabs.html
        - listitem [ref=e73]:
          - link "Feature card" [ref=e74] [cursor=pointer]:
            - /url: ../components/feature-card.html
        - listitem [ref=e75]:
          - link "Top navigation" [ref=e76] [cursor=pointer]:
            - /url: ../components/top-nav.html
    - main [ref=e77]:
      - generic [ref=e78]:
        - generic [ref=e79]:
          - heading "Toggle" [level=1] [ref=e80]
          - paragraph [ref=e81]: A setting that is on or off. It applies right away, with no Save button.
        - generic [ref=e83]:
          - generic [ref=e85] [cursor=pointer]:
            - switch "Notifications" [checked]
            - generic [ref=e89]: Notifications
          - generic [ref=e91] [cursor=pointer]:
            - switch "Auto-save"
            - generic [ref=e95]: Auto-save
      - generic [ref=e96]:
        - heading "From rule to code" [level=2] [ref=e97]
        - table [ref=e99]:
          - rowgroup [ref=e105]:
            - row "Rule Result Token Code" [ref=e106]:
              - columnheader "Rule" [ref=e107]
              - columnheader "Result" [ref=e108]
              - columnheader "Token" [ref=e109]
              - columnheader "Code" [ref=e110]
          - rowgroup [ref=e111]:
            - 'row "Act right away No extra step. If something must be submitted, use a checkbox. Decision 039 Sound No token: the rule is about behavior. toggle.addEventListener(''agtc-change'', …)" [ref=e112]':
              - rowheader "Act right away No extra step. If something must be submitted, use a checkbox. Decision 039" [ref=e113]:
                - heading "Act right away" [level=3] [ref=e114]
                - paragraph [ref=e115]: No extra step. If something must be submitted, use a checkbox.
                - link "Decision 039" [ref=e116] [cursor=pointer]:
                  - /url: ../decisions/adr-039.html
              - cell "Sound" [ref=e117]:
                - generic [ref=e120] [cursor=pointer]:
                  - switch "Sound" [checked]
                  - generic [ref=e124]: Sound
              - 'cell "No token: the rule is about behavior." [ref=e125]':
                - paragraph [ref=e127]: "No token: the rule is about behavior."
              - cell "toggle.addEventListener('agtc-change', …)" [ref=e128]:
                - code [ref=e130]:
                  - text: toggle.
                  - text: addEventListener('agtc-
                  - text: change', …)
            - row "Show the state by position Color repeats it, and never says it alone. Decision 039 Off On component.toggle.default.track-on <agtc-toggle checked>" [ref=e131]:
              - rowheader "Show the state by position Color repeats it, and never says it alone. Decision 039" [ref=e132]:
                - heading "Show the state by position" [level=3] [ref=e133]
                - paragraph [ref=e134]: Color repeats it, and never says it alone.
                - link "Decision 039" [ref=e135] [cursor=pointer]:
                  - /url: ../decisions/adr-039.html
              - cell "Off On" [ref=e136]:
                - generic [ref=e138]:
                  - generic [ref=e140] [cursor=pointer]:
                    - switch "Off"
                    - generic [ref=e144]: "Off"
                  - generic [ref=e146] [cursor=pointer]:
                    - switch "On" [checked]
                    - generic [ref=e150]: "On"
              - cell "component.toggle.default.track-on" [ref=e151]:
                - code [ref=e153]:
                  - text: component.
                  - text: toggle.
                  - text: default.
                  - text: track-
                  - text: "on"
              - cell "<agtc-toggle checked>" [ref=e154]:
                - code [ref=e156]:
                  - text: <agtc-
                  - text: toggle checked>
            - 'row "Stay a real control In a form, it submits its value like a native box. Decision 111 sound=on No token: the rule is about behavior. <agtc-toggle name=\"sound\">" [ref=e157]':
              - rowheader "Stay a real control In a form, it submits its value like a native box. Decision 111" [ref=e158]:
                - heading "Stay a real control" [level=3] [ref=e159]
                - paragraph [ref=e160]: In a form, it submits its value like a native box.
                - link "Decision 111" [ref=e161] [cursor=pointer]:
                  - /url: ../decisions/adr-111.html
              - cell "sound=on" [ref=e162]:
                - paragraph [ref=e164]:
                  - code [ref=e165]: sound=on
              - 'cell "No token: the rule is about behavior." [ref=e166]':
                - paragraph [ref=e168]: "No token: the rule is about behavior."
              - cell "<agtc-toggle name=\"sound\">" [ref=e169]:
                - code [ref=e171]:
                  - text: <agtc-
                  - text: toggle name="sound">
      - generic [ref=e172]:
        - heading "Do and don’t" [level=2] [ref=e173]
        - generic [ref=e174]:
          - generic [ref=e175]:
            - heading "Do" [level=3] [ref=e176]:
              - img [ref=e177]
              - generic [ref=e180]: Do
            - generic [ref=e183] [cursor=pointer]:
              - switch "Offline mode"
              - generic [ref=e187]: Offline mode
            - paragraph [ref=e188]: The label names the setting. It does not change with the state.
          - generic [ref=e189]:
            - heading "Don’t" [level=3] [ref=e190]:
              - img [ref=e191]
              - generic [ref=e195]: Don’t
            - generic [ref=e198] [cursor=pointer]:
              - switch "I accept the terms"
              - generic [ref=e202]: I accept the terms
            - paragraph [ref=e203]: "Agreement is given on submit: use a checkbox."
      - generic [ref=e204]:
        - heading "Choose the right control" [level=2] [ref=e205]
        - generic [ref=e206]:
          - generic [ref=e207]:
            - term [ref=e208]:
              - generic [ref=e211] [cursor=pointer]:
                - switch "Sound" [checked]
                - generic [ref=e215]: Sound
              - code [ref=e216]: agtc-toggle
            - definition [ref=e217]: The effect is immediate.
          - generic [ref=e218]:
            - term [ref=e219]:
              - generic [ref=e222] [cursor=pointer]:
                - checkbox "Sound" [checked]
                - generic [ref=e223]:
                  - generic:
                    - img
                  - generic:
                    - img
                - generic [ref=e225]: Sound
              - code [ref=e226]: agtc-checkbox
            - definition [ref=e227]: The effect comes when the form is submitted.
          - generic [ref=e228]:
            - term [ref=e229]:
              - generic [ref=e231]:
                - group "Sound" [ref=e232]:
                  - button "Low" [ref=e233] [cursor=pointer]
                  - button "High" [ref=e234] [cursor=pointer]
                - status [ref=e235]
              - code [ref=e236]: agtc-segmented
            - definition [ref=e237]: The setting has more than two values, or two values to name.
      - generic [ref=e238]:
        - heading "What AI agents read" [level=2] [ref=e239]
        - paragraph [ref=e240]: An agent that writes code reads this contract before placing the component.
        - generic [ref=e241]:
          - code [ref=e242]: "\"toggle\": { \"intent\": \"Binary setting with immediate effect (on/off) — prefer over the checkbox when the change applies instantly\", \"owner\": \"design-system-team\" }"
          - generic [ref=e243]: json
          - button "Copy code (json)" [ref=e244] [cursor=pointer]: Copy
      - generic [ref=e245]:
        - heading "Where these rules come from" [level=2] [ref=e246]
        - paragraph [ref=e247]: Two decisions shaped this component. Choose one to see what it touches in the rest of the system.
        - generic [ref=e251]:
          - list [ref=e252]:
            - listitem [ref=e253]:
              - button "039 The toggle June 1, 2026" [pressed] [ref=e254] [cursor=pointer]:
                - generic [ref=e255]: "039"
                - strong [ref=e256]: The toggle
                - generic [ref=e257]: June 1, 2026
            - listitem [ref=e258]:
              - button "111 Controls speak natively to forms December 22, 2026" [ref=e259] [cursor=pointer]:
                - generic [ref=e260]: "111"
                - strong [ref=e261]: Controls speak natively to forms
                - generic [ref=e262]: December 22, 2026
          - paragraph [ref=e263]:
            - link "Decision 039, The toggle" [ref=e264] [cursor=pointer]:
              - /url: ../decisions/adr-039.html
      - generic [ref=e265]:
        - heading "Reference" [level=2] [ref=e266]
        - generic [ref=e267]:
          - group [ref=e268]:
            - generic "Attributes of agtc-toggle" [ref=e269] [cursor=pointer]:
              - heading "Attributes of agtc-toggle" [level=3] [ref=e270]:
                - generic [ref=e271]:
                  - text: Attributes of
                  - code [ref=e272]: agtc-toggle
          - group [ref=e273]:
            - generic "Events of agtc-toggle" [ref=e274] [cursor=pointer]:
              - heading "Events of agtc-toggle" [level=3] [ref=e275]:
                - generic [ref=e276]:
                  - text: Events of
                  - code [ref=e277]: agtc-toggle
          - group [ref=e278]:
            - generic "Slots of agtc-toggle" [ref=e279] [cursor=pointer]:
              - heading "Slots of agtc-toggle" [level=3] [ref=e280]:
                - generic [ref=e281]:
                  - text: Slots of
                  - code [ref=e282]: agtc-toggle
          - group [ref=e283]:
            - generic "Keyboard" [ref=e284] [cursor=pointer]:
              - heading "Keyboard" [level=3] [ref=e285]
          - group [ref=e286]:
            - generic "Tokens" [ref=e287] [cursor=pointer]:
              - heading "Tokens" [level=3] [ref=e288]
          - group [ref=e289]:
            - generic "The practices we studied" [ref=e290] [cursor=pointer]:
              - heading "The practices we studied" [level=3] [ref=e291]
      - generic [ref=e292]:
        - paragraph [ref=e293]:
          - generic [ref=e294]: "Next:"
          - link "Table" [ref=e295] [cursor=pointer]:
            - /url: ../components/table.html
        - paragraph [ref=e296]:
          - link "The full guide, on GitHub" [ref=e297] [cursor=pointer]:
            - /url: https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/toggle.md
  - contentinfo [ref=e298]:
    - navigation "Footer" [ref=e299]:
      - generic [ref=e300]: Footer
      - generic [ref=e301]:
        - heading "Understand" [level=2] [ref=e302]
        - list [ref=e303]:
          - listitem [ref=e304]:
            - link "Why" [ref=e305] [cursor=pointer]:
              - /url: ../pourquoi.html
          - listitem [ref=e306]:
            - link "Architecture" [ref=e307] [cursor=pointer]:
              - /url: ../architecture.html
          - listitem [ref=e308]:
            - link "Quality" [ref=e309] [cursor=pointer]:
              - /url: ../qualite.html
          - listitem [ref=e310]:
            - link "AI" [ref=e311] [cursor=pointer]:
              - /url: ../ia.html
      - generic [ref=e312]:
        - heading "Build" [level=2] [ref=e313]
        - list [ref=e314]:
          - listitem [ref=e315]:
            - link "Get started" [ref=e316] [cursor=pointer]:
              - /url: ../get-started.html
          - listitem [ref=e317]:
            - link "Foundations" [ref=e318] [cursor=pointer]:
              - /url: ../foundations/index.html
          - listitem [ref=e319]:
            - link "Tokens" [ref=e320] [cursor=pointer]:
              - /url: ../tokens/index.html
          - listitem [ref=e321]:
            - link "Components" [ref=e322] [cursor=pointer]:
              - /url: ../components/index.html
          - listitem [ref=e323]:
            - link "Figma library" [ref=e324] [cursor=pointer]:
              - /url: ../resources.html
      - generic [ref=e325]:
        - heading "Look up" [level=2] [ref=e326]
        - list [ref=e327]:
          - listitem [ref=e328]:
            - link "Documentation" [ref=e329] [cursor=pointer]:
              - /url: ../documentation.html
          - listitem [ref=e330]:
            - link "Decisions" [ref=e331] [cursor=pointer]:
              - /url: ../decisions/index.html
          - listitem [ref=e332]:
            - link "AI agents" [ref=e333] [cursor=pointer]:
              - /url: ../agents/index.html
          - listitem [ref=e334]:
            - link "Pipelines" [ref=e335] [cursor=pointer]:
              - /url: ../pipelines/index.html
          - listitem [ref=e336]:
            - link "Storybook" [ref=e337] [cursor=pointer]:
              - /url: https://agentica.design/storybook/
          - listitem [ref=e338]:
            - link "GitHub" [ref=e339] [cursor=pointer]:
              - /url: https://github.com/gnegreiros-ux/agentica-design-system
      - generic [ref=e340]:
        - heading "Follow" [level=2] [ref=e341]
        - list [ref=e342]:
          - listitem [ref=e343]:
            - link "Audit" [ref=e344] [cursor=pointer]:
              - /url: ../audit.html
          - listitem [ref=e345]:
            - link "Changelog" [ref=e346] [cursor=pointer]:
              - /url: ../changelog.html
          - listitem [ref=e347]:
            - link "Continuity" [ref=e348] [cursor=pointer]:
              - /url: ../continuite.html
          - listitem [ref=e349]:
            - link "AI brief" [ref=e350] [cursor=pointer]:
              - /url: ../ai-brief.html
          - listitem [ref=e351]:
            - link "Privacy" [ref=e352] [cursor=pointer]:
              - /url: ../privacy.html
    - generic [ref=e353]:
      - generic [ref=e354]: © 2026 Guilherme Negreiros
      - link "Contact" [ref=e355] [cursor=pointer]:
        - /url: mailto:guilherme@gnegreiros.com
      - link "LinkedIn" [ref=e356] [cursor=pointer]:
        - /url: https://www.linkedin.com/in/gnegreiros/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { drawEverything } from '../draw-everything.js';
  3  | 
  4  | // Visual regressions for every component page (except button.html, already covered)
  5  | const PAGES = [
  6  |   'badge', 'banner', 'card', 'checkbox', 'code-block',
  7  |   'icon', 'input', 'textarea', 'link', 'radio', 'segmented',
  8  |   'table', 'tabs', 'toggle',
  9  | ];
  10 | 
  11 | for (const name of PAGES) {
  12 |   test.describe(`${name} — visual regressions`, () => {
  13 |     for (const theme of ['light', 'dark']) {
  14 |       test(`page ${name} — ${theme}`, async ({ page }) => {
  15 |         // Set before the page loads: the drawings read their colors when they are built.
  16 |         await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
  17 |         await page.goto(`/components/${name}.html`);
  18 |         await page.waitForLoadState('networkidle');
  19 |         await drawEverything(page);
> 20 |         await expect(page).toHaveScreenshot(`${name}-${theme}.png`, { fullPage: true });
     |                            ^ Error: expect(page).toHaveScreenshot(expected) failed
  21 |       });
  22 |     }
  23 |   });
  24 | }
  25 | 
```