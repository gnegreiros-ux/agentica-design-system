import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';

// ─── CONTRACT ───────────────────────────────────────────────────────────────
// Types : text | email | password | number | search | tel | url
//
// Label required — never use placeholder as the only label (WCAG 1.3.1).
//
// States:
//   invalid + error-message → red border + role=alert message
//   disabled                → subtle background, interactions blocked
//   readonly                → transparent background, no editing
//
// Icons — same hybrid approach as agtc-button:
//   icon="name"         → <agtc-icon> prefix via fallback slot
//   icon-suffix="name"  → <agtc-icon> suffix via fallback slot
//   slot[name="prefix"] / slot[name="suffix"] → free composition
//
// Password type: built-in show/hide button (WCAG 1.4.1).
//
// Search fields — visually-hidden label exception (ADR-036, UX pattern review):
//   hide-label     → keeps the real <label> in the DOM (WCAG 1.3.1 still satisfied,
//                    never a placeholder-only label), visually hides it via
//                    .visually-hidden. Requires `icon` — the icon + placeholder must
//                    make the field's purpose unambiguous without the visible text
//                    (W3C ARIA14 condition). Logs a warning otherwise.
//
// Events:
//   agtc-input  → { value, name } on every keystroke
//   agtc-change → { value, name } on blur
//
// UX reference patterns applied (ADR-036, all approved):
//   Validation on onBlur, then re-validation on typing once in error
//     — NN/g How to Report Errors in Forms: https://www.nngroup.com/articles/design-pattern-guidelines/
//   Inline error + role=alert, persistent help text via aria-describedby
//     — NN/g Error-Message Guidelines: https://www.nngroup.com/articles/design-pattern-guidelines/
//   Forgiving format (tel/number) — IxDF: https://ixdf.org/literature/topics/ui-design-patterns
//   Anti hostile patterns (no clearing of the field on error)
//   Full details: guidelines/components/input.md § UX Patterns Reference
// ────────────────────────────────────────────────────────────────────────────

let _uid = 0;

/**
 * Text field with a required visible label, helper and error text, and optional icons. Form-associated: a native `<form>` submits its `value`, resets it and validates it. Without a form, read the value from `agtc-input` and `agtc-change`.
 *
 * @summary Text input.
 * @slot prefix - Free content before the text (overrides `icon`).
 * @slot suffix - Free content after the text (overrides `icon-suffix`).
 * @fires {CustomEvent<{ value: string; name: string }>} agtc-input - Fired on every keystroke.
 * @fires {CustomEvent<{ value: string; name: string }>} agtc-change - Fired when the field loses focus.
 */
class AgtcInput extends LitElement {
  static formAssociated = true;

  static properties = {
    /** `text`, `email`, `password`, `number`, `search`, `tel` or `url`. */
    type:         { type: String },
    /** Name echoed in the event detail. */
    name:         { type: String, reflect: true },
    /** Current value. */
    value:        { type: String },
    /** Visible label (required). */
    label:        { type: String },
    /** Hides the label visually but keeps it in the DOM; requires `icon`. */
    hideLabel:    { type: Boolean, attribute: 'hide-label' },
    /** Placeholder, never a substitute for the label. */
    placeholder:  { type: String },
    /** Persistent help text. */
    helperText:   { type: String,  attribute: 'helper-text' },
    /** Error text shown when `invalid`. */
    errorMessage: { type: String,  attribute: 'error-message' },
    /** Error state. */
    invalid:      { type: Boolean, reflect: true },
    /** Blocks interaction. */
    disabled:     { type: Boolean, reflect: true },
    /** Prevents editing. */
    readonly:     { type: Boolean, reflect: true },
    /** Marks the field as required. */
    required:     { type: Boolean, reflect: true },
    /** Lucide icon name shown before the text. */
    icon:         { type: String },
    /** Lucide icon name shown after the text. */
    iconSuffix:   { type: String,  attribute: 'icon-suffix' },
    /** Maximum number of characters. */
    maxlength:    { type: Number },
    /** Accessible name of the button that reveals a password (default `Show password`). */
    showPasswordLabel: { type: String, attribute: 'show-password-label' },
    /** Accessible name of the button that hides a password (default `Hide password`). */
    hidePasswordLabel: { type: String, attribute: 'hide-password-label' },
    /** Native autocomplete hint. */
    autocomplete: { type: String },
    _showPassword:{ type: Boolean, state: true },
  };

  constructor() {
    super();
    this.type         = 'text';
    this.value        = '';
    this.hideLabel    = false;
    this.invalid      = false;
    this.disabled     = false;
    this.readonly     = false;
    this.required     = false;
    this.showPasswordLabel = 'Show password';
    this.hidePasswordLabel = 'Hide password';
    this._showPassword = false;
    this._id          = `agtc-input-${++_uid}`;
    this._helperId    = `${this._id}-helper`;
    this._errorId     = `${this._id}-error`;
    this._formDisabled = false;
    // Absent in DOM emulations without ElementInternals: the control then works outside forms.
    this._internals = this.attachInternals?.();
  }

