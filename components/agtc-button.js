import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

// ─── CONTRACT ───────────────────────────────────────────────────────────────
// Variants : primary | secondary | ghost | critical
//
// Icons — hybrid approach (property + slot, slot takes priority):
//   icon="name"         → <agtc-icon> as prefix via fallback slot
//   icon-suffix="name"  → <agtc-icon> as suffix via fallback slot
//   slot[name="prefix"] → free composition (custom SVG, etc.)
//   slot[name="suffix"] → same
//   icon-only           → square padding, label="" required (WCAG 1.1.1)
//
// The property enables Figma Code Connect and frameworks (React…).
// The slot remains available for advanced composition.
//
// UX reference patterns applied (ADR-036, all approved):
//   A single primary action per context — IxDF: https://ixdf.org/literature/topics/ui-design-patterns
//   Explicit confirmation for critical — NN/g error prevention
//   Width preserved during loading (no layout shift) — Smashing
//   Never disable without stating the reason (motivated disabled > hiding)
//     — Smashing hidden vs disabled: https://www.smashingmagazine.com/category/design-patterns/
//   Label describing the consequence — NN/g: https://www.nngroup.com/articles/design-pattern-guidelines/
//   Details: guidelines/components/button.md § UX Patterns Reference
// Prerequisite: agtc-icon must be registered by the consumer.
//
// Critical rule: two clicks required (explicit confirmation).
//   - 1st click → confirming state, agtc-confirm-request event; announced in a
//     role=status region and, with `label`, added to the accessible name
//   - 2nd click → action confirmed, agtc-confirm + agtc-click events
//   - blur, Escape or 3 s without an answer → automatic reset
//   - a double-click, a burst of taps or a held Enter key counts as one
//     activation: it asks, it never confirms (ADR-005, prevents-double-click)
// Width preserved during loading (.content visibility:hidden, icons included).
// ────────────────────────────────────────────────────────────────────────────

// Critical: minimum pause (ms) between two activations for the second to count.
const CRITICAL_GUARD_MS = 500;

/**
 * Button with four variants, a loading state and a two-click confirmation for the `critical` variant. Icons come from the `icon` and `icon-suffix` properties or from the `prefix` and `suffix` slots (slots win). An icon-only button needs `label` (WCAG 1.1.1).
 *
 * @summary Action button.
 * @slot - Button label.
 * @slot prefix - Free content before the label (for example a custom SVG).
 * @slot suffix - Free content after the label.
 * @fires {CustomEvent<{ variant: string }>} agtc-click - Fired on every activation, including the confirming click of a `critical` button.
 * @fires {CustomEvent<void>} agtc-confirm-request - Fired by a `critical` button on its first click, when it asks for confirmation.
 * @fires {CustomEvent<void>} agtc-confirm - Fired by a `critical` button on its second click, just before `agtc-click`.
 */
class AgtcButton extends LitElement {
  static formAssociated = true;

  static properties = {
    /** `primary`, `secondary`, `ghost` or `critical`. */
    variant:      { type: String,  reflect: true },
    /** Blocks interaction. */
    disabled:     { type: Boolean, reflect: true },
    /** Shows a spinner and keeps the width; announces `loading-label`. */
    loading:      { type: Boolean, reflect: true },
    /** Square button with an icon only; requires `label`. */
    iconOnly:     { type: Boolean, reflect: true, attribute: 'icon-only' },
    /** Lucide icon name shown before the label. */
    icon:         { type: String },
    /** Lucide icon name shown after the label. */
    iconSuffix:   { type: String,  attribute: 'icon-suffix' },
    /** `button` (default), `submit` or `reset`; the last two act on the surrounding form. */
    type:         { type: String },
    /** Accessible name, required for an icon-only button. */
    label:        { type: String },
    /** Accessible text used while `loading` is set (default `Loading…`). */
    loadingLabel: { type: String,  attribute: 'loading-label' },
    /** Text shown while a `critical` button asks for confirmation (default `Confirm?`). */
    confirmLabel: { type: String,  attribute: 'confirm-label' },
    _confirming:  { type: Boolean, state: true },
  };

