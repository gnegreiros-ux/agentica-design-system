import { html } from 'lit';

const COUNTRIES = [
  { value: 'fr', label: 'France' },
  { value: 'ca', label: 'Canada' },
  { value: 'br', label: 'Brazil' },
  { value: 'jp', label: 'Japan' },
  { value: 'ke', label: 'Kenya' },
  { value: 'pe', label: 'Peru' },
  { value: 'no', label: 'Norway' },
  { value: 'cl', label: 'Chile' },
];

/** @type { import('@storybook/web-components').Meta } */
export default {
  title: 'Components/agtc-select',
  component: 'agtc-select',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'UX reference patterns applied (ticket 408, UX pattern review of 2026-12-29, all approved):',
          '',
          '- **Select-only combobox model**, keyboard table and type-ahead — [W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · [NN/g — Dropdowns](https://www.nngroup.com/articles/drop-down-menus/)',
          '- **Highlight distinct from the chosen value** (a checkmark marks the value) — [GOV.UK — Select](https://design-system.service.gov.uk/components/select/)',
          '- **Label stays visible, placeholder optional and never informative** — [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [Atlassian — Select](https://atlassian.design/components/select/usage)',
          '- **Disabled options stay visible, groups all or nothing** — [Material 3 — Menus](https://m3.material.io/components/menus/guidelines) · [Atlassian](https://atlassian.design/components/select/usage)',
          '- **About six rows high, the last one cut in half** — [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [GOV.UK](https://design-system.service.gov.uk/components/select/)',
          '',
          'Set the choices with the `options` property (texts, `{ value, label, disabled }`, or groups `{ label, options }`).',
          'A screen-reader check by a person is still due before release.',
          '',
          'Details: `guidelines/components/select.md` § UX Patterns Reference. Decision record: ADR-122.',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label:        { control: 'text' },
    value:        { control: 'text' },
    placeholder:  { control: 'text' },
    helperText:   { control: 'text', name: 'helper-text' },
    errorMessage: { control: 'text', name: 'error-message' },
    invalid:      { control: 'boolean' },
    disabled:     { control: 'boolean' },
    readonly:     { control: 'boolean' },
    required:     { control: 'boolean' },
  },
  args: {
    label: 'Country',
    placeholder: 'Choose a country',
    invalid: false,
    disabled: false,
    readonly: false,
    required: false,
  },
  render: (args) => html`
    <div style="max-width:320px;">
      <agtc-select
        label="${args.label}"
        placeholder="${args.placeholder ?? ''}"
        value="${args.value ?? ''}"
        helper-text="${args.helperText ?? ''}"
        error-message="${args.errorMessage ?? ''}"
        .options="${COUNTRIES}"
        ?invalid="${args.invalid}"
        ?disabled="${args.disabled}"
        ?readonly="${args.readonly}"
        ?required="${args.required}"
      ></agtc-select>
    </div>
  `,
};

// ── Base states ──────────────────────────────────────────────────────────────

export const Default = {
  name: 'Default',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select label="Country" placeholder="Choose a country" .options="${COUNTRIES}"></agtc-select>
    </div>
  `,
};

export const WithValue = {
  name: 'With a chosen value',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select label="Country" value="ca" .options="${COUNTRIES}"></agtc-select>
    </div>
  `,
};

export const WithHelperText = {
  name: 'With helper text',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select
        label="Country"
        placeholder="Choose a country"
        helper-text="Where you live."
        required
        .options="${COUNTRIES}"
      ></agtc-select>
    </div>
  `,
};

export const Invalid = {
  name: 'State — Invalid',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select
        label="Plan"
        invalid
        error-message="Choose a plan to continue."
        .options="${['Free', 'Pro', 'Team']}"
      ></agtc-select>
    </div>
  `,
};

export const Disabled = {
  name: 'State — Disabled',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select label="Role" value="Admin" disabled .options="${['Admin', 'Member']}"></agtc-select>
    </div>
  `,
};

export const Readonly = {
  name: 'State — Read-only',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select label="Role" value="Admin" readonly .options="${['Admin', 'Member']}"></agtc-select>
    </div>
  `,
};

// ── The list ─────────────────────────────────────────────────────────────────

export const DisabledOptions = {
  name: 'Disabled options stay visible',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select
        label="Billing"
        .options="${[
          { value: 'monthly', label: 'Monthly' },
          { value: 'yearly', label: 'Yearly', disabled: true },
          { value: 'once', label: 'One time' },
        ]}"
      ></agtc-select>
    </div>
  `,
};

export const Groups = {
  name: 'Groups (all or nothing)',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select
        label="Region"
        .options="${[
          { label: 'Americas', options: ['North America', 'South America'] },
          { label: 'Europe', options: ['Western Europe', 'Eastern Europe'] },
          { label: 'Asia', options: ['East Asia', 'South Asia'] },
        ]}"
      ></agtc-select>
    </div>
  `,
};

export const LongList = {
  name: 'Long list (scrolls)',
  render: () => html`
    <div style="max-width:320px;">
      <agtc-select
        label="Time zone"
        placeholder="Choose a time zone"
        helper-text="Scrolls after about six rows."
        .options="${Array.from({ length: 30 }, (_, i) => `UTC${i - 12 < 0 ? '' : '+'}${i - 12}`)}"
      ></agtc-select>
    </div>
  `,
};

export const LongText = {
  name: 'Long option text (ellipsis)',
  render: () => html`
    <div style="max-width:240px;">
      <agtc-select
        label="Plan"
        value="b"
        .options="${[
          { value: 'a', label: 'Free' },
          { value: 'b', label: 'Team plan with unlimited projects, priority support and single sign-on' },
        ]}"
      ></agtc-select>
    </div>
  `,
};

// ── Forms and strings ────────────────────────────────────────────────────────

export const InAForm = {
  name: 'In a form',
  render: () => html`
    <form style="max-width:320px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="${(e) => { e.preventDefault(); }}">
      <agtc-select label="Country" name="country" placeholder="Choose a country" required .options="${COUNTRIES}"></agtc-select>
      <div><agtc-button type="submit" variant="primary">Save</agtc-button></div>
    </form>
  `,
};

// French example of the overridable form-check message (ADR-115).
const FR_COUNTRY  = 'Pays'; // lang-audit-ignore: French example
const FR_CHOOSE   = 'Choisir un pays'; // lang-audit-ignore: French example
const FR_REQUIRED = 'Choisissez un pays.'; // lang-audit-ignore: French example

export const FrenchStrings = {
  name: 'Form message in French (ADR-115)',
  render: () => html`
    <form style="max-width:320px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="${(e) => { e.preventDefault(); }}">
      <agtc-select
        label="${FR_COUNTRY}"
        placeholder="${FR_CHOOSE}"
        required
        required-message="${FR_REQUIRED}"
        .options="${COUNTRIES}"
      ></agtc-select>
      <div><agtc-button type="submit" variant="primary">OK</agtc-button></div>
    </form>
  `,
};