  requestUpdate(name, ...rest) {
    super.requestUpdate(name, ...rest);
    if (name) this._syncForm();
  }

  firstUpdated() {
    this._defaultValue = this.value ?? '';
  }

  _syncForm() {
    if (!this._internals) return;
    this._internals.setFormValue(this.value ?? '');
    const input = this.shadowRoot?.querySelector('input');
    if (!input) return;
    if (input.value !== (this.value ?? '')) input.value = this.value ?? '';
    input.required = this.required;
    // A disabled field takes no part in validation: the browser then has no message to give.
    if (!input.willValidate || input.validity.valid) this._internals.setValidity({});
    else {
      // The browser announces its own wording on a blocked submission: give it ours.
      const message = this.invalid && this.errorMessage ? this.errorMessage : input.validationMessage;
      this._internals.setValidity(input.validity, message, input);
    }
  }

  formResetCallback() {
    this.value = this._defaultValue ?? '';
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
    this.value = state ?? '';
  }

  // Implicit submission: the native input is in shadow DOM and has no form owner.
  _handleKeydown(e) {
    if (e.key !== 'Enter' || e.isComposing || e.defaultPrevented) return;
    this._internals?.form?.requestSubmit();
  }

  updated() {
    this._syncForm();
    if (!this.label) {
      console.warn('[agtc-input] missing label — inaccessible (WCAG 1.3.1). Always provide label="Field description".');
    }
    if (this.hideLabel && !this.icon) {
      console.warn('[agtc-input] hide-label without an icon — the field\'s purpose is no longer visually unambiguous (W3C ARIA14). Pair hide-label with icon="...".');
    }
  }

