import{i as e}from"./preload-helper-xPQekRTU.js";import{K as t,Y as n}from"./iframe-D_qtvjb2.js";var r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;e((()=>{t(),r=[{value:`fr`,label:`France`},{value:`ca`,label:`Canada`},{value:`br`,label:`Brazil`},{value:`jp`,label:`Japan`},{value:`ke`,label:`Kenya`},{value:`pe`,label:`Peru`},{value:`no`,label:`Norway`},{value:`cl`,label:`Chile`}],i={title:`Components/agtc-select`,component:`agtc-select`,tags:[`autodocs`],parameters:{docs:{description:{component:[`UX reference patterns applied (ticket 408, UX pattern review of 2026-12-29, all approved):`,``,`- **Select-only combobox model**, keyboard table and type-ahead — [W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · [NN/g — Dropdowns](https://www.nngroup.com/articles/drop-down-menus/)`,`- **Highlight distinct from the chosen value** (a checkmark marks the value) — [GOV.UK — Select](https://design-system.service.gov.uk/components/select/)`,`- **Label stays visible, placeholder optional and never informative** — [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [Atlassian — Select](https://atlassian.design/components/select/usage)`,`- **Disabled options stay visible, groups all or nothing** — [Material 3 — Menus](https://m3.material.io/components/menus/guidelines) · [Atlassian](https://atlassian.design/components/select/usage)`,`- **About six rows high, the last one cut in half** — [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [GOV.UK](https://design-system.service.gov.uk/components/select/)`,``,"Set the choices with the `options` property (texts, `{ value, label, disabled }`, or groups `{ label, options }`).",`A screen-reader check by a person is still due before release.`,``,"Details: `guidelines/components/select.md` § UX Patterns Reference. Decision record: ADR-122."].join(`
`)}}},argTypes:{label:{control:`text`},value:{control:`text`},placeholder:{control:`text`},helperText:{control:`text`,name:`helper-text`},errorMessage:{control:`text`,name:`error-message`},invalid:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},required:{control:`boolean`}},args:{label:`Country`,placeholder:`Choose a country`,invalid:!1,disabled:!1,readonly:!1,required:!1},render:e=>n`
    <div style="max-width:320px;">
      <agtc-select
        label="${e.label}"
        placeholder="${e.placeholder??``}"
        value="${e.value??``}"
        helper-text="${e.helperText??``}"
        error-message="${e.errorMessage??``}"
        .options="${r}"
        ?invalid="${e.invalid}"
        ?disabled="${e.disabled}"
        ?readonly="${e.readonly}"
        ?required="${e.required}"
      ></agtc-select>
    </div>
  `},a={name:`Default`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select label="Country" placeholder="Choose a country" .options="${r}"></agtc-select>
    </div>
  `},o={name:`With a chosen value`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select label="Country" value="ca" .options="${r}"></agtc-select>
    </div>
  `},s={name:`With helper text`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select
        label="Country"
        placeholder="Choose a country"
        helper-text="Where you live."
        required
        .options="${r}"
      ></agtc-select>
    </div>
  `},c={name:`State — Invalid`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select
        label="Plan"
        invalid
        error-message="Choose a plan to continue."
        .options="${[`Free`,`Pro`,`Team`]}"
      ></agtc-select>
    </div>
  `},l={name:`State — Disabled`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select label="Role" value="Admin" disabled .options="${[`Admin`,`Member`]}"></agtc-select>
    </div>
  `},u={name:`State — Read-only`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select label="Role" value="Admin" readonly .options="${[`Admin`,`Member`]}"></agtc-select>
    </div>
  `},d={name:`Disabled options stay visible`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select
        label="Billing"
        .options="${[{value:`monthly`,label:`Monthly`},{value:`yearly`,label:`Yearly`,disabled:!0},{value:`once`,label:`One time`}]}"
      ></agtc-select>
    </div>
  `},f={name:`Groups (all or nothing)`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select
        label="Region"
        .options="${[{label:`Americas`,options:[`North America`,`South America`]},{label:`Europe`,options:[`Western Europe`,`Eastern Europe`]},{label:`Asia`,options:[`East Asia`,`South Asia`]}]}"
      ></agtc-select>
    </div>
  `},p={name:`Long list (scrolls)`,render:()=>n`
    <div style="max-width:320px;">
      <agtc-select
        label="Time zone"
        placeholder="Choose a time zone"
        helper-text="Scrolls after about six rows."
        .options="${Array.from({length:30},(e,t)=>`UTC${t-12<0?``:`+`}${t-12}`)}"
      ></agtc-select>
    </div>
  `},m={name:`Long option text (ellipsis)`,render:()=>n`
    <div style="max-width:240px;">
      <agtc-select
        label="Plan"
        value="b"
        .options="${[{value:`a`,label:`Free`},{value:`b`,label:`Team plan with unlimited projects, priority support and single sign-on`}]}"
      ></agtc-select>
    </div>
  `},h={name:`In a form`,render:()=>n`
    <form style="max-width:320px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="${e=>{e.preventDefault()}}">
      <agtc-select label="Country" name="country" placeholder="Choose a country" required .options="${r}"></agtc-select>
      <div><agtc-button type="submit" variant="primary">Save</agtc-button></div>
    </form>
  `},g=`Pays`,_=`Choisir un pays`,v=`Choisissez un pays.`,y={name:`Form message in French (ADR-115)`,render:()=>n`
    <form style="max-width:320px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="${e=>{e.preventDefault()}}">
      <agtc-select
        label="${g}"
        placeholder="${_}"
        required
        required-message="${v}"
        .options="${r}"
      ></agtc-select>
      <div><agtc-button type="submit" variant="primary">OK</agtc-button></div>
    </form>
  `},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select label="Country" placeholder="Choose a country" .options="\${COUNTRIES}"></agtc-select>
    </div>
  \`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'With a chosen value',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select label="Country" value="ca" .options="\${COUNTRIES}"></agtc-select>
    </div>
  \`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select
        label="Country"
        placeholder="Choose a country"
        helper-text="Where you live."
        required
        .options="\${COUNTRIES}"
      ></agtc-select>
    </div>
  \`
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'State — Invalid',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select
        label="Plan"
        invalid
        error-message="Choose a plan to continue."
        .options="\${['Free', 'Pro', 'Team']}"
      ></agtc-select>
    </div>
  \`
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'State — Disabled',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select label="Role" value="Admin" disabled .options="\${['Admin', 'Member']}"></agtc-select>
    </div>
  \`
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'State — Read-only',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select label="Role" value="Admin" readonly .options="\${['Admin', 'Member']}"></agtc-select>
    </div>
  \`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Disabled options stay visible',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select
        label="Billing"
        .options="\${[{
    value: 'monthly',
    label: 'Monthly'
  }, {
    value: 'yearly',
    label: 'Yearly',
    disabled: true
  }, {
    value: 'once',
    label: 'One time'
  }]}"
      ></agtc-select>
    </div>
  \`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Groups (all or nothing)',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select
        label="Region"
        .options="\${[{
    label: 'Americas',
    options: ['North America', 'South America']
  }, {
    label: 'Europe',
    options: ['Western Europe', 'Eastern Europe']
  }, {
    label: 'Asia',
    options: ['East Asia', 'South Asia']
  }]}"
      ></agtc-select>
    </div>
  \`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Long list (scrolls)',
  render: () => html\`
    <div style="max-width:320px;">
      <agtc-select
        label="Time zone"
        placeholder="Choose a time zone"
        helper-text="Scrolls after about six rows."
        .options="\${Array.from({
    length: 30
  }, (_, i) => \`UTC\${i - 12 < 0 ? '' : '+'}\${i - 12}\`)}"
      ></agtc-select>
    </div>
  \`
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Long option text (ellipsis)',
  render: () => html\`
    <div style="max-width:240px;">
      <agtc-select
        label="Plan"
        value="b"
        .options="\${[{
    value: 'a',
    label: 'Free'
  }, {
    value: 'b',
    label: 'Team plan with unlimited projects, priority support and single sign-on'
  }]}"
      ></agtc-select>
    </div>
  \`
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'In a form',
  render: () => html\`
    <form style="max-width:320px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="\${e => {
    e.preventDefault();
  }}">
      <agtc-select label="Country" name="country" placeholder="Choose a country" required .options="\${COUNTRIES}"></agtc-select>
      <div><agtc-button type="submit" variant="primary">Save</agtc-button></div>
    </form>
  \`
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Form message in French (ADR-115)',
  render: () => html\`
    <form style="max-width:320px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="\${e => {
    e.preventDefault();
  }}">
      <agtc-select
        label="\${FR_COUNTRY}"
        placeholder="\${FR_CHOOSE}"
        required
        required-message="\${FR_REQUIRED}"
        .options="\${COUNTRIES}"
      ></agtc-select>
      <div><agtc-button type="submit" variant="primary">OK</agtc-button></div>
    </form>
  \`
}`,...y.parameters?.docs?.source}}},b=[`Default`,`WithValue`,`WithHelperText`,`Invalid`,`Disabled`,`Readonly`,`DisabledOptions`,`Groups`,`LongList`,`LongText`,`InAForm`,`FrenchStrings`]}))();export{a as Default,l as Disabled,d as DisabledOptions,y as FrenchStrings,f as Groups,h as InAForm,c as Invalid,p as LongList,m as LongText,u as Readonly,s as WithHelperText,o as WithValue,b as __namedExportsOrder,i as default};