  constructor() {
    super();
    this.variant      = 'primary';
    this.disabled     = false;
    this.loading      = false;
    this.iconOnly     = false;
    this.icon         = undefined;
    this.iconSuffix   = undefined;
    this.type         = 'button';
    this.label        = undefined;
    this.loadingLabel = 'Loading…';
    this.confirmLabel = 'Confirm?';
    this._confirming  = false;
    this._confirmTimer = null;
    this._lastCriticalClick = -Infinity;
    this._formDisabled = false;
    // Absent in DOM emulations without ElementInternals: the control then works outside forms.
    this._internals = this.attachInternals?.();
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

  updated() {
    if (this.iconOnly && !this.label) {
      console.warn('[agtc-button] icon-only without label="" — inaccessible (WCAG 1.1.1). Add label="Action description".');
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._clearTimer();
  }

  _clearTimer() {
    clearTimeout(this._confirmTimer);
    this._confirmTimer = null;
  }

  // `detail` follows the double-click speed set in the user's system; the pause
  // covers touch screens, where each tap can arrive as a separate click.
  _isRepeatedClick(event) {
    const repeated = event.detail > 1 || event.timeStamp - this._lastCriticalClick < CRITICAL_GUARD_MS;
    this._lastCriticalClick = event.timeStamp;
    return repeated;
  }

  _handleKeydown(event) {
    if (event.key === 'Escape') this._resetConfirm();
    // A held Enter key clicks again on every repeat.
    if (event.key === 'Enter' && event.repeat && this.variant === 'critical') event.preventDefault();
  }

  _handleClick(event) {
    if (this.disabled || this._formDisabled || this.loading) return;

    if (this.variant === 'critical') {
      if (this._isRepeatedClick(event)) return;
      if (!this._confirming) {
        this._confirming = true;
        this._confirmTimer = setTimeout(() => { this._confirming = false; }, 3000);
        this.dispatchEvent(new CustomEvent('agtc-confirm-request', { bubbles: true, composed: true }));
        return;
      }
      this._clearTimer();
      this._confirming = false;
    }

    // The inner button is in shadow DOM and has no form owner: the button acts on the
    // form itself. A handler may already submit it by hand, so watch for that.
    const form = this.type === 'submit' || this.type === 'reset' ? this._internals?.form : null;
    let submitted = false;
    const markSubmitted = () => { submitted = true; };
    form?.addEventListener('submit', markSubmitted, true);

    const proceed = this.dispatchEvent(new CustomEvent('agtc-click', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { variant: this.variant },
    }));

    if (this.variant === 'critical') {
      this.dispatchEvent(new CustomEvent('agtc-confirm', { bubbles: true, composed: true }));
    }

    if (!form) return;
    // Like a native button, act once the click has finished propagating, unless a
    // listener cancelled it.
    const { type } = this;
    setTimeout(() => {
      form.removeEventListener('submit', markSubmitted, true);
      if (!proceed || event.defaultPrevented) return;
      if (type === 'reset') form.reset();
      else if (!submitted) form.requestSubmit();
    });
  }

  _resetConfirm() {
    if (this._confirming) {
      this._clearTimer();
      this._confirming = false;
    }
  }

  /** Moves the focus to the inner button. */
  focus(options) {
    if (!this.isConnected) return;
    // Renders a pending change first: focus() works right after an insertion or a change (ADR-116).
    if (this.isUpdatePending) this.performUpdate();
    this.renderRoot.querySelector('button')?.focus(options);
  }

  static styles = css`
    :host {
      display: inline-flex;
    }
    :host([disabled]) {
      pointer-events: none;
    }

    /* ── Base ──────────────────────────────────────────────────────────────── */
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--agtc-semantic-space-control-gap);
      position: relative;

      padding: var(--agtc-component-button-primary-padding-y) var(--agtc-component-button-primary-padding-x);
      border-radius: var(--agtc-component-button-primary-radius);

      font-family: inherit;
      font-size: var(--agtc-component-button-font-size);
      font-weight: var(--agtc-component-button-font-weight);
      line-height: var(--agtc-semantic-typography-label-bold-line-height);
      white-space: nowrap;
      letter-spacing: 0.01em;

      border: 1.5px solid transparent;
      cursor: pointer;
      transition: background 0.12s, color 0.12s, border-color 0.12s;
      user-select: none;
    }

    /* ── Icon slots — transparent to the flex layout ───────────────────────── */
    /* display:contents lets slotted elements be direct flex items.
       An empty slot generates no extra space or gap. */
    slot[name="prefix"],
    slot[name="suffix"] {
      display: contents;
    }

    /* ── Icon-only — square padding ────────────────────────────────────────── */
    button.icon-only {
      padding: var(--agtc-component-button-primary-padding-y);
    }

    /* ── Focus — non-negotiable ────────────────────────────────────────────── */
    button:focus-visible {
      outline: 2.5px solid var(--agtc-semantic-color-border-focus);
      outline-offset: 2px;
    }
    button:focus:not(:focus-visible) {
      outline: none;
    }

    /* ── Primary ───────────────────────────────────────────────────────────── */
    button.primary {
      background: var(--agtc-component-button-primary-background);
      color: var(--agtc-component-button-primary-text);
    }
    button.primary:not(:disabled):hover {
      background: var(--agtc-component-button-primary-background-hover);
    }

    /* ── Secondary ─────────────────────────────────────────────────────────── */
    button.secondary {
      background: var(--agtc-component-button-secondary-background);
      color: var(--agtc-component-button-secondary-text);
      border-color: var(--agtc-component-button-secondary-border);
    }
    button.secondary:not(:disabled):hover {
      background: var(--agtc-component-button-secondary-background-hover);
    }

    /* ── Ghost ─────────────────────────────────────────────────────────────── */
    button.ghost {
      background: var(--agtc-component-button-ghost-background);
      color: var(--agtc-component-button-ghost-text);
    }
    button.ghost:not(:disabled):hover {
      background: var(--agtc-component-button-ghost-background-hover);
    }

    /* ── Critical ──────────────────────────────────────────────────────────── */
    button.critical {
      background: var(--agtc-component-button-critical-background);
      color: var(--agtc-component-button-critical-text);
      border-color: var(--agtc-component-button-critical-border);
    }
    button.critical:not(:disabled):hover {
      background: var(--agtc-component-button-critical-background-hover);
      color: var(--agtc-component-button-critical-background);
    }
    button.critical.confirming,
    button.critical.confirming:not(:disabled):hover {
      background: var(--agtc-component-button-critical-background);
      color: var(--agtc-component-button-critical-text);
      border-color: var(--agtc-component-button-critical-border);
      animation: pulse 0.25s ease-out;
    }

    /* ── Disabled ──────────────────────────────────────────────────────────── */
    button.primary:disabled,
    button.critical:disabled {
      background: var(--agtc-component-button-primary-background-disabled);
      color: var(--agtc-semantic-color-text-disabled);
      border-color: transparent;
      cursor: not-allowed;
    }
    button.secondary:disabled,
    button.ghost:disabled {
      background: transparent;
      color: var(--agtc-semantic-color-text-disabled);
      border-color: var(--agtc-semantic-color-border-default);
      cursor: not-allowed;
    }

    /* ── Loading ───────────────────────────────────────────────────────────── */
    button.loading {
      cursor: wait;
    }

    /* .content is display:contents — transparent to the layout.
       visibility:hidden propagates to children via CSS inheritance,
       hiding them visually AND from the accessibility tree while
       preserving their flex boxes (stable button width). */
    .content {
      display: contents;
    }
    button.loading .content {
      visibility: hidden;
    }

    /* .label is display:contents — the text becomes a direct flex item */
    .label {
      display: contents;
    }

    .spinner {
      position: absolute;
      inset: 0;
      margin: auto;
      width: 1em;
      height: 1em;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: 50%;
      display: none;
    }
    button.loading .spinner {
      display: block;
      animation: spin 0.65s linear infinite;
    }

    /* Visible to screen readers only */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* ── Animations ────────────────────────────────────────────────────────── */
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%   { transform: scale(1); }
      50%  { transform: scale(1.04); }
      100% { transform: scale(1); }
    }
  `;

  render() {
    const busy = this.loading;
    const off  = this.disabled || this._formDisabled || busy;
    const cls  = [
      this.variant || 'primary',
      busy             ? 'loading'    : '',
      this._confirming ? 'confirming' : '',
      this.iconOnly    ? 'icon-only'  : '',
    ].filter(Boolean).join(' ');

    // With `label`, aria-label replaces the content: it has to follow the loading and
    // confirming states, and contain the visible text (WCAG 2.5.3).
    // Without it, aria-label is not set (the button content is authoritative).
    const ariaLabel = this.label
      ? (busy ? this.loadingLabel
        : this._confirming ? `${this.confirmLabel} ${this.label}`
        : this.label)
      : undefined;

    // Next to a text the icon is decorative: otherwise its own name ("trash-2") is read first.
    // An icon-only button is named by `label`; without one, the icon is all it has.
    return html`
      <button
        type="${this.type || 'button'}"
        class="${cls}"
        ?disabled="${off}"
        aria-disabled="${off}"
        aria-busy="${busy}"
        aria-label="${ifDefined(ariaLabel)}"
        @click="${this._handleClick}"
        @blur="${this._resetConfirm}"
        @keydown="${this._handleKeydown}"
      >
        <span class="spinner" aria-hidden="true"></span>

        <span class="content">
          <slot name="prefix">
            ${this.icon ? html`<agtc-icon name="${this.icon}" size="control" ?decorative="${!this.iconOnly || !!this.label}"></agtc-icon>` : ''}
          </slot>
          <span class="label">
            ${this._confirming ? this.confirmLabel : html`<slot></slot>`}
          </span>
          <slot name="suffix">
            ${this.iconSuffix ? html`<agtc-icon name="${this.iconSuffix}" size="control" ?decorative="${!this.iconOnly || !!this.label}"></agtc-icon>` : ''}
          </slot>
        </span>

        ${busy && !this.label ? html`<span class="sr-only">${this.loadingLabel}</span>` : ''}
      </button>
      <!-- A new name on a focused button is not reliably announced. The region is
           always there so that screen readers watch it before it gets its text. -->
      <span class="sr-only" role="status">${this._confirming ? this.confirmLabel : ''}</span>
    `;
  }
}

customElements.define('agtc-button', AgtcButton);
export { AgtcButton };
