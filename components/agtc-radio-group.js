import { LitElement, html } from 'lit';

// ─── CONTRACT ───────────────────────────────────────────────────────────────
// Container for a group of <agtc-radio>. Carries `role="radiogroup"` and handles:
//   - exclusivity (a single selected radio)
//   - roving focus (a single tabbable radio at a time)
//   - keyboard navigation (arrows = selection, like a native radio)
//   - emitting `agtc-change { value, name }`
//
// Required because <input type="radio"> elements in separate shadow DOMs do not
// form a native group (see ADR-038).
//
// Details: guidelines/components/radio.md
// ────────────────────────────────────────────────────────────────────────────

/**
 * Group of `agtc-radio` elements with exclusive selection and arrow-key navigation. Form-associated: a native `<form>` submits the selected `value`, resets it and checks `required`. Without a form, read the value from `agtc-change`.
 *
 * @summary Group of radios.
 * @slot - `agtc-radio` elements.
 * @fires {CustomEvent<{ value: string; name: string }>} agtc-change - Fired when the selected radio changes.
 */
class AgtcRadioGroup extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Name echoed in the `agtc-change` detail. */
    name:     { type: String, reflect: true },
    /** Value of the selected radio. */
    value:    { type: String, reflect: true },
    /** Accessible name of the group. */
    label:    { type: String },
    /** Disables every radio. */
    disabled: { type: Boolean, reflect: true },
    /** An option must be selected for the surrounding form to be valid. */
    required: { type: Boolean, reflect: true },
    /** Validation message announced when a required group has no selection. */
    requiredMessage: { type: String, attribute: 'required-message' },
  };

  constructor() {
    super();
    this.value = '';
    this.required = false;
    this.requiredMessage = 'Please select one of these options.';
    this._formDisabled = false;
    // Absent in DOM emulations without ElementInternals: the control then works outside forms.
    this._internals = this.attachInternals?.();
    this._onSelect  = this._onSelect.bind(this);
    this._onKeydown = this._onKeydown.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'radiogroup');
    this.addEventListener('agtc-radio-select', this._onSelect);
    this.addEventListener('keydown', this._onKeydown);
  }

  disconnectedCallback() {
    this.removeEventListener('agtc-radio-select', this._onSelect);
    this.removeEventListener('keydown', this._onKeydown);
    super.disconnectedCallback();
  }

  requestUpdate(name, ...rest) {
    super.requestUpdate(name, ...rest);
    if (name) this._syncForm();
  }

  firstUpdated() {
    this._defaultValue = this.value;
    this._sync();
  }

  updated() {
    this._sync();
    this._syncForm();
  }

  get _isDisabled() {
    return this.disabled || this._formDisabled;
  }

  _syncForm() {
    if (!this._internals) return;
    this._internals.setFormValue(this.value || null, this.value || '');
    const first = this.querySelector('agtc-radio');
    if (this.required && !this.value && first) {
      this._internals.setValidity({ valueMissing: true }, this.requiredMessage, first);
    } else {
      this._internals.setValidity({});
    }
  }

  formResetCallback() {
    this.value = this._defaultValue ?? '';
  }

  formDisabledCallback(disabled) {
    this._formDisabled = disabled;
    this.requestUpdate();
  }

  formStateRestoreCallback(state) {
    this.value = state ?? '';
  }

  get _radios() {
    return [...this.querySelectorAll('agtc-radio')];
  }

  _sync() {
    const radios = this._radios;
    if (this.label) this.setAttribute('aria-label', this.label);
    this.setAttribute('aria-required', this.required ? 'true' : 'false');

    let anyChecked = false;
    radios.forEach((r) => {
      // A disabled group disables its options and gives each one back its own state.
      if (this._isDisabled) {
        r._ownDisabled ??= r.disabled;
        r.disabled = true;
      } else if (r._ownDisabled !== undefined) {
        r.disabled = r._ownDisabled;
        r._ownDisabled = undefined;
      }
      const sel = r.value === this.value && this.value !== '';
      r.checked = sel;
      r.setAttribute('tabindex', sel ? '0' : '-1');
      if (sel) anyChecked = true;
    });
    // None selected → the first enabled radio stays reachable via keyboard
    if (!anyChecked) {
      const first = radios.find((r) => !r.disabled);
      if (first) first.setAttribute('tabindex', '0');
    }
  }

  _select(value, focus) {
    if (this._isDisabled) return;
    if (value === this.value) {
      if (focus) this._radios.find((r) => r.value === value)?.focus();
      return;
    }
    this.value = value;
    this._sync();
    if (focus) this._radios.find((r) => r.value === value)?.focus();
    this.dispatchEvent(new CustomEvent('agtc-change', {
      bubbles: true, composed: true, detail: { value: this.value, name: this.name },
    }));
  }

  _onSelect(e) {
    e.stopPropagation();
    this._select(e.detail.value, false);
  }

  _onKeydown(e) {
    const radios = this._radios.filter((r) => !r.disabled);
    if (!radios.length) return;
    const curIdx = radios.findIndex((r) => r.value === this.value);

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const idx = curIdx < 0 ? 0 : (curIdx + 1) % radios.length;
      this._select(radios[idx].value, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const idx = curIdx < 0 ? radios.length - 1 : (curIdx - 1 + radios.length) % radios.length;
      this._select(radios[idx].value, true);
    } else if (e.key === ' ') {
      // Space alone selects (strict WAI-ARIA radio pattern; Enter is
      // reserved for form submission — see ADR-038)
      const focused = radios.find((r) => r === document.activeElement);
      if (focused) { e.preventDefault(); this._select(focused.value, true); }
    }
  }

  /** Moves the focus to the selected option, or to the first enabled one. */
  focus(options) {
    if (!this.isConnected) return;
    // Renders a pending change first: focus() works right after an insertion or a change (ADR-116).
    if (this.isUpdatePending) this.performUpdate();
    const radios = this._radios.filter((r) => !r.disabled);
    (radios.find((r) => r.checked) ?? radios[0])?.focus(options);
  }

  render() {
    return html`<slot @slotchange="${this._sync}"></slot>`;
  }
}

customElements.define('agtc-radio-group', AgtcRadioGroup);
export { AgtcRadioGroup };
