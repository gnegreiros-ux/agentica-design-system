// The brief a person gives to any AI assistant: context.md, also shown on ai-brief.html. English only.
// Names, colors, components and decisions are read from the system; only the rules are written here.
module.exports = function brief({ adrs, components, urls, data, h, tokens, marketingPages, componentTexts }) {
  const site = 'https://agentica.design';
  const plain = html => html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const value = name => tokens.light[name.replaceAll('.', '-')];
  const reference = (tree, keys) => keys.reduce((node, key) => node[key], tree).$value.slice(1, -1);
  const primary = reference(data.semantic.semantic, ['color', 'action', 'primary']);
  const background = reference(data.component, ['button', 'primary', 'background']);
  const variants = Object.keys(data.component.button).filter(name => data.component.button[name].background);
  const variable = name => `--agtc-${name.replaceAll('.', '-')}`;

  return `# Agentica: AI brief

> Agentica is a design system built on written decisions. Site: ${site}. Source: ${urls.github}

Paste this whole file as the first message to your AI assistant. Its answers will then follow the rules of the system.

## 1. Four principles

1. A human always has the final word. An agent proposes, a person approves.
2. If it is not a token, it is not a decision. A value written by hand is debt.
3. The documentation instructs machines as well as people.
4. Tools, data and decisions stay under the control of the organization.

## 2. Tokens: three levels

| Level | File | Example |
|---|---|---|
| Primitive: a raw value | tokens/primitives.json | \`${primary}\` = ${value('color.action.primary')} |
| Semantic: an intention | tokens/semantic.json | \`semantic.color.action.primary\` reads \`${primary}\` |
| Component: a contract | tokens/component.json | \`component.button.primary.background\` reads \`${background}\` |

In CSS, a token is a variable: \`${variable('component.button.primary.background')}\`, \`${variable('semantic.color.action.primary')}\`.

- Never write a color, a spacing or a radius by hand.
- Never use a primitive token in a component. Use the semantic token that says the intention.
- Dark mode needs no extra code: the semantic tokens change value under \`data-theme="dark"\`.
- The files follow the W3C Design Tokens format: https://www.designtokens.org/

| Change | Who can make it | Who approves it |
|---|---|---|
| Value of a primitive token | Developer or agent | Principal Designer |
| New semantic token | Developer or agent, in a pull request | Design System Lead |
| Component token | Human only | Principal Designer |
| Token removed | Human only | Principal Designer, after an impact audit |

## 3. Components: ${components.length} native web components

Install: \`npm install @agentica-ds/tokens @agentica-ds/components lit\`

| Component | What it is for | Guide |
|---|---|---|
${components.map(([file]) => file.replace('.html', '')).map(name => `| \`<agtc-${name}>\` | ${plain(componentTexts[name].lead[1])} | ${urls.github}/blob/main/guidelines/components/${name}.md |`).join('\n')}

Rules for \`<agtc-button>\`:

- Its variants are ${variants.map(name => `\`${name}\``).join(', ')}. Never invent another one, such as \`danger\`: ask a person.
- One \`primary\` button at most per section or form.
- \`critical\` is for an action that cannot be undone. It always asks for confirmation.
- The label says the action. Never "OK" alone.

## 4. Accessibility: WCAG 2.2 AA, not negotiable

- Text contrast: 4.5 to 1 at least, 3 to 1 for large text. Icons, borders and focus outlines: 3 to 1.
- A visible focus on every interactive element, and every action available from the keyboard.
- Targets of 24 by 24 px at least.
- No information carried by color alone.
- Animations stop when the person asks for reduced motion.

## 5. Two contexts

- Product, by default: documentation and applications. Typeface: Atkinson Hyperlegible.
- Marketing, with \`data-context="marketing"\`: pages that present or convince. Typeface: Special Gothic.

On this site, the marketing pages are ${marketingPages.map(page => page || 'index.html').join(', ')}. Every other page is in the product context.

## 6. What an agent can do

| Allowed | Needs a person first |
|---|---|
| Read and apply the component contracts | Change tokens/component.json |
| Write code with semantic tokens and components | Remove or rename a token |
| Report drift and propose a fix | Merge into main |
| Open a pull request with a clear description | Deploy to production |

## 7. The ${adrs.length} decisions

Each one is at ${site}/decisions/adr-NNN.html, with its context, its rejected options and its consequences.

${h.nodes.map(node => `- ${node.id}: ${plain(node.title[1])}${node.state === 'active' ? '' : ` (${node.state})`}`).join('\n')}

---

Generated from the source files of the system. To change it: ${urls.github}
`;
};
