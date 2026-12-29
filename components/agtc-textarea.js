import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';

// ─── CONTRACT ───────────────────────────────────────────────────────────────
// Multi-line text field. Same family as agtc-input: same tokens, same label,
// helper and error anatomy, same form association (ADR-111).
//
// Label required — never use placeholder as the only label (WCAG 1.3.1).
//
// Size:
//   rows       → initial height in lines (default 4)
//   resizable  → shows a vertical resize handle (default off). Vertical only:
//                the width always comes from the container (ADR-094).
//
// Length limit — `maxlength` (optional, one attribute):
//   absent  → no limit, no counter
//   present → a counter appears ("120 / 500"). The limit does NOT block typing:
//             text can exceed it (so a long paste is never lost) and the field
//             is then invalid — the form refuses to submit with a clear message.
//   The native `maxlength` is deliberately NOT passed to the inner <textarea>,
//   which would silently truncate pasted text. Length counts UTF-16 code units,
//   the same unit as the native attribute.
//
// States:
//   invalid + error-message → red border + role=alert message (replaces helper
//                             text, so the layout does not jump)
//   over the limit          → same red state: the error text says how many characters are
//                             too many, the counter turns red
//   disabled                → subtle background, interactions blocked
//   readonly                → transparent background, no editing
//
// Events:
//   agtc-input  → { value, name } on every keystroke
//   agtc-change → { value, name } on blur
//
// Built-in strings (ADR-115) — English default, replaced by an attribute:
//   remaining-label → "{count} characters remaining"
//   over-label      → "{count} characters over the limit"
//
// UX reference patterns applied (UX pattern review for ticket 407, all approved):
//   Limit does not block typing, errors at submit — GOV.UK Character count:
//     https://design-system.service.gov.uk/components/character-count/
//     · Atlassian CharacterCounterField: https://atlassian.design/components/form/examples
//   Counter only when a limit exists — Material 3 text fields:
//     https://m3.material.io/components/text-fields/guidelines
//   Counter announced to screen readers when typing pauses, not per key —
//     GOV.UK Character count · USWDS Character count:
//     https://designsystem.digital.gov/components/character-count/
//   Vertical-only resize, rows default 4 — NYSDS Textarea:
//     https://designsystem.ny.gov/components/textarea/ · Web Awesome Textarea:
//     https://webawesome.com/docs/components/textarea/
//   Validation on blur and on submit; real-time counter as the documented
//     exception — Smashing, inline validation:
//     https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/
//     · NN/g forms: https://www.nngroup.com/articles/errors-forms-design-guidelines/
//   Full details: guidelines/components/textarea.md § UX Patterns Reference
// ────────────────────────────────────────────────────────────────────────────

let _uid = 0;

/** Delay (ms) after the last keystroke before the count is announced. */
const ANNOUNCE_DELAY = 1000;

const fill = (template, count) => template.replace('{count}', String(count));

/**
 * Multi-line text field with a required visible label, helper and error text, an optional vertical resize handle and an optional length limit with a counter. Form-associated: a native `<form>` submits its `value`, resets it and validates it. Without a form, read the value from `agtc-input` and `agtc-change`.
 *
 * @summary Multi-line text input.
 * @fires {CustomEvent<{ value: string; name: string }>} agtc-input - Fired on every keystroke.
 * @fires {CustomEvent<{ value: string; name: string }>} agtc-change - Fired when the field loses focus.
 */
