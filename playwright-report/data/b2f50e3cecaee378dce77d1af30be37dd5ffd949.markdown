# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/components/all-components.spec.js >> toggle — visual regressions >> page toggle — dark
- Location: tests/visual/components/all-components.spec.js:14:7

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  9252 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: toggle-dark.png

Call log:
  - Expect "toHaveScreenshot(toggle-dark.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 9252 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 9252 pixels (ratio 0.01 of all image pixels) are different.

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
    - button "Dark theme" [pressed] [ref=e31] [cursor=pointer]:
      - generic [ref=e32]: Dark theme
      - img [ref=e34]
    - status [ref=e40]
  - generic [ref=e41]:
    - navigation "Components" [ref=e42]:
      - generic [ref=e43]: Components
      - list [ref=e44]:
        - listitem [ref=e45]:
          - link "Button" [ref=e46] [cursor=pointer]:
            - /url: ../components/button.html
        - listitem [ref=e47]:
          - link "Icon" [ref=e48] [cursor=pointer]:
            - /url: ../components/icon.html
        - listitem [ref=e49]:
          - link "Input" [ref=e50] [cursor=pointer]:
            - /url: ../components/input.html
        - listitem [ref=e51]:
          - link "Textarea" [ref=e52] [cursor=pointer]:
            - /url: ../components/textarea.html
        - listitem [ref=e53]:
          - link "Badge" [ref=e54] [cursor=pointer]:
            - /url: ../components/badge.html
        - listitem [ref=e55]:
          - link "Image" [ref=e56] [cursor=pointer]:
            - /url: ../components/image.html
        - listitem [ref=e57]:
          - link "Card" [ref=e58] [cursor=pointer]:
            - /url: ../components/card.html
        - listitem [ref=e59]:
          - link "Checkbox" [ref=e60] [cursor=pointer]:
            - /url: ../components/checkbox.html
        - listitem [ref=e61]:
          - link "Radio" [ref=e62] [cursor=pointer]:
            - /url: ../components/radio.html
        - listitem [ref=e63]:
          - link "Toggle" [ref=e64] [cursor=pointer]:
            - /url: ../components/toggle.html
        - listitem [ref=e65]:
          - link "Table" [ref=e66] [cursor=pointer]:
            - /url: ../components/table.html
        - listitem [ref=e67]:
          - link "Code block" [ref=e68] [cursor=pointer]:
            - /url: ../components/code-block.html
        - listitem [ref=e69]:
          - link "Banner" [ref=e70] [cursor=pointer]:
            - /url: ../components/banner.html
        - listitem [ref=e71]:
          - link "Link" [ref=e72] [cursor=pointer]:
            - /url: ../components/link.html
        - listitem [ref=e73]:
          - link "Segmented control" [ref=e74] [cursor=pointer]:
            - /url: ../components/segmented.html
        - listitem [ref=e75]:
          - link "Tabs" [ref=e76] [cursor=pointer]:
            - /url: ../components/tabs.html
        - listitem [ref=e77]:
          - link "Feature card" [ref=e78] [cursor=pointer]:
            - /url: ../components/feature-card.html
        - listitem [ref=e79]:
          - link "Top navigation" [ref=e80] [cursor=pointer]:
            - /url: ../components/top-nav.html
    - main [ref=e81]:
      - generic [ref=e82]:
        - generic [ref=e83]:
          - heading "Toggle" [level=1] [ref=e84]
          - paragraph [ref=e85]: A setting that is on or off. It applies right away, with no Save button.
        - generic [ref=e87]:
          - generic [ref=e89] [cursor=pointer]:
            - switch "Notifications" [checked]
            - generic [ref=e93]: Notifications
          - generic [ref=e95] [cursor=pointer]:
            - switch "Auto-save"
            - generic [ref=e99]: Auto-save
      - generic [ref=e100]:
        - heading "From rule to code" [level=2] [ref=e101]
        - table [ref=e103]:
          - rowgroup [ref=e109]:
            - row "Rule Result Token Code" [ref=e110]:
              - columnheader "Rule" [ref=e111]
              - columnheader "Result" [ref=e112]
              - columnheader "Token" [ref=e113]
              - columnheader "Code" [ref=e114]
          - rowgroup [ref=e115]:
            - 'row "Act right away No extra step. If something must be submitted, use a checkbox. Decision 039 Sound No token: the rule is about behavior. toggle.addEventListener(''agtc-change'', …)" [ref=e116]':
              - rowheader "Act right away No extra step. If something must be submitted, use a checkbox. Decision 039" [ref=e117]:
                - heading "Act right away" [level=3] [ref=e118]
                - paragraph [ref=e119]: No extra step. If something must be submitted, use a checkbox.
                - link "Decision 039" [ref=e120] [cursor=pointer]:
                  - /url: ../decisions/adr-039.html
              - cell "Sound" [ref=e121]:
                - generic [ref=e124] [cursor=pointer]:
                  - switch "Sound" [checked]
                  - generic [ref=e128]: Sound
              - 'cell "No token: the rule is about behavior." [ref=e129]':
                - paragraph [ref=e131]: "No token: the rule is about behavior."
              - cell "toggle.addEventListener('agtc-change', …)" [ref=e132]:
                - code [ref=e134]:
                  - text: toggle.
                  - text: addEventListener('agtc-
                  - text: change', …)
            - row "Show the state by position Color repeats it, and never says it alone. Decision 039 Off On component.toggle.default.track-on <agtc-toggle checked>" [ref=e135]:
              - rowheader "Show the state by position Color repeats it, and never says it alone. Decision 039" [ref=e136]:
                - heading "Show the state by position" [level=3] [ref=e137]
                - paragraph [ref=e138]: Color repeats it, and never says it alone.
                - link "Decision 039" [ref=e139] [cursor=pointer]:
                  - /url: ../decisions/adr-039.html
              - cell "Off On" [ref=e140]:
                - generic [ref=e142]:
                  - generic [ref=e144] [cursor=pointer]:
                    - switch "Off"
                    - generic [ref=e148]: "Off"
                  - generic [ref=e150] [cursor=pointer]:
                    - switch "On" [checked]
                    - generic [ref=e154]: "On"
              - cell "component.toggle.default.track-on" [ref=e155]:
                - code [ref=e157]:
                  - text: component.
                  - text: toggle.
                  - text: default.
                  - text: track-
                  - text: "on"
              - cell "<agtc-toggle checked>" [ref=e158]:
                - code [ref=e160]:
                  - text: <agtc-
                  - text: toggle checked>
            - 'row "Stay a real control In a form, it submits its value like a native box. Decision 111 sound=on No token: the rule is about behavior. <agtc-toggle name=\"sound\">" [ref=e161]':
              - rowheader "Stay a real control In a form, it submits its value like a native box. Decision 111" [ref=e162]:
                - heading "Stay a real control" [level=3] [ref=e163]
                - paragraph [ref=e164]: In a form, it submits its value like a native box.
                - link "Decision 111" [ref=e165] [cursor=pointer]:
                  - /url: ../decisions/adr-111.html
              - cell "sound=on" [ref=e166]:
                - paragraph [ref=e168]:
                  - code [ref=e169]: sound=on
              - 'cell "No token: the rule is about behavior." [ref=e170]':
                - paragraph [ref=e172]: "No token: the rule is about behavior."
              - cell "<agtc-toggle name=\"sound\">" [ref=e173]:
                - code [ref=e175]:
                  - text: <agtc-
                  - text: toggle name="sound">
      - generic [ref=e176]:
        - heading "Do and don’t" [level=2] [ref=e177]
        - generic [ref=e178]:
          - generic [ref=e179]:
            - heading "Do" [level=3] [ref=e180]:
              - img [ref=e181]
              - generic [ref=e184]: Do
            - generic [ref=e187] [cursor=pointer]:
              - switch "Offline mode"
              - generic [ref=e191]: Offline mode
            - paragraph [ref=e192]: The label names the setting. It does not change with the state.
          - generic [ref=e193]:
            - heading "Don’t" [level=3] [ref=e194]:
              - img [ref=e195]
              - generic [ref=e199]: Don’t
            - generic [ref=e202] [cursor=pointer]:
              - switch "I accept the terms"
              - generic [ref=e206]: I accept the terms
            - paragraph [ref=e207]: "Agreement is given on submit: use a checkbox."
      - generic [ref=e208]:
        - heading "Choose the right control" [level=2] [ref=e209]
        - generic [ref=e210]:
          - generic [ref=e211]:
            - term [ref=e212]:
              - generic [ref=e215] [cursor=pointer]:
                - switch "Sound" [checked]
                - generic [ref=e219]: Sound
              - code [ref=e220]: agtc-toggle
            - definition [ref=e221]: The effect is immediate.
          - generic [ref=e222]:
            - term [ref=e223]:
              - generic [ref=e226] [cursor=pointer]:
                - checkbox "Sound" [checked]
                - generic [ref=e227]:
                  - generic:
                    - img
                  - generic:
                    - img
                - generic [ref=e229]: Sound
              - code [ref=e230]: agtc-checkbox
            - definition [ref=e231]: The effect comes when the form is submitted.
          - generic [ref=e232]:
            - term [ref=e233]:
              - generic [ref=e235]:
                - group "Sound" [ref=e236]:
                  - button "Low" [ref=e237] [cursor=pointer]
                  - button "High" [ref=e238] [cursor=pointer]
                - status [ref=e239]
              - code [ref=e240]: agtc-segmented
            - definition [ref=e241]: The setting has more than two values, or two values to name.
      - generic [ref=e242]:
        - heading "What AI agents read" [level=2] [ref=e243]
        - paragraph [ref=e244]: An agent that writes code reads this contract before placing the component.
        - generic [ref=e245]:
          - code [ref=e246]: "\"toggle\": { \"intent\": \"Binary setting with immediate effect (on/off) — prefer over the checkbox when the change applies instantly\", \"owner\": \"design-system-team\" }"
          - generic [ref=e247]: json
          - button "Copy code (json)" [ref=e248] [cursor=pointer]: Copy
      - generic [ref=e249]:
        - heading "Where these rules come from" [level=2] [ref=e250]
        - paragraph [ref=e251]: Two decisions shaped this component. Choose one to see what it touches in the rest of the system.
        - generic [ref=e255]:
          - list [ref=e256]:
            - listitem [ref=e257]:
              - button "039 The toggle June 1, 2026" [pressed] [ref=e258] [cursor=pointer]:
                - generic [ref=e259]: "039"
                - strong [ref=e260]: The toggle
                - generic [ref=e261]: June 1, 2026
            - listitem [ref=e262]:
              - button "111 Controls speak natively to forms December 22, 2026" [ref=e263] [cursor=pointer]:
                - generic [ref=e264]: "111"
                - strong [ref=e265]: Controls speak natively to forms
                - generic [ref=e266]: December 22, 2026
          - paragraph [ref=e267]:
            - link "Decision 039, The toggle" [ref=e268] [cursor=pointer]:
              - /url: ../decisions/adr-039.html
      - generic [ref=e269]:
        - heading "Reference" [level=2] [ref=e270]
        - generic [ref=e271]:
          - group [ref=e272]:
            - generic "Attributes of agtc-toggle" [ref=e273] [cursor=pointer]:
              - heading "Attributes of agtc-toggle" [level=3] [ref=e274]:
                - generic [ref=e275]:
                  - text: Attributes of
                  - code [ref=e276]: agtc-toggle
          - group [ref=e277]:
            - generic "Events of agtc-toggle" [ref=e278] [cursor=pointer]:
              - heading "Events of agtc-toggle" [level=3] [ref=e279]:
                - generic [ref=e280]:
                  - text: Events of
                  - code [ref=e281]: agtc-toggle
          - group [ref=e282]:
            - generic "Slots of agtc-toggle" [ref=e283] [cursor=pointer]:
              - heading "Slots of agtc-toggle" [level=3] [ref=e284]:
                - generic [ref=e285]:
                  - text: Slots of
                  - code [ref=e286]: agtc-toggle
          - group [ref=e287]:
            - generic "Keyboard" [ref=e288] [cursor=pointer]:
              - heading "Keyboard" [level=3] [ref=e289]
          - group [ref=e290]:
            - generic "Tokens" [ref=e291] [cursor=pointer]:
              - heading "Tokens" [level=3] [ref=e292]
          - group [ref=e293]:
            - generic "The practices we studied" [ref=e294] [cursor=pointer]:
              - heading "The practices we studied" [level=3] [ref=e295]
      - generic [ref=e296]:
        - paragraph [ref=e297]:
          - generic [ref=e298]: "Next:"
          - link "Table" [ref=e299] [cursor=pointer]:
            - /url: ../components/table.html
        - paragraph [ref=e300]:
          - link "The full guide, on GitHub" [ref=e301] [cursor=pointer]:
            - /url: https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/toggle.md
  - contentinfo [ref=e302]:
    - navigation "Footer" [ref=e303]:
      - generic [ref=e304]: Footer
      - generic [ref=e305]:
        - heading "Understand" [level=2] [ref=e306]
        - list [ref=e307]:
          - listitem [ref=e308]:
            - link "Why" [ref=e309] [cursor=pointer]:
              - /url: ../pourquoi.html
          - listitem [ref=e310]:
            - link "Architecture" [ref=e311] [cursor=pointer]:
              - /url: ../architecture.html
          - listitem [ref=e312]:
            - link "Quality" [ref=e313] [cursor=pointer]:
              - /url: ../qualite.html
          - listitem [ref=e314]:
            - link "AI" [ref=e315] [cursor=pointer]:
              - /url: ../ia.html
      - generic [ref=e316]:
        - heading "Build" [level=2] [ref=e317]
        - list [ref=e318]:
          - listitem [ref=e319]:
            - link "Get started" [ref=e320] [cursor=pointer]:
              - /url: ../get-started.html
          - listitem [ref=e321]:
            - link "Foundations" [ref=e322] [cursor=pointer]:
              - /url: ../foundations/index.html
          - listitem [ref=e323]:
            - link "Tokens" [ref=e324] [cursor=pointer]:
              - /url: ../tokens/index.html
          - listitem [ref=e325]:
            - link "Components" [ref=e326] [cursor=pointer]:
              - /url: ../components/index.html
          - listitem [ref=e327]:
            - link "Figma library" [ref=e328] [cursor=pointer]:
              - /url: ../resources.html
      - generic [ref=e329]:
        - heading "Look up" [level=2] [ref=e330]
        - list [ref=e331]:
          - listitem [ref=e332]:
            - link "Documentation" [ref=e333] [cursor=pointer]:
              - /url: ../documentation.html
          - listitem [ref=e334]:
            - link "Decisions" [ref=e335] [cursor=pointer]:
              - /url: ../decisions/index.html
          - listitem [ref=e336]:
            - link "AI agents" [ref=e337] [cursor=pointer]:
              - /url: ../agents/index.html
          - listitem [ref=e338]:
            - link "Pipelines" [ref=e339] [cursor=pointer]:
              - /url: ../pipelines/index.html
          - listitem [ref=e340]:
            - link "Storybook" [ref=e341] [cursor=pointer]:
              - /url: https://agentica.design/storybook/
          - listitem [ref=e342]:
            - link "GitHub" [ref=e343] [cursor=pointer]:
              - /url: https://github.com/gnegreiros-ux/agentica-design-system
      - generic [ref=e344]:
        - heading "Follow" [level=2] [ref=e345]
        - list [ref=e346]:
          - listitem [ref=e347]:
            - link "Audit" [ref=e348] [cursor=pointer]:
              - /url: ../audit.html
          - listitem [ref=e349]:
            - link "Changelog" [ref=e350] [cursor=pointer]:
              - /url: ../changelog.html
          - listitem [ref=e351]:
            - link "Continuity" [ref=e352] [cursor=pointer]:
              - /url: ../continuite.html
          - listitem [ref=e353]:
            - link "AI brief" [ref=e354] [cursor=pointer]:
              - /url: ../ai-brief.html
          - listitem [ref=e355]:
            - link "Privacy" [ref=e356] [cursor=pointer]:
              - /url: ../privacy.html
    - generic [ref=e357]:
      - generic [ref=e358]: © 2026 Guilherme Negreiros
      - link "Contact" [ref=e359] [cursor=pointer]:
        - /url: mailto:guilherme@gnegreiros.com
      - link "LinkedIn" [ref=e360] [cursor=pointer]:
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