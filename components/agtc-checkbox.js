import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

// ─── CONTRACT ───────────────────────────────────────────────────────────────
// Independent binary selection: check / uncheck an option, mark a task done.
// For a setting with immediate effect (on/off), prefer a toggle
// (cf. NN/g — checkbox vs toggle).
//
// Shape: SQUARE only — NN/g convention (a circle conventionally signals
// a radio button). Approved decision, see ADR-037.
//
// States: default · hover · focus-visible · checked · indeterminate · disabled
//
// Clickable label: clicking the box OR the text toggles the state (Fitts's law).
// Interactive target ≥ 24px tall (WCAG 2.5.8).
//
// The accessible element is a native <input type="checkbox"> (role, checked
// state, keyboard handling, name via the implicit <label>). The styled box is
// decorative.
//
// Events:
//   agtc-change → { checked, name, value } on every toggle
//
// UX reference patterns applied (ADR-036/037, all approved):
//   Checkbox (not toggle) for an independent item — NN/g:
//     https://www.nngroup.com/articles/toggle-switch-guidelines/
//   Square shape, clickable label (Fitts), positive wording — NN/g:
//     https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/
//   Touch target ≥ 24px, visible states, no deceptive pre-checking — IxDF:
//     https://ixdf.org/literature/topics/ui-design-patterns
//   Details: guidelines/components/checkbox.md § UX Patterns Reference
// ────────────────────────────────────────────────────────────────────────────

let _uid = 0;

/**
 * Checkbox with a clickable label. Form-associated: a native `<form>` submits its `value` when checked, resets it and checks `required`. Without a form, read the state from `agtc-change`.
 *
 * @summary Checkbox with a label.
 * @slot - Label content; falls back to the `label` property.
 * @fires {CustomEvent<{ checked: boolean; name: string; value: string }>} agtc-change - Fired when the user toggles the checkbox.
 */
