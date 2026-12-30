import{i as e}from"./preload-helper-xPQekRTU.js";import{K as t,Y as n}from"./iframe-D_qtvjb2.js";var r,i,a,o,s,c,l,u,d,f,p,m,h,g,_;e((()=>{t(),r={title:`Components/agtc-textarea`,component:`agtc-textarea`,tags:[`autodocs`],parameters:{docs:{description:{component:[`UX reference patterns applied (ticket 407, UX pattern review of 2026-12-28, all approved):`,``,`- **The limit does not block typing**, the error comes at submission — [GOV.UK — Character count](https://design-system.service.gov.uk/components/character-count/) · [Atlassian — Form](https://atlassian.design/components/form/examples)`,"- **Counter only when a limit exists** (`maxlength` alone switches it on) — [Material 3 — Text fields](https://m3.material.io/components/text-fields/guidelines)","- **Count announced when typing pauses**, linked by `aria-describedby` — [GOV.UK](https://design-system.service.gov.uk/components/character-count/) · [USWDS — Character count](https://designsystem.digital.gov/components/character-count/)",`- **Vertical-only, opt-in resize**, 4 rows by default — [NYSDS — Textarea](https://designsystem.ny.gov/components/textarea/) · [Web Awesome — Textarea](https://webawesome.com/docs/components/textarea/)`,`- **Error text replaces helper text**, so the layout does not jump — [Material 3](https://m3.material.io/components/text-fields/guidelines) · [Atlassian — Text area](https://atlassian.design/components/textarea/examples)`,`- **Validation on blur and on submit**, the counter being the live exception — [Smashing — Inline validation](https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/) · [NN/g — Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)`,``,"Details: `guidelines/components/textarea.md` § UX Patterns Reference. Decision record: ADR-121."].join(`
`)}}},argTypes:{label:{control:`text`},value:{control:`text`},placeholder:{control:`text`},helperText:{control:`text`,name:`helper-text`},errorMessage:{control:`text`,name:`error-message`},rows:{control:`number`,table:{defaultValue:{summary:`4`}}},maxlength:{control:`number`},resizable:{control:`boolean`},invalid:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},required:{control:`boolean`}},args:{label:`About you`,placeholder:`Tell us a little about yourself`,rows:4,resizable:!1,invalid:!1,disabled:!1,readonly:!1,required:!1},render:e=>n`
    <div style="max-width:520px;">
      <agtc-textarea
        label="${e.label}"
        placeholder="${e.placeholder??``}"
        value="${e.value??``}"
        helper-text="${e.helperText??``}"
        error-message="${e.errorMessage??``}"
        rows="${e.rows}"
        maxlength="${e.maxlength??``}"
        ?resizable="${e.resizable}"
        ?invalid="${e.invalid}"
        ?disabled="${e.disabled}"
        ?readonly="${e.readonly}"
        ?required="${e.required}"
      ></agtc-textarea>
    </div>
  `},i={name:`Default`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea label="About you" placeholder="Tell us a little about yourself"></agtc-textarea>
    </div>
  `},a={name:`With helper text`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Describe the problem"
        rows="6"
        helper-text="What did you expect, and what happened instead?"
        required
      ></agtc-textarea>
    </div>
  `},o={name:`State — Invalid`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Comment"
        value="Draft"
        invalid
        error-message="We could not save your comment. Try again."
      ></agtc-textarea>
    </div>
  `},s={name:`State — Disabled`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea label="About you" value="This field cannot be edited." disabled></agtc-textarea>
    </div>
  `},c={name:`State — Read-only`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea label="Terms summary" value="Shown for reading only." readonly></agtc-textarea>
    </div>
  `},l={name:`Resizable (vertical)`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea label="Notes" resizable helper-text="Drag the handle to change the height."></agtc-textarea>
    </div>
  `},u={name:`With a limit (counter)`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Short bio"
        maxlength="120"
        value="Designer of design systems, based in Quebec."
        helper-text="The limit never blocks typing."
      ></agtc-textarea>
    </div>
  `},d={name:`State — Over the limit`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Short bio"
        maxlength="20"
        rows="2"
        value="This text is clearly longer than twenty characters."
      ></agtc-textarea>
    </div>
  `},f={name:`In a form`,render:()=>n`
    <form style="max-width:520px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="${e=>{e.preventDefault()}}">
      <agtc-textarea label="Message" name="message" maxlength="280" required></agtc-textarea>
      <div><agtc-button type="submit" variant="primary">Send</agtc-button></div>
    </form>
  `},p=`Une présentation assez longue pour dépasser la limite.`,m=`Il reste {count} caractères`,h=`{count} caractères de trop`,g={name:`Counter sentences in French (ADR-115)`,render:()=>n`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Biographie"
        maxlength="40"
        value="${p}"
        remaining-label="${m}"
        over-label="${h}"
      ></agtc-textarea>
    </div>
  `},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea label="About you" placeholder="Tell us a little about yourself"></agtc-textarea>
    </div>
  \`
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Describe the problem"
        rows="6"
        helper-text="What did you expect, and what happened instead?"
        required
      ></agtc-textarea>
    </div>
  \`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'State — Invalid',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Comment"
        value="Draft"
        invalid
        error-message="We could not save your comment. Try again."
      ></agtc-textarea>
    </div>
  \`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'State — Disabled',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea label="About you" value="This field cannot be edited." disabled></agtc-textarea>
    </div>
  \`
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'State — Read-only',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea label="Terms summary" value="Shown for reading only." readonly></agtc-textarea>
    </div>
  \`
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Resizable (vertical)',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea label="Notes" resizable helper-text="Drag the handle to change the height."></agtc-textarea>
    </div>
  \`
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'With a limit (counter)',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Short bio"
        maxlength="120"
        value="Designer of design systems, based in Quebec."
        helper-text="The limit never blocks typing."
      ></agtc-textarea>
    </div>
  \`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'State — Over the limit',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Short bio"
        maxlength="20"
        rows="2"
        value="This text is clearly longer than twenty characters."
      ></agtc-textarea>
    </div>
  \`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'In a form',
  render: () => html\`
    <form style="max-width:520px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="\${e => {
    e.preventDefault();
  }}">
      <agtc-textarea label="Message" name="message" maxlength="280" required></agtc-textarea>
      <div><agtc-button type="submit" variant="primary">Send</agtc-button></div>
    </form>
  \`
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Counter sentences in French (ADR-115)',
  render: () => html\`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Biographie"
        maxlength="40"
        value="\${FR_VALUE}"
        remaining-label="\${FR_REMAINING}"
        over-label="\${FR_OVER}"
      ></agtc-textarea>
    </div>
  \`
}`,...g.parameters?.docs?.source}}},_=[`Default`,`WithHelperText`,`Invalid`,`Disabled`,`Readonly`,`Resizable`,`WithLimit`,`OverTheLimit`,`InAForm`,`FrenchStrings`]}))();export{i as Default,s as Disabled,g as FrenchStrings,f as InAForm,o as Invalid,d as OverTheLimit,c as Readonly,l as Resizable,a as WithHelperText,u as WithLimit,_ as __namedExportsOrder,r as default};