  _handleInput(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent('agtc-input', {
      bubbles: true,
      composed: true,
      detail: { value: this.value, name: this.name },
    }));
  }

  _handleChange(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent('agtc-change', {
      bubbles: true,
      composed: true,
      detail: { value: this.value, name: this.name },
    }));
  }

  _togglePassword() {
    this._showPassword = !this._showPassword;
  }

  _describedBy() {
    const ids = [];
    if (this.helperText) ids.push(this._helperId);
    if (this.invalid && this.errorMessage) ids.push(this._errorId);
    return ids.length ? ids.join(' ') : undefined;
  }

  /** Moves the focus to the text field. */
  focus(options) {
    if (!this.isConnected) return;
    // Renders a pending change first: focus() works right after an insertion or a change (ADR-116).
    if (this.isUpdatePending) this.performUpdate();
    this.renderRoot.querySelector('input')?.focus(options);
  }

  static styles = css`
    :host {
      display: block;
    }
    :host(:is([disabled], :disabled)) {
      pointer-events: none;
    }

    /* ── Field ─────────────────────────────────────────────────────────────── */
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--agtc-semantic-space-control-gap);
    }

    /* ── Label ─────────────────────────────────────────────────────────────── */
    .label {
      display: flex;
      align-items: baseline;
      gap: var(--agtc-semantic-space-component-padding-2xs);
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: var(--agtc-semantic-typography-label-line-height);
      color: var(--agtc-semantic-color-text-primary);
    }
    .required-marker {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .label.visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }

    /* ── Control (input wrapper) ───────────────────────────────────────────── */
    .control {
      display: flex;
      align-items: center;

      min-width: var(--agtc-semantic-size-control-min-width);
      max-width: var(--agtc-semantic-size-control-max-width);

      background: var(--agtc-component-input-default-background);
      border: 1.5px solid var(--agtc-component-input-default-border);
      border-radius: var(--agtc-component-input-default-radius);
      transition: border-color 0.12s;
    }

    /* Focus ring on the wrapper — visible for keyboard and pointer */
    .control:focus-within {
      border-color: var(--agtc-component-input-default-border-focus);
      outline: 2.5px solid var(--agtc-component-input-default-border-focus);
      outline-offset: 2px;
    }

    :host([invalid]) .control {
      border-color: var(--agtc-component-input-default-border-error);
    }
    :host([invalid]) .control:focus-within {
      border-color: var(--agtc-component-input-default-border-error);
      outline-color: var(--agtc-component-input-default-border-error);
    }

    :host(:is([disabled], :disabled)) .control {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host([readonly]) .control {
      background: transparent;
    }

    /* ── Icon slots — transparent to the flex layout ───────────────────────── */
    slot[name="prefix"],
    slot[name="suffix"] {
      display: contents;
    }

    /* ── Fixed icon wrappers ───────────────────────────────────────────────── */
    .icon-prefix,
    .icon-suffix {
      display: flex;
      align-items: center;
      justify-content: center;
      padding-inline-start: var(--agtc-component-input-default-padding-x);
      padding-inline-end: 0;
      color: var(--agtc-semantic-color-text-secondary);
      flex-shrink: 0;
    }
    .icon-suffix {
      padding-inline-start: 0;
      padding-inline-end: var(--agtc-component-input-default-padding-x);
    }

    /* ── Native input ──────────────────────────────────────────────────────── */
    input {
      flex: 1;
      min-width: 0;

      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);

      font-family: inherit;
      font-size: var(--agtc-semantic-typography-body-size);
      font-weight: var(--agtc-semantic-typography-body-weight);
      line-height: var(--agtc-semantic-typography-body-line-height);

      color: var(--agtc-component-input-default-text);
      background: transparent;
      border: none;
      outline: none;

      -webkit-appearance: none;
      appearance: none;
    }
    input::placeholder {
      color: var(--agtc-component-input-default-placeholder);
    }
    input:disabled {
      color: var(--agtc-semantic-color-text-disabled);
    }

    /* Removes native spinners on number */
    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
      -webkit-appearance: none;
    }
    input[type="number"] { -moz-appearance: textfield; }

    /* ── Show/hide password button ─────────────────────────────────────────── */
    .toggle-password {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 var(--agtc-component-input-default-padding-x);
      background: none;
      border: none;
      cursor: pointer;
      color: var(--agtc-semantic-color-text-secondary);
      flex-shrink: 0;
    }
    .toggle-password:focus-visible {
      outline: 2px solid var(--agtc-semantic-color-border-focus);
      outline-offset: 1px;
      border-radius: var(--agtc-semantic-radius-control-tight);
    }

    /* ── Help and error texts ──────────────────────────────────────────────── */
    .helper,
    .error-message {
      font-size: var(--agtc-semantic-typography-label-size);
      line-height: var(--agtc-semantic-typography-label-line-height);
    }
    .helper {
      color: var(--agtc-semantic-color-text-secondary);
    }
    .error-message {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .error-message:empty {
      display: none;
    }
    /* The wrapper must not add a line box of its own around the message. */
    .live {
      display: flex;
      flex-direction: column;
    }
    /* Stays in the accessibility tree without taking a flex gap. */
    .live.is-empty {
      position: absolute;
    }
  `;

  render() {
    const effectiveType = this.type === 'password'
      ? (this._showPassword ? 'text' : 'password')
      : this.type;

    const hasPrefix = this.icon;
    const hasSuffix = this.iconSuffix || this.type === 'password';

    return html`
      <div class="field">

        ${this.label ? html`
          <label class="label ${this.hideLabel ? 'visually-hidden' : ''}" for="${this._id}">
            ${this.label}
            ${this.required ? html`<span class="required-marker" aria-hidden="true">*</span>` : ''}
          </label>
        ` : ''}

        <div class="control">
          <slot name="prefix">
            ${hasPrefix ? html`
              <span class="icon-prefix" aria-hidden="true">
                <agtc-icon name="${this.icon}" size="control"></agtc-icon>
              </span>
            ` : ''}
          </slot>

          <input
            id="${this._id}"
            type="${effectiveType}"
            name="${ifDefined(this.name)}"
            .value="${live(this.value ?? '')}"
            placeholder="${ifDefined(this.placeholder)}"
            ?disabled="${this.disabled || this._formDisabled}"
            ?readonly="${this.readonly}"
            ?required="${this.required}"
            maxlength="${ifDefined(this.maxlength)}"
            autocomplete="${ifDefined(this.autocomplete)}"
            aria-invalid="${this.invalid ? 'true' : 'false'}"
            aria-required="${this.required ? 'true' : 'false'}"
            aria-describedby="${ifDefined(this._describedBy())}"
            @input="${this._handleInput}"
            @change="${this._handleChange}"
            @keydown="${this._handleKeydown}"
          />

          <slot name="suffix">
            ${this.type === 'password' ? html`
              <button
                type="button"
                class="toggle-password"
                aria-label="${this._showPassword ? this.hidePasswordLabel : this.showPasswordLabel}"
                @click="${this._togglePassword}"
              >
                <agtc-icon
                  name="${this._showPassword ? 'eye-off' : 'eye'}"
                  size="control"
                  decorative
                ></agtc-icon>
              </button>
            ` : hasSuffix ? html`
              <span class="icon-suffix" aria-hidden="true">
                <agtc-icon name="${this.iconSuffix}" size="control"></agtc-icon>
              </span>
            ` : ''}
          </slot>
        </div>

        ${this.helperText ? html`
          <span id="${this._helperId}" class="helper">${this.helperText}</span>
        ` : ''}

        <!-- The live region wraps the message: with role="alert" on the described element
             itself, Safari + VoiceOver do not read it as the field's description. -->
        <span class="live ${this.invalid && this.errorMessage ? '' : 'is-empty'}" role="alert">
          <span id="${this._errorId}" class="error-message">${this.invalid && this.errorMessage ? this.errorMessage : ''}</span>
        </span>

      </div>
    `;
  }
}

customElements.define('agtc-input', AgtcInput);
export { AgtcInput };
