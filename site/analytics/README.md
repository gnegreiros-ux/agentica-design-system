# site/analytics/

> Audience measurement of agentica.design: event dictionary, GTM container, GA4 settings.
> **Type:** instruction
> **Logical path:** site/analytics/README.md
> **Read before:** governance/rules/foundation.md
> **Relations:** site/build.js (`measurementJS()`), site/docs/reference.js (privacy.html), site/analytics/gtm-container.json, tests/functional/audience-measurement.spec.js

---

## How it works

`site.js` asks for consent. Once it is given, it fills `dataLayer` and loads the container
`GTM-T2RJBQQ8`, which sends everything to GA4. Before that, nothing is loaded or kept.
Only `agentica.design` is measured.

## Rules

| Rule | Detail |
|---|---|
| Nothing before consent | No request to GTM or GA4 and no queued event. No answer means no measurement |
| Equal answers | "Decline" and "Accept" use the same button variant. The bar never blocks the page |
| Reversible | `privacy.html`, linked from every footer, shows the answer and changes it. Declining turns GA4 off at once, then deletes the `_ga` cookies |
| Global Privacy Control | Treated as a refusal, without asking |
| No advertising | `ad_storage`, `ad_user_data` and `ad_personalization` stay denied, even after acceptance |
| Minimal data | Token searches are sent only when they look like a token name; page URLs keep only `utm_*` parameters, and the previous page's address keeps none |

## Why these choices

This is a tool of the documentation site. It changes no token, component or package, so it
has no ADR; the reasons are kept here.

- **Consent first.** GA4 sets cookies that recognize a browser. Quebec's private-sector
  privacy law requires telling people first, and how to activate it.
- **Not GTM with consent mode "denied".** It contacts Google before any answer, for
  modeling that needs far more traffic than this site has.
- **Not GA4 alone.** Every change to a tag would need a site release.
- **Not a cookieless tool** (Plausible, Umami, GoatCounter). It would count everyone
  without a bar, but adds a tool or a host. Reconsider if too few visitors accept.
- **No session recording** (Clarity, Hotjar). Too intrusive for what it would teach here.

What to keep in mind when reading the figures: visitors who decline or ignore the bar are
not counted, Storybook itself is not measured, and crawlers and AI agents stay invisible.

## Events

GA4 collects page views, scrolling and outbound clicks by itself. The site adds:

| Event | When | Parameters |
|---|---|---|
| `install_copy` | An example with `npm install @agentica-ds…` is copied. **Key event** | `code_language` |
| `code_copy` | Any other example is copied | `code_language` |
| `brief_copy` | The AI brief is copied | none |
| `token_search` | A token search settles for 1.5 s and reads like a token name | `search_term`, `results_count` |
| `resource_open` | A link to a resource is opened | `resource` (`storybook`, `github`, `figma`, `context_md`, `linkedin`, `contact`), `link_location` (`header`, `footer`, `content`) |
| `language_change` | FR/EN switch | none |
| `theme_change` | Light/dark switch | none |

These events also carry `page_section` (`components`, `tokens`, `home`…).

`site_language` and `site_theme` are user properties: GA4 applies them to page views as well,
and to the switch events above. Never name a parameter `language`: GA4 reserves it for the
browser language and would overwrite it.

## What the site sets before GTM starts

The Google tag of this property configures itself: it sends the page view as soon as it loads
and ignores the settings of the GTM tag that calls it. So `site.js` sends `page_location`,
`page_referrer` and the user properties with `gtag('set', …)`, **before** `gtag('js', …)`.
Moved after it, or into the GTM tag, page views would carry the raw URL.

## Set up GTM

The GA4 property is `agentica.design`, measurement ID `G-0XMYHLFKJL`; `gtm-container.json`
already carries it. `GTM-PL8Q3FPF` is the same property's Google tag, which Google now builds
as a container. The site must not load it directly: `GTM-T2RJBQQ8` already does.

1. In GTM, open `GTM-T2RJBQQ8`.
2. GTM → **Admin** → **Import Container**: choose the file, the existing workspace, then
   **Overwrite**. This file is the source of the container: **Merge** → **Rename** would keep
   the old tags next to the new ones, and count everything twice.
3. Read the preview: anything listed as deleted was added in GTM by hand. Then confirm.
4. **Submit** publishes the container.

## Set up GA4

| Setting | Value | Why |
|---|---|---|
| Data streams → Enhanced measurement → Page views → *Page changes based on browser history events* | **Off** | The language switch rewrites the URL; left on, it can count as a page view |
| Data streams → Enhanced measurement → Form interactions | **Off** | Not needed, and `privacy.html` does not announce it |
| Data streams → Enhanced measurement → Site search | **Off** | It sends what follows `?q=` or `?search=` in the address, whatever it is. The site does not use them |
| Data collection → Google signals | **Off** | No advertising features (see Rules) |
| Data retention → Event data and user data | **14 months** | The default for events is 2 months. `privacy.html` states 14 at most |
| Data retention → Reset on new user activity | **Off** | Left on, each visit restarts the 14 months |
| Custom definitions, event scope | `page_section`, `code_language`, `resource`, `link_location`, `results_count` | GA4 does not show custom parameters in reports until they are registered |
| Custom definitions, user scope | `site_language`, `site_theme` | Same reason |
| Key events | `install_copy`, without a default value | Closest signal to adoption. A default value would show up as revenue |

## Add an event

1. Call `window.agtcTrack?.('name', { … })` in `site/build.js`.
2. Add the name to the trigger in `gtm-container.json`, and new parameters to the variables
   and to the event tag. Import the file again, and publish.
3. Update the table above, and `privacy.html` if a new kind of data is collected.

The test fails when an event sent by the site is missing from the container file.
