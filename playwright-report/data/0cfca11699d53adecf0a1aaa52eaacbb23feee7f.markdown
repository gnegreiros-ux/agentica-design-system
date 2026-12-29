# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/components/all-components.spec.js >> code-block — visual regressions >> page code-block — dark
- Location: tests/visual/components/all-components.spec.js:14:7

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  10184 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: code-block-dark.png

Call log:
  - Expect "toHaveScreenshot(code-block-dark.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 10184 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 10184 pixels (ratio 0.01 of all image pixels) are different.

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
          - heading "Code block" [level=1] [ref=e84]
          - paragraph [ref=e85]: Code to read and copy. It keeps a dark background in both themes.
        - generic [ref=e87]:
          - code [ref=e88]: <agtc-badge variant="success"> Approved </agtc-badge>
          - generic [ref=e89]: html
          - button "Copy code (html)" [ref=e90] [cursor=pointer]: Copy
      - generic [ref=e91]:
        - heading "From rule to code" [level=2] [ref=e92]
        - table [ref=e94]:
          - rowgroup [ref=e100]:
            - row "Rule Result Token Code" [ref=e101]:
              - columnheader "Rule" [ref=e102]
              - columnheader "Result" [ref=e103]
              - columnheader "Token" [ref=e104]
              - columnheader "Code" [ref=e105]
          - rowgroup [ref=e106]:
            - row "Copy in one move The button says “Copied”, and screen readers announce it. Decision 041 Copied! component.code-block.default.copy-background <agtc-code-block copy-label=\"…\">" [ref=e107]:
              - rowheader "Copy in one move The button says “Copied”, and screen readers announce it. Decision 041" [ref=e108]:
                - heading "Copy in one move" [level=3] [ref=e109]
                - paragraph [ref=e110]: The button says “Copied”, and screen readers announce it.
                - link "Decision 041" [ref=e111] [cursor=pointer]:
                  - /url: ../decisions/adr-041.html
              - cell "Copied!" [ref=e112]:
                - paragraph [ref=e114]: Copied!
              - cell "component.code-block.default.copy-background" [ref=e115]:
                - code [ref=e117]:
                  - text: component.
                  - text: code-
                  - text: block.
                  - text: default.
                  - text: copy-
                  - text: background
              - cell "<agtc-code-block copy-label=\"…\">" [ref=e118]:
                - code [ref=e120]:
                  - text: <agtc-
                  - text: code-
                  - text: block copy-
                  - text: label="…">
            - 'row "Never break a line A long line scrolls. The code stays correct. Decision 041 Horizontal scrolling No token: the rule is about behavior. overflow-x: auto" [ref=e121]':
              - rowheader "Never break a line A long line scrolls. The code stays correct. Decision 041" [ref=e122]:
                - heading "Never break a line" [level=3] [ref=e123]
                - paragraph [ref=e124]: A long line scrolls. The code stays correct.
                - link "Decision 041" [ref=e125] [cursor=pointer]:
                  - /url: ../decisions/adr-041.html
              - cell "Horizontal scrolling" [ref=e126]:
                - paragraph [ref=e128]: Horizontal scrolling
              - 'cell "No token: the rule is about behavior." [ref=e129]':
                - paragraph [ref=e131]: "No token: the rule is about behavior."
              - 'cell "overflow-x: auto" [ref=e132]':
                - code [ref=e134]:
                  - text: overflow-
                  - text: "x: auto"
            - 'row "Keep the same type family Atkinson Hyperlegible Mono tells the digit zero from the letter O. Decision 028 0 O 1 l I semantic.typography.mono.family font-family: var(--agtc-semantic-typography-mono-family)" [ref=e135]':
              - rowheader "Keep the same type family Atkinson Hyperlegible Mono tells the digit zero from the letter O. Decision 028" [ref=e136]:
                - heading "Keep the same type family" [level=3] [ref=e137]
                - paragraph [ref=e138]: Atkinson Hyperlegible Mono tells the digit zero from the letter O.
                - link "Decision 028" [ref=e139] [cursor=pointer]:
                  - /url: ../decisions/adr-028.html
              - cell "0 O 1 l I" [ref=e140]:
                - paragraph [ref=e142]:
                  - code [ref=e143]: 0 O 1 l I
              - cell "semantic.typography.mono.family" [ref=e144]:
                - code [ref=e146]:
                  - text: semantic.
                  - text: typography.
                  - text: mono.
                  - text: family
              - 'cell "font-family: var(--agtc-semantic-typography-mono-family)" [ref=e147]':
                - code [ref=e149]:
                  - text: font-
                  - text: "family: var(--"
                  - text: agtc-
                  - text: semantic-
                  - text: typography-
                  - text: mono-
                  - text: family)
      - generic [ref=e150]:
        - heading "Do and don’t" [level=2] [ref=e151]
        - generic [ref=e152]:
          - generic [ref=e153]:
            - heading "Do" [level=3] [ref=e154]:
              - img [ref=e155]
              - generic [ref=e158]: Do
            - generic [ref=e160]:
              - code [ref=e161]: npm install @agentica-ds/tokens
              - generic [ref=e162]: html
              - button "Copy code (html)" [ref=e163] [cursor=pointer]: Copy
            - paragraph [ref=e164]: The command is complete, ready to paste.
          - generic [ref=e165]:
            - heading "Don’t" [level=3] [ref=e166]:
              - img [ref=e167]
              - generic [ref=e171]: Don’t
            - generic [ref=e173]:
              - code [ref=e174]: $ npm install … added 1 package
              - generic [ref=e175]: html
              - button "Copy code (html)" [ref=e176] [cursor=pointer]: Copy
            - paragraph [ref=e177]: The $ sign and the reply get copied too.
      - generic [ref=e178]:
        - heading "Choose the right form" [level=2] [ref=e179]
        - generic [ref=e180]:
          - generic [ref=e181]:
            - term [ref=e182]:
              - code [ref=e183]: agtc-code-block
            - definition [ref=e184]: In an application, with a file name if needed.
          - generic [ref=e185]:
            - term [ref=e186]:
              - code [ref=e187]: pre class="code-block"
            - definition [ref=e188]: In an HTML page already written, like this site.
          - generic [ref=e189]:
            - term [ref=e190]:
              - code [ref=e191]: code
            - definition [ref=e192]: A name or a value, in a sentence.
      - generic [ref=e193]:
        - heading "What AI agents read" [level=2] [ref=e194]
        - paragraph [ref=e195]: An agent that writes code reads this contract before placing the component.
        - generic [ref=e196]:
          - code [ref=e197]: "\"code-block\": { \"intent\": \"Display a read-only, copyable code snippet with a language indicator — dark surface\", \"owner\": \"design-system-team\" }"
          - generic [ref=e198]: json
          - button "Copy code (json)" [ref=e199] [cursor=pointer]: Copy
      - generic [ref=e200]:
        - heading "Where these rules come from" [level=2] [ref=e201]
        - paragraph [ref=e202]: Two decisions shaped this component. Choose one to see what it touches in the rest of the system.
        - generic [ref=e206]:
          - list [ref=e207]:
            - listitem [ref=e208]:
              - button "041 The code block June 3, 2026" [pressed] [ref=e209] [cursor=pointer]:
                - generic [ref=e210]: "041"
                - strong [ref=e211]: The code block
                - generic [ref=e212]: June 3, 2026
            - listitem [ref=e213]:
              - button "028 Atkinson Hyperlegible Mono for code May 30, 2026" [ref=e214] [cursor=pointer]:
                - generic [ref=e215]: "028"
                - strong [ref=e216]: Atkinson Hyperlegible Mono for code
                - generic [ref=e217]: May 30, 2026
          - paragraph [ref=e218]:
            - link "Decision 041, The code block" [ref=e219] [cursor=pointer]:
              - /url: ../decisions/adr-041.html
      - generic [ref=e220]:
        - heading "Reference" [level=2] [ref=e221]
        - generic [ref=e222]:
          - group [ref=e223]:
            - generic "Attributes of agtc-code-block" [ref=e224] [cursor=pointer]:
              - heading "Attributes of agtc-code-block" [level=3] [ref=e225]:
                - generic [ref=e226]:
                  - text: Attributes of
                  - code [ref=e227]: agtc-code-block
          - group [ref=e228]:
            - generic "Slots of agtc-code-block" [ref=e229] [cursor=pointer]:
              - heading "Slots of agtc-code-block" [level=3] [ref=e230]:
                - generic [ref=e231]:
                  - text: Slots of
                  - code [ref=e232]: agtc-code-block
          - group [ref=e233]:
            - generic "Tokens" [ref=e234] [cursor=pointer]:
              - heading "Tokens" [level=3] [ref=e235]
          - group [ref=e236]:
            - generic "The practices we studied" [ref=e237] [cursor=pointer]:
              - heading "The practices we studied" [level=3] [ref=e238]
      - generic [ref=e239]:
        - paragraph [ref=e240]:
          - generic [ref=e241]: "Next:"
          - link "Banner" [ref=e242] [cursor=pointer]:
            - /url: ../components/banner.html
        - paragraph [ref=e243]:
          - link "The full guide, on GitHub" [ref=e244] [cursor=pointer]:
            - /url: https://github.com/gnegreiros-ux/agentica-design-system/blob/main/guidelines/components/code-block.md
  - contentinfo [ref=e245]:
    - navigation "Footer" [ref=e246]:
      - generic [ref=e247]: Footer
      - generic [ref=e248]:
        - heading "Understand" [level=2] [ref=e249]
        - list [ref=e250]:
          - listitem [ref=e251]:
            - link "Why" [ref=e252] [cursor=pointer]:
              - /url: ../pourquoi.html
          - listitem [ref=e253]:
            - link "Architecture" [ref=e254] [cursor=pointer]:
              - /url: ../architecture.html
          - listitem [ref=e255]:
            - link "Quality" [ref=e256] [cursor=pointer]:
              - /url: ../qualite.html
          - listitem [ref=e257]:
            - link "AI" [ref=e258] [cursor=pointer]:
              - /url: ../ia.html
      - generic [ref=e259]:
        - heading "Build" [level=2] [ref=e260]
        - list [ref=e261]:
          - listitem [ref=e262]:
            - link "Get started" [ref=e263] [cursor=pointer]:
              - /url: ../get-started.html
          - listitem [ref=e264]:
            - link "Foundations" [ref=e265] [cursor=pointer]:
              - /url: ../foundations/index.html
          - listitem [ref=e266]:
            - link "Tokens" [ref=e267] [cursor=pointer]:
              - /url: ../tokens/index.html
          - listitem [ref=e268]:
            - link "Components" [ref=e269] [cursor=pointer]:
              - /url: ../components/index.html
          - listitem [ref=e270]:
            - link "Figma library" [ref=e271] [cursor=pointer]:
              - /url: ../resources.html
      - generic [ref=e272]:
        - heading "Look up" [level=2] [ref=e273]
        - list [ref=e274]:
          - listitem [ref=e275]:
            - link "Documentation" [ref=e276] [cursor=pointer]:
              - /url: ../documentation.html
          - listitem [ref=e277]:
            - link "Decisions" [ref=e278] [cursor=pointer]:
              - /url: ../decisions/index.html
          - listitem [ref=e279]:
            - link "AI agents" [ref=e280] [cursor=pointer]:
              - /url: ../agents/index.html
          - listitem [ref=e281]:
            - link "Pipelines" [ref=e282] [cursor=pointer]:
              - /url: ../pipelines/index.html
          - listitem [ref=e283]:
            - link "Storybook" [ref=e284] [cursor=pointer]:
              - /url: https://agentica.design/storybook/
          - listitem [ref=e285]:
            - link "GitHub" [ref=e286] [cursor=pointer]:
              - /url: https://github.com/gnegreiros-ux/agentica-design-system
      - generic [ref=e287]:
        - heading "Follow" [level=2] [ref=e288]
        - list [ref=e289]:
          - listitem [ref=e290]:
            - link "Audit" [ref=e291] [cursor=pointer]:
              - /url: ../audit.html
          - listitem [ref=e292]:
            - link "Changelog" [ref=e293] [cursor=pointer]:
              - /url: ../changelog.html
          - listitem [ref=e294]:
            - link "Continuity" [ref=e295] [cursor=pointer]:
              - /url: ../continuite.html
          - listitem [ref=e296]:
            - link "AI brief" [ref=e297] [cursor=pointer]:
              - /url: ../ai-brief.html
          - listitem [ref=e298]:
            - link "Privacy" [ref=e299] [cursor=pointer]:
              - /url: ../privacy.html
    - generic [ref=e300]:
      - generic [ref=e301]: © 2026 Guilherme Negreiros
      - link "Contact" [ref=e302] [cursor=pointer]:
        - /url: mailto:guilherme@gnegreiros.com
      - link "LinkedIn" [ref=e303] [cursor=pointer]:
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