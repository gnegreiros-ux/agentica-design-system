import { html } from 'lit';

/** @type { import('@storybook/web-components').Meta } */
export default {
  title: 'Components/agtc-textarea',
  component: 'agtc-textarea',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'UX reference patterns applied (ticket 407, UX pattern review of 2026-12-28, all approved):',
          '',
          '- **The limit does not block typing**, the error comes at submission — [GOV.UK — Character count](https://design-system.service.gov.uk/components/character-count/) · [Atlassian — Form](https://atlassian.design/components/form/examples)',
          '- **Counter only when a limit exists** (`maxlength` alone switches it on) — [Material 3 — Text fields](https://m3.material.io/components/text-fields/guidelines)',
          '- **Count announced when typing pauses**, linked by `aria-describedby` — [GOV.UK](https://design-system.service.gov.uk/components/character-count/) · [USWDS — Character count](https://designsystem.digital.gov/components/character-count/)',
          '- **Vertical-only, opt-in resize**, 4 rows by default — [NYSDS — Textarea](https://designsystem.ny.gov/components/textarea/) · [Web Awesome — Textarea](https://webawesome.com/docs/components/textarea/)',
          '- **Error text replaces helper text**, so the layout does not jump — [Material 3](https://m3.material.io/components/text-fields/guidelines) · [Atlassian — Text area](https://atlassian.design/components/textarea/examples)',
          '- **Validation on blur and on submit**, the counter being the live exception — [Smashing — Inline validation](https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/) · [NN/g — Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)',
          '',
          'Details: `guidelines/components/textarea.md` § UX Patterns Reference. Decision record: ADR-121.',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label:        { control: 'text' },
    value:        { control: 'text' },
    placeholder:  { control: 'text' },
    helperText:   { control: 'text',    name: 'helper-text' },
    errorMessage: { control: 'text',    name: 'error-message' },
    rows:         { control: 'number',  table: { defaultValue: { summary: '4' } } },
    maxlength:    { control: 'number' },
    resizable:    { control: 'boolean' },
    invalid:      { control: 'boolean' },
    disabled:     { control: 'boolean' },
    readonly:     { control: 'boolean' },
    required:     { control: 'boolean' },
  },
  args: {
    label: 'About you',
    placeholder: 'Tell us a little about yourself',
    rows: 4,
    resizable: false,
    invalid: false,
    disabled: false,
    readonly: false,
    required: false,
  },
  render: (args) => html`
    <div style="max-width:520px;">
      <agtc-textarea
        label="${args.label}"
        placeholder="${args.placeholder ?? ''}"
        value="${args.value ?? ''}"
        helper-text="${args.helperText ?? ''}"
        error-message="${args.errorMessage ?? ''}"
        rows="${args.rows}"
        maxlength="${args.maxlength ?? ''}"
        ?resizable="${args.resizable}"
        ?invalid="${args.invalid}"
        ?disabled="${args.disabled}"
        ?readonly="${args.readonly}"
        ?required="${args.required}"
      ></agtc-textarea>
    </div>
  `,
};

// ── Base states ──────────────────────────────────────────────────────────────

export const Default = {
  name: 'Default',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea label="About you" placeholder="Tell us a little about yourself"></agtc-textarea>
    </div>
  `,
};

export const WithHelperText = {
  name: 'With helper text',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Describe the problem"
        rows="6"
        helper-text="What did you expect, and what happened instead?"
        required
      ></agtc-textarea>
    </div>
  `,
};

export const Invalid = {
  name: 'State — Invalid',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Comment"
        value="Draft"
        invalid
        error-message="We could not save your comment. Try again."
      ></agtc-textarea>
    </div>
  `,
};

export const Disabled = {
  name: 'State — Disabled',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea label="About you" value="This field cannot be edited." disabled></agtc-textarea>
    </div>
  `,
};

export const Readonly = {
  name: 'State — Read-only',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea label="Terms summary" value="Shown for reading only." readonly></agtc-textarea>
    </div>
  `,
};

// ── Size and limit ───────────────────────────────────────────────────────────

export const Resizable = {
  name: 'Resizable (vertical)',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea label="Notes" resizable helper-text="Drag the handle to change the height."></agtc-textarea>
    </div>
  `,
};

export const WithLimit = {
  name: 'With a limit (counter)',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Short bio"
        maxlength="120"
        value="Designer of design systems, based in Quebec."
        helper-text="The limit never blocks typing."
      ></agtc-textarea>
    </div>
  `,
};

export const OverTheLimit = {
  name: 'State — Over the limit',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Short bio"
        maxlength="20"
        rows="2"
        value="This text is clearly longer than twenty characters."
      ></agtc-textarea>
    </div>
  `,
};

export const InAForm = {
  name: 'In a form',
  render: () => html`
    <form style="max-width:520px;display:flex;flex-direction:column;gap:var(--agtc-semantic-space-layout-component);" @submit="${(e) => { e.preventDefault(); }}">
      <agtc-textarea label="Message" name="message" maxlength="280" required></agtc-textarea>
      <div><agtc-button type="submit" variant="primary">Send</agtc-button></div>
    </form>
  `,
};

// French example of the overridable counter sentences (ADR-115).
const FR_VALUE     = 'Une présentation assez longue pour dépasser la limite.'; // lang-audit-ignore: French example
const FR_REMAINING = 'Il reste {count} caractères'; // lang-audit-ignore: French example
const FR_OVER      = '{count} caractères de trop'; // lang-audit-ignore: French example

export const FrenchStrings = {
  name: 'Counter sentences in French (ADR-115)',
  render: () => html`
    <div style="max-width:520px;">
      <agtc-textarea
        label="Biographie"
        maxlength="40"
        value="${FR_VALUE}"
        remaining-label="${FR_REMAINING}"
        over-label="${FR_OVER}"
      ></agtc-textarea>
    </div>
  `,
};