class AgtcTextarea extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Name echoed in the event detail and used when the form is submitted. */
    name:         { type: String, reflect: true },
    /** Current value. */
    value:        { type: String },
    /** Visible label (required). */
    label:        { type: String },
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
    /** Initial height, in lines of text. Defaults to 4. */
    rows:         { type: Number },
    /** Shows a vertical resize handle. The width is never resizable. */
    resizable:    { type: Boolean, reflect: true },
    /** Maximum number of characters. Shows a counter. Typing is not blocked: over the limit, the field is invalid. */
    maxlength:    { type: Number },
    /** Counter sentence under the limit; `{count}` is the number of characters left (default `{count} characters remaining`). */
    remainingLabel: { type: String, attribute: 'remaining-label' },
    /** Counter sentence over the limit; `{count}` is the number of characters too many (default `{count} characters over the limit`). */
    overLabel:    { type: String, attribute: 'over-label' },
    /** Native autocomplete hint. */
    autocomplete: { type: String },
    _announcement: { type: String, state: true },
  };

  constructor() {
    super();
    this.value        = '';
    this.invalid      = false;
    this.disabled     = false;
    this.readonly     = false;
    this.required     = false;
    this.rows         = 4;
    this.resizable    = false;
    this.remainingLabel = '{count} characters remaining';
    this.overLabel      = '{count} characters over the limit';
    this._announcement  = '';
    this._id          = `agtc-textarea-${++_uid}`;
    this._helperId    = `${this._id}-helper`;
    this._errorId     = `${this._id}-error`;
    this._countId     = `${this._id}-count`;
    this._formDisabled = false;
    this._announceTimer = 0;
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

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._announceTimer);
  }

  /** Characters typed minus the limit: negative while under it. */
  get _overBy() {
    return this.maxlength > 0 ? (this.value ?? '').length - this.maxlength : -Infinity;
  }

  get _isOver() {
    return this._overBy > 0;
  }

  _countSentence() {
    if (!(this.maxlength > 0)) return '';
    const over = this._overBy;
    return over > 0
      ? fill(this.overLabel, over)
      : fill(this.remainingLabel, -over);
  }

  _syncForm() {
    if (!this._internals) return;
    this._internals.setFormValue(this.value ?? '');
    const area = this.shadowRoot?.querySelector('textarea');
    if (!area) return;
    if (area.value !== (this.value ?? '')) area.value = this.value ?? '';
    area.required = this.required;
    // A disabled field takes no part in validation: the browser then has no message to give.
    if (!area.willValidate) return this._internals.setValidity({});
    if (this._isOver) {
      // The native attribute is not used, so the "too long" state is raised here, with our wording.
      this._internals.setValidity({ tooLong: true }, this._countSentence(), area);
    } else if (!area.validity.valid) {
      const message = this.invalid && this.errorMessage ? this.errorMessage : area.validationMessage;
      this._internals.setValidity(area.validity, message, area);
    } else {
      this._internals.setValidity({});
    }
  }

  formResetCallback() {
    this.value = this._defaultValue ?? '';
    this._announcement = '';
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

  updated() {
    this._syncForm();
    if (!this.label) {
      console.warn('[agtc-textarea] missing label — inaccessible (WCAG 1.3.1). Always provide label="Field description".');
    }
  }

  _handleInput(e) {
    this.value = e.target.value;
    this._scheduleAnnouncement();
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

  // The live region is updated once typing pauses, never on each key (GOV.UK, USWDS).
  _scheduleAnnouncement() {
    clearTimeout(this._announceTimer);
    if (!(this.maxlength > 0)) return;
    this._announceTimer = setTimeout(() => {
      this._announcement = this._countSentence();
    }, ANNOUNCE_DELAY);
  }

  _describedBy() {
    const ids = [];
    if (this.helperText && !this._showsError) ids.push(this._helperId);
    if (this._showsError) ids.push(this._errorId);
    if (this.maxlength > 0) ids.push(this._countId);
    return ids.length ? ids.join(' ') : undefined;
  }

  /** The over-the-limit state shows the same red error state as `invalid`. */
  get _showsError() {
    return (this.invalid && !!this.errorMessage) || this._isOver;
  }

  /** Moves the focus to the text field. */
  focus(options) {
    if (!this.isConnected) return;
    // Renders a pending change first: focus() works right after an insertion or a change (ADR-116).
    if (this.isUpdatePending) this.performUpdate();
    this.renderRoot.querySelector('textarea')?.focus(options);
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

    /* ── Control (textarea wrapper) ────────────────────────────────────────── */
    .control {
      display: flex;

      min-width: var(--agtc-semantic-size-control-min-width);
      max-width: var(--agtc-semantic-size-control-max-width-multiline);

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

    :host([invalid]) .control,
    .control.is-over {
      border-color: var(--agtc-component-input-default-border-error);
    }
    :host([invalid]) .control:focus-within,
    .control.is-over:focus-within {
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

    /* ── Native textarea ───────────────────────────────────────────────────── */
    textarea {
      flex: 1;
      min-width: 0;
      /* The handle is vertical only: the width comes from the container. */
      resize: none;

      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);

      font-family: inherit;
      font-size: var(--agtc-semantic-typography-body-size);
      font-weight: var(--agtc-semantic-typography-body-weight);
      line-height: var(--agtc-semantic-typography-body-line-height);

      color: var(--agtc-component-input-default-text);
      background: transparent;
      border: none;
      outline: none;
    }
    :host([resizable]) textarea {
      resize: vertical;
    }
    textarea::placeholder {
      color: var(--agtc-component-input-default-placeholder);
    }
    textarea:disabled {
      color: var(--agtc-semantic-color-text-disabled);
    }

    /* ── Help, error and counter texts ─────────────────────────────────────── */
    .helper,
    .error-message,
    .count {
      font-size: var(--agtc-semantic-typography-label-size);
      line-height: var(--agtc-semantic-typography-label-line-height);
    }
    .helper,
    .count {
      color: var(--agtc-semantic-color-text-secondary);
    }
    .error-message,
    .count.is-over {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .error-message:empty {
      display: none;
    }
    /* Lines up with the right edge of the control, which is narrower than the field. */
    .count {
      max-width: var(--agtc-semantic-size-control-max-width-multiline);
      text-align: end;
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
    .visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }
  `;

  render() {
    const hasLimit = this.maxlength > 0;
    const over = this._isOver;
    const length = (this.value ?? '').length;
    // Helper text gives way to the error text, so the layout does not move (Material 3).
    const showError = this._showsError;
    const errorText = this.invalid && this.errorMessage ? this.errorMessage : (over ? this._countSentence() : '');

    return html`
      <div class="field">

        ${this.label ? html`
          <label class="label" for="${this._id}">
            ${this.label}
            ${this.required ? html`<span class="required-marker" aria-hidden="true">*</span>` : ''}
          </label>
        ` : ''}

        <div class="control ${over ? 'is-over' : ''}">
          <textarea
            id="${this._id}"
            name="${ifDefined(this.name)}"
            rows="${this.rows > 0 ? this.rows : 4}"
            .value="${live(this.value ?? '')}"
            placeholder="${ifDefined(this.placeholder)}"
            ?disabled="${this.disabled || this._formDisabled}"
            ?readonly="${this.readonly}"
            ?required="${this.required}"
            autocomplete="${ifDefined(this.autocomplete)}"
            aria-invalid="${this.invalid || over ? 'true' : 'false'}"
            aria-required="${this.required ? 'true' : 'false'}"
            aria-describedby="${ifDefined(this._describedBy())}"
            @input="${this._handleInput}"
            @change="${this._handleChange}"
          ></textarea>
        </div>

        ${this.helperText && !showError ? html`
          <span id="${this._helperId}" class="helper">${this.helperText}</span>
        ` : ''}

        <!-- The live region wraps the message: with role="alert" on the described element
             itself, Safari + VoiceOver do not read it as the field's description. -->
        <span class="live ${showError ? '' : 'is-empty'}" role="alert">
          <span id="${this._errorId}" class="error-message">${showError ? errorText : ''}</span>
        </span>

        ${hasLimit ? html`
          <!-- Sighted counter: "120 / 500", red once over. Hidden from screen readers, which get
               the sentence below instead of a bare pair of numbers. The over-the-limit sentence
               itself is the error message above, so it is not repeated here. -->
          <span class="count ${over ? 'is-over' : ''}" aria-hidden="true">${length} / ${this.maxlength}</span>
          <!-- Read when the field gets focus (aria-describedby). -->
          <span id="${this._countId}" class="visually-hidden">${this._countSentence()}</span>
          <!-- Announced once typing pauses, never on each key. -->
          <span class="visually-hidden" role="status" aria-live="polite">${this._announcement}</span>
        ` : ''}

      </div>
    `;
  }
}

customElements.define('agtc-textarea', AgtcTextarea);
export { AgtcTextarea };