class AgtcCheckbox extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Checked state. */
    checked:       { type: Boolean, reflect: true },
    /** Mixed state. */
    indeterminate: { type: Boolean, reflect: true },
    /** Blocks interaction. */
    disabled:      { type: Boolean, reflect: true },
    /** Marks the field as required. */
    required:      { type: Boolean, reflect: true },
    /** Name echoed in the `agtc-change` detail. */
    name:          { type: String, reflect: true },
    /** Value echoed in the `agtc-change` detail. */
    value:         { type: String },
    /** Label text. */
    label:         { type: String },
  };

  constructor() {
    super();
    this.checked       = false;
    this.indeterminate = false;
    this.disabled      = false;
    this.required      = false;
    this.value         = 'on';
    this._id           = `agtc-checkbox-${++_uid}`;
    this._formDisabled = false;
    // Absent in DOM emulations without ElementInternals: the control then works outside forms.
    this._internals = this.attachInternals?.();
  }

  requestUpdate(name, ...rest) {
    super.requestUpdate(name, ...rest);
    if (name) this._syncForm();
  }

  firstUpdated() {
    this._defaultChecked = this.checked;
  }

  _syncForm() {
    if (!this._internals) return;
    this._internals.setFormValue(this.checked ? this.value : null, this.checked ? 'checked' : 'unchecked');
    const input = this.shadowRoot?.querySelector('input');
    if (!input) return;
    input.checked = this.checked;
    input.required = this.required;
    // A disabled field takes no part in validation: the browser then has no message to give.
    if (!input.willValidate || input.validity.valid) this._internals.setValidity({});
    else this._internals.setValidity(input.validity, input.validationMessage, input);
  }

  formResetCallback() {
    this.checked = this._defaultChecked ?? false;
  }

  // Reflected before the render, not after: the browser then calls formDisabledCallback in
  // time, and the inner control does not stay blocked once `disabled` is back to false.
  willUpdate(changed) {
    if (changed.has('disabled')) this.toggleAttribute('disabled', !!this.disabled);
  }

  formDisabledCallback(disabled) {
    this._formDisabled = disabled;
    this.requestUpdate();
  }

  formStateRestoreCallback(state) {
    this.checked = state === 'checked';
  }

  updated() {
    this._syncForm();
    // indeterminate is only expressed via the DOM property, never via an HTML attribute
    const input = this.shadowRoot?.querySelector('input');
    if (input) input.indeterminate = this.indeterminate;

    if (!this.label && !this.textContent.trim()) {
      console.warn('[agtc-checkbox] missing label — provide label="…" or slotted text (WCAG 4.1.2).');
    }
  }

  _handleChange(e) {
    this.checked = e.target.checked;
    this.indeterminate = false; // checking/unchecking clears the indeterminate state
    this.dispatchEvent(new CustomEvent('agtc-change', {
      bubbles: true,
      composed: true,
      detail: { checked: this.checked, name: this.name, value: this.value },
    }));
  }

  /** Moves the focus to the inner checkbox. */
  focus(options) {
    if (!this.isConnected) return;
    // Renders a pending change first: focus() works right after an insertion or a change (ADR-116).
    if (this.isUpdatePending) this.performUpdate();
    this.renderRoot.querySelector('input')?.focus(options);
  }

  static styles = css`
    :host { display: inline-block; }
    :host(:is([disabled], :disabled)) { pointer-events: none; }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-control-gap);
      min-height: 24px;            /* touch target ≥ 24px (WCAG 2.5.8) */
      cursor: pointer;
      font-family: inherit;
    }
    :host(:is([disabled], :disabled)) .root { cursor: not-allowed; }

    /* Native input: accessible (keyboard, AT) but visually hidden */
    .native {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: 0;
      padding: 0;
      opacity: 0;
      pointer-events: none;
    }

    /* Styled box — decorative (aria-hidden) */
    .box {
      position: relative;
      flex-shrink: 0;
      inline-size: var(--agtc-semantic-icon-size-control);
      block-size: var(--agtc-semantic-icon-size-control);
      border: 1.5px solid var(--agtc-component-checkbox-default-border);
      border-radius: var(--agtc-component-checkbox-default-radius);
      background: var(--agtc-component-checkbox-default-background);
      transition: background-color 0.12s, border-color 0.12s;
    }

    .root:hover .box {
      border-color: var(--agtc-component-checkbox-default-border-hover);
    }

    /* Keyboard focus → visible ring on the box */
    .native:focus-visible + .box {
      outline: 2.5px solid var(--agtc-component-checkbox-default-border-focus);
      outline-offset: 2px;
    }

    /* Checked or indeterminate → primary fill */
    :host([checked]) .box,
    :host([indeterminate]) .box {
      background: var(--agtc-component-checkbox-default-fill);
      border-color: var(--agtc-component-checkbox-default-fill);
    }
    :host([checked]) .root:hover .box,
    :host([indeterminate]) .root:hover .box {
      background: var(--agtc-component-checkbox-default-fill-hover);
      border-color: var(--agtc-component-checkbox-default-fill-hover);
    }

    /* Glyphs — check mark and dash (indeterminate), via the shared agtc-icon/Lucide set */
    .check,
    .dash {
      position: absolute;
      inset: 0;
      margin: auto;
      --agtc-icon-size: calc(var(--agtc-semantic-icon-size-control) * 0.78);
      color: var(--agtc-component-checkbox-default-check);
      opacity: 0;
      pointer-events: none;
    }
    :host([checked]:not([indeterminate])) .check { opacity: 1; }
    :host([indeterminate]) .dash { opacity: 1; }

    .label-text {
      font-size: var(--agtc-semantic-typography-body-size);
      line-height: var(--agtc-semantic-typography-body-line-height);
      color: var(--agtc-component-checkbox-default-label);
    }
    .label-text:empty { display: none; }

    /* Disabled */
    :host(:is([disabled], :disabled)) .box {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host(:is([disabled], :disabled)[checked]) .box,
    :host(:is([disabled], :disabled)[indeterminate]) .box {
      background: var(--agtc-semantic-color-action-primary-disabled);
      border-color: var(--agtc-semantic-color-action-primary-disabled);
    }
    :host(:is([disabled], :disabled)) .label-text {
      color: var(--agtc-semantic-color-text-disabled);
    }

    @media (prefers-reduced-motion: reduce) {
      .box { transition: none; }
    }
  `;

  render() {
    return html`
      <label class="root">
        <input
          class="native"
          id="${this._id}"
          type="checkbox"
          name="${ifDefined(this.name)}"
          value="${ifDefined(this.value)}"
          .checked="${this.checked}"
          ?disabled="${this.disabled || this._formDisabled}"
          ?required="${this.required}"
          aria-required="${this.required ? 'true' : 'false'}"
          @change="${this._handleChange}"
        />
        <span class="box" aria-hidden="true">
          <agtc-icon class="check" name="check" decorative></agtc-icon>
          <agtc-icon class="dash" name="minus" decorative></agtc-icon>
        </span>
        <span class="label-text"><slot>${this.label ?? ''}</slot></span>
      </label>
    `;
  }
}

customElements.define('agtc-checkbox', AgtcCheckbox);
export { AgtcCheckbox };
