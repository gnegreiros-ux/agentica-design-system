import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

// ─── CONTRACT ───────────────────────────────────────────────────────────────
// Single-choice list, fully styled (the open list does not follow the operating
// system). Same family as agtc-input: same tokens, same label, helper and error
// anatomy, same form association (ADR-111).
//
// Label required — never use placeholder as the only label (WCAG 1.3.1).
//
// Data:
//   .options = [ "Label" | { value, label?, disabled? } | { label, options: [...] } ]
//   A group is `{ label, options }`. Groups are all-or-nothing: if one entry is a
//   group, every entry should be one (Atlassian).
//
// ARIA model: WAI-ARIA APG "select-only combobox". The trigger is a
//   role="combobox" element that keeps DOM focus; the list is role="listbox" and
//   the highlighted option is exposed with aria-activedescendant. The chosen value
//   carries aria-selected (a checkmark shows it), distinct from the highlight.
//
// Keyboard (closed): Down, Alt+Down, Enter, Space open; Up, Home, End open and go to the
//   first / last option; a printable character opens and jumps to a match.
//   The arrows never change the value without opening the list.
// Keyboard (open): Up/Down move, Home/End, PageUp/PageDown (±10), Enter or Space choose,
//   Alt+Up chooses, Escape closes without changing, Tab chooses then moves on, a character
//   jumps to the next match (repeat the same letter to cycle). Disabled options are skipped.
//   Leaving the field with the mouse or by other means closes without choosing.
//
// The list opens below the field and flips above when there is no room. It is placed in
// JavaScript (measured from the trigger) because CSS anchor positioning is not available in
// Firefox. It uses the Popover API for the top layer; where it is missing the list still works,
// positioned with `position: fixed`.
//
// States:
//   invalid + error-message → red border + role=alert message (replaces helper text)
//   disabled                → subtle background, not focusable
//   readonly                → focusable and submitted, never opens
//
// Events:
//   agtc-change → { value, name } when the user chooses an option
//
// Built-in strings (ADR-115) — English default, replaced by an attribute:
//   required-message → "Choose an option." (the message of the native form check)
//
// UX reference patterns applied (UX pattern review for ticket 408, all approved):
//   ARIA model and keyboard — W3C APG select-only combobox:
//     https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/
//   Type-ahead, label stays visible, disabled options shown, long lists avoided — NN/g:
//     https://www.nngroup.com/articles/drop-down-menus/
//   Highlight ≠ chosen value, scroll cue, hint and error pattern — GOV.UK Select:
//     https://design-system.service.gov.uk/components/select/
//   Placeholder optional, never carries information; two options → radio; max height
//     and half-visible last row — Carbon Dropdown: https://carbondesignsystem.com/components/dropdown/usage/
//   Labels over placeholders; groups only when everything is grouped; avoid alphabetical
//     ordering by default — Atlassian Select: https://atlassian.design/components/select/usage
//   Disabled rather than removed; placement that flips near an edge — Material 3 Menus:
//     https://m3.material.io/components/menus/guidelines
//   Full details: guidelines/components/select.md § UX Patterns Reference
// ────────────────────────────────────────────────────────────────────────────

let _uid = 0;

/** Rows visible before the list scrolls; the last one is cut in half to show there is more. */
const VISIBLE_ROWS = 6.5;
/** Gap, in pixels, between the field and the list, and from the viewport edge. */
const GAP = 4;
const EDGE = 8;
/** Delay (ms) after which the type-ahead search string is forgotten. */
const TYPEAHEAD_RESET = 500;

/**
 * Single-choice list with a required visible label, helper and error text. The open list is styled by Agentica, not by the operating system, and follows the WAI-ARIA select-only combobox pattern. Form-associated: a native `<form>` submits its `value`, resets it and validates it. Without a form, read the value from `agtc-change`.
 *
 * @summary Single-choice list.
 * @fires {CustomEvent<{ value: string; name: string }>} agtc-change - Fired when the user chooses an option.
 */
class AgtcSelect extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Name echoed in the event detail and used when the form is submitted. */
    name:         { type: String, reflect: true },
    /** Value of the chosen option. */
    value:        { type: String },
    /**
     * Choices: texts, objects with `value`, `label` and `disabled`, or groups with a `label` and their own `options`.
     * @type {Array<string | { value: string, label?: string, disabled?: boolean } | { label: string, options: Array<string | { value: string, label?: string, disabled?: boolean }> }>}
     */
    options:      { type: Array },
    /** Visible label (required). */
    label:        { type: String },
    /** Text shown while nothing is chosen. Never a substitute for the label. */
    placeholder:  { type: String },
    /** Persistent help text. */
    helperText:   { type: String,  attribute: 'helper-text' },
    /** Error text shown when `invalid`. */
    errorMessage: { type: String,  attribute: 'error-message' },
    /** Error state. */
    invalid:      { type: Boolean, reflect: true },
    /** Blocks interaction. */
    disabled:     { type: Boolean, reflect: true },
    /** Keeps the value but never opens the list. */
    readonly:     { type: Boolean, reflect: true },
    /** Marks the field as required. */
    required:     { type: Boolean, reflect: true },
    /** Message of the native form check when nothing is chosen (default `Choose an option.`). */
    requiredMessage: { type: String, attribute: 'required-message' },
    _open:        { type: Boolean, state: true },
    _active:      { type: Number, state: true },
  };

  constructor() {
    super();
    this.value    = '';
    this.options  = [];
    this.invalid  = false;
    this.disabled = false;
    this.readonly = false;
    this.required = false;
    this.requiredMessage = 'Choose an option.';
    this._open    = false;
    this._active  = -1;
    this._id        = `agtc-select-${++_uid}`;
    this._labelId   = `${this._id}-label`;
    this._listId    = `${this._id}-list`;
    this._helperId  = `${this._id}-helper`;
    this._errorId   = `${this._id}-error`;
    this._formDisabled = false;
    this._typed = '';
    this._typedStart = 0;
    this._typedTimer = 0;
    this._onOutside = (e) => {
      if (!e.composedPath().includes(this)) this._close();
    };
    this._onViewport = () => this._place();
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
    clearTimeout(this._typedTimer);
    this._unlisten();
  }

  // ── Data ────────────────────────────────────────────────────────────────

  /** Flat list of choices in display order, each with its group (if any) and its index. */
  get _flat() {
    const out = [];
    const add = (o, group) => {
      const item = typeof o === 'string'
        ? { value: o, label: o }
        : { value: o.value, label: o.label ?? o.value, disabled: !!o.disabled };
      out.push({ ...item, group, index: out.length, id: `${this._id}-opt-${out.length}` });
    };
    (this.options ?? []).forEach((o) => {
      if (o && Array.isArray(o.options)) o.options.forEach((c) => add(c, o.label));
      else add(o, undefined);
    });
    return out;
  }

  get _chosen() {
    return this._flat.find((o) => o.value === this.value);
  }

  // ── Form ────────────────────────────────────────────────────────────────

  _syncForm() {
    if (!this._internals) return;
    this._internals.setFormValue(this.value ?? '');
    const trigger = this.shadowRoot?.querySelector('.trigger');
    if (!trigger) return;
    if ((this.disabled || this._formDisabled) || !this.required || this.value) {
      this._internals.setValidity({});
    } else {
      this._internals.setValidity({ valueMissing: true }, this.requiredMessage, trigger);
    }
  }

  formResetCallback() {
    this.value = this._defaultValue ?? '';
    this._close();
  }

  // Reflected before the render, not after: the browser then calls formDisabledCallback in
  // time, and the control does not stay blocked once `disabled` is back to false.
  willUpdate(changed) {
    if (changed.has('disabled')) this.toggleAttribute('disabled', !!this.disabled);
  }

  formDisabledCallback(disabled) {
    this._formDisabled = disabled;
    if (disabled) this._close();
    this.requestUpdate();
  }

  formStateRestoreCallback(state) {
    this.value = state ?? '';
  }

  updated(changed) {
    this._syncForm();
    if (!this.label) {
      console.warn('[agtc-select] missing label — inaccessible (WCAG 1.3.1). Always provide label="Field description".');
    }
    if (changed.has('_open') && this._open) this._place();
    if (changed.has('_active') && this._open) this._scrollToActive();
  }

  get _blocked() {
    return this.disabled || this._formDisabled;
  }

  // ── Open / close ────────────────────────────────────────────────────────

  _openList(activeIndex) {
    if (this._blocked || this.readonly || this._open) return;
    const flat = this._flat;
    const enabled = flat.filter((o) => !o.disabled);
    if (!enabled.length) return;
    const chosen = enabled.find((o) => o.value === this.value);
    this._active = activeIndex ?? (chosen ?? enabled[0]).index;
    this._open = true;
    const list = this.renderRoot.querySelector('.list');
    // The top layer lets the list sit above everything else; without it, `position: fixed` is used.
    try { list?.showPopover?.(); } catch { /* already open */ }
    document.addEventListener('pointerdown', this._onOutside, true);
    window.addEventListener('resize', this._onViewport);
    window.addEventListener('scroll', this._onViewport, true);
  }

  /**
   * Closes the list. With `afterFocusMoves`, the top layer is released one task later: on Tab the
   * browser moves the focus right after the key handler, and Firefox must not be asked to hide a
   * popover in the middle of that move.
   */
  _close(afterFocusMoves = false) {
    this._unlisten();
    if (!this._open) return;
    this._open = false;
    this._active = -1;
    const list = this.renderRoot?.querySelector('.list');
    const hide = () => { try { list?.hidePopover?.(); } catch { /* already closed */ } };
    if (afterFocusMoves) setTimeout(hide); else hide();
  }

  _unlisten() {
    document.removeEventListener('pointerdown', this._onOutside, true);
    window.removeEventListener('resize', this._onViewport);
    window.removeEventListener('scroll', this._onViewport, true);
  }

  _choose(index, afterFocusMoves = false) {
    const option = this._flat[index];
    if (!option || option.disabled) return;
    const changed = option.value !== this.value;
    this.value = option.value;
    this._close(afterFocusMoves);
    if (changed) {
      this.dispatchEvent(new CustomEvent('agtc-change', {
        bubbles: true,
        composed: true,
        detail: { value: this.value, name: this.name },
      }));
    }
  }

  // ── Placement ───────────────────────────────────────────────────────────

  _place() {
    const list = this.renderRoot?.querySelector('.list');
    const trigger = this.renderRoot?.querySelector('.control');
    if (!list || !trigger || !this._open) return;
    const rect = trigger.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;

    // Natural size first, so the choice below/above is based on the real height.
    list.style.maxHeight = '';
    list.style.minWidth = `${rect.width}px`;
    const row = list.querySelector('[role="option"]')?.getBoundingClientRect().height || 0;
    const cap = row ? Math.round(row * VISIBLE_ROWS) : Infinity;
    const natural = Math.min(list.scrollHeight, cap);
    const below = vh - rect.bottom - GAP - EDGE;
    const above = rect.top - GAP - EDGE;
    const openUp = natural > below && above > below;
    const room = openUp ? above : below;
    // With a scroll, show the last visible row cut in half only when the cap fits.
    list.style.maxHeight = `${Math.max(Math.min(natural, room), 0)}px`;

    const width = Math.min(list.getBoundingClientRect().width, vw - 2 * EDGE);
    const left = Math.min(Math.max(rect.left, EDGE), vw - width - EDGE);
    const height = list.getBoundingClientRect().height;
    list.style.left = `${left}px`;
    list.style.top = `${openUp ? rect.top - GAP - height : rect.bottom + GAP}px`;
    list.dataset.placement = openUp ? 'top' : 'bottom';
  }

  _scrollToActive() {
    const list = this.renderRoot.querySelector('.list');
    const el = this._active >= 0 ? this.renderRoot.getElementById(`${this._id}-opt-${this._active}`) : null;
    if (!list || !el) return;
    // The browser does not do this for aria-activedescendant; essential for zoom users (APG).
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight;
    }
  }

  // ── Keyboard ────────────────────────────────────────────────────────────

  _move(delta) {
    const enabled = this._flat.filter((o) => !o.disabled);
    if (!enabled.length) return;
    const at = enabled.findIndex((o) => o.index === this._active);
    const next = Math.min(Math.max((at < 0 ? 0 : at) + delta, 0), enabled.length - 1);
    this._active = enabled[next].index;
  }

  _jump(toEnd) {
    const enabled = this._flat.filter((o) => !o.disabled);
    if (enabled.length) this._active = (toEnd ? enabled[enabled.length - 1] : enabled[0]).index;
  }

  /** Index (in the enabled options) of the highlight, or of the chosen value while closed. */
  get _enabledPosition() {
    const enabled = this._flat.filter((o) => !o.disabled);
    return enabled.findIndex((o) => o.index === (this._open ? this._active : this._chosen?.index));
  }

  /**
   * Finds the option for a typed character. One letter (or the same letter repeated) moves
   * to the next option starting with it, so repeating cycles. Several different letters
   * search again from where the typing began, so "ap" finds "Apple" even though the first
   * "a" had already moved on.
   */
  _typeahead(char) {
    clearTimeout(this._typedTimer);
    const enabled = this._flat.filter((o) => !o.disabled);
    if (!enabled.length) return null;
    if (!this._typed) this._typedStart = Math.max(this._enabledPosition, 0);
    this._typed += char.toLowerCase();
    this._typedTimer = setTimeout(() => { this._typed = ''; }, TYPEAHEAD_RESET);
    const cycling = [...this._typed].every((c) => c === this._typed[0]);
    const needle = cycling ? this._typed[0] : this._typed;
    const from = cycling ? this._enabledPosition + 1 : this._typedStart;
    for (let i = 0; i < enabled.length; i++) {
      const o = enabled[(from + i) % enabled.length];
      if (o.label.toLowerCase().startsWith(needle)) return o.index;
    }
    return null;
  }

  _handleKeydown(e) {
    if (this._blocked) return;
    const key = e.key;
    const printable = key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
    // While a search string is being built, a space belongs to it.
    const isSpaceChoice = key === ' ' && !this._typed;

    if (!this._open) {
      if (this.readonly) return;
      if (key === 'ArrowDown' || key === 'Enter' || isSpaceChoice) {
        e.preventDefault(); this._openList();
      } else if (key === 'ArrowUp' || key === 'Home') {
        e.preventDefault(); this._openList(); this._jump(false);
      } else if (key === 'End') {
        e.preventDefault(); this._openList(); this._jump(true);
      } else if (printable) {
        const hit = this._typeahead(key);
        e.preventDefault();
        if (hit !== null) this._openList(hit);
      }
      return;
    }

    if (key === 'ArrowDown') { e.preventDefault(); this._move(1); }
    else if (key === 'ArrowUp' && e.altKey) { e.preventDefault(); this._choose(this._active); }
    else if (key === 'ArrowUp') { e.preventDefault(); this._move(-1); }
    else if (key === 'Home') { e.preventDefault(); this._jump(false); }
    else if (key === 'End') { e.preventDefault(); this._jump(true); }
    else if (key === 'PageDown') { e.preventDefault(); this._move(10); }
    else if (key === 'PageUp') { e.preventDefault(); this._move(-10); }
    else if (key === 'Enter' || isSpaceChoice) { e.preventDefault(); this._choose(this._active); }
    else if (key === 'Escape') { e.preventDefault(); this._close(); }
    // Tab chooses the highlighted option, then lets the browser move the focus on (APG).
    else if (key === 'Tab') { this._choose(this._active, true); this._close(true); }
    else if (printable) {
      e.preventDefault();
      const hit = this._typeahead(key);
      if (hit !== null) this._active = hit;
    }
  }

  // ── Pointer ─────────────────────────────────────────────────────────────

  _handleTriggerClick() {
    if (this._blocked || this.readonly) return;
    if (this._open) this._close(); else this._openList();
  }

  _handleBlur() {
    // The list never takes the focus: leaving the field closes it without choosing.
    if (this._open) this._close();
  }

  _focusTrigger() {
    this.renderRoot.querySelector('.trigger')?.focus();
  }

  /** Moves the focus to the field. */
  focus(options) {
    if (!this.isConnected) return;
    // Renders a pending change first: focus() works right after an insertion or a change (ADR-116).
    if (this.isUpdatePending) this.performUpdate();
    this.renderRoot.querySelector('.trigger')?.focus(options);
  }

  _describedBy() {
    const ids = [];
    if (this.helperText && !this._showsError) ids.push(this._helperId);
    if (this._showsError) ids.push(this._errorId);
    return ids.length ? ids.join(' ') : undefined;
  }

  get _showsError() {
    return this.invalid && !!this.errorMessage;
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

    /* ── Control (same look as agtc-input) ─────────────────────────────────── */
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

    /* ── Trigger ───────────────────────────────────────────────────────────── */
    .trigger {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);
      cursor: pointer;

      font-family: inherit;
      font-size: var(--agtc-semantic-typography-body-size);
      font-weight: var(--agtc-semantic-typography-body-weight);
      line-height: var(--agtc-semantic-typography-body-line-height);
      color: var(--agtc-component-input-default-text);
      outline: none;
    }
    :host([readonly]) .trigger { cursor: default; }
    :host(:is([disabled], :disabled)) .trigger {
      cursor: default;
      color: var(--agtc-semantic-color-text-disabled);
    }
    .value {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .value.is-placeholder {
      color: var(--agtc-component-input-default-placeholder);
    }
    .chevron {
      flex: none;
      color: var(--agtc-semantic-color-text-secondary);
    }
    .chevron.is-open {
      transform: rotate(180deg);
    }

    /* ── List ──────────────────────────────────────────────────────────────── */
    /* Hidden until opened. Placed by script: position, size and side come from the field. */
    .list {
      display: none;
      position: fixed;
      inset: auto;
      margin: 0;
      padding: var(--agtc-semantic-space-component-padding-2xs);
      box-sizing: border-box;
      max-width: var(--agtc-semantic-size-control-max-width);
      overflow-y: auto;
      overscroll-behavior: contain;

      color: var(--agtc-semantic-color-text-primary);
      background: var(--agtc-semantic-color-background-surface-raised);
      border: 1px solid var(--agtc-semantic-color-border-default);
      border-radius: var(--agtc-component-input-default-radius);
      box-shadow: var(--agtc-semantic-shadow-raised);
    }
    .list.is-open {
      display: block;
    }

    .group-label {
      padding: var(--agtc-semantic-space-component-padding-xs) var(--agtc-component-input-default-padding-x);
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: var(--agtc-semantic-typography-label-line-height);
      color: var(--agtc-semantic-color-text-secondary);
    }

    .option {
      display: flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);
      border-radius: var(--agtc-semantic-radius-control-inner);
      cursor: pointer;
      font-size: var(--agtc-semantic-typography-body-size);
      line-height: var(--agtc-semantic-typography-body-line-height);
    }
    .option-text {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* Highlight (keyboard or pointer): a background and an inset ring, never the value alone. */
    .option.is-active {
      background: var(--agtc-semantic-color-background-subtle);
      outline: 2px solid var(--agtc-semantic-color-border-focus);
      outline-offset: -2px;
    }
    /* Chosen value: a checkmark, independent of the highlight. */
    .check {
      flex: none;
      color: var(--agtc-semantic-color-action-primary-text);
    }
    .option[aria-disabled="true"] {
      color: var(--agtc-semantic-color-text-disabled);
      cursor: default;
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
    .live {
      display: flex;
      flex-direction: column;
    }
    .live.is-empty {
      position: absolute;
    }

    @media (forced-colors: active) {
      .option.is-active { outline: 2px solid Highlight; }
    }
  `;

  _renderOption(o) {
    const chosen = o.value === this.value;
    return html`
      <div
        id="${o.id}"
        class="option ${o.index === this._active ? 'is-active' : ''}"
        role="option"
        aria-selected="${chosen ? 'true' : 'false'}"
        aria-disabled="${o.disabled ? 'true' : 'false'}"
        @pointermove="${() => { if (!o.disabled && this._active !== o.index) this._active = o.index; }}"
        @click="${() => this._choose(o.index)}"
      >
        <span class="option-text">${o.label}</span>
        ${chosen ? html`<agtc-icon class="check" name="check" size="control" decorative></agtc-icon>` : ''}
      </div>
    `;
  }

  _renderList(flat) {
    const parts = [];
    let i = 0;
    while (i < flat.length) {
      const o = flat[i];
      if (o.group === undefined) {
        parts.push(this._renderOption(o));
        i++;
        continue;
      }
      const group = flat.filter((x) => x.group === o.group && x.index >= o.index);
      const gid = `${this._id}-group-${o.index}`;
      parts.push(html`
        <div role="group" aria-labelledby="${gid}">
          <div id="${gid}" class="group-label">${o.group}</div>
          ${group.map((g) => this._renderOption(g))}
        </div>
      `);
      i += group.length;
    }
    return parts;
  }

  render() {
    const flat = this._flat;
    const chosen = flat.find((o) => o.value === this.value);
    const showError = this._showsError;
    const text = chosen ? chosen.label : (this.placeholder ?? '');
    const active = this._open && this._active >= 0 ? `${this._id}-opt-${this._active}` : undefined;

    return html`
      <div class="field">

        ${this.label ? html`
          <div class="label" id="${this._labelId}" @click="${this._focusTrigger}">
            ${this.label}
            ${this.required ? html`<span class="required-marker" aria-hidden="true">*</span>` : ''}
          </div>
        ` : ''}

        <div class="control">
          <div
            class="trigger"
            role="combobox"
            tabindex="${this._blocked ? '-1' : '0'}"
            aria-labelledby="${ifDefined(this.label ? this._labelId : undefined)}"
            aria-controls="${this._listId}"
            aria-expanded="${this._open ? 'true' : 'false'}"
            aria-activedescendant="${ifDefined(active)}"
            aria-disabled="${this._blocked ? 'true' : 'false'}"
            aria-readonly="${this.readonly ? 'true' : 'false'}"
            aria-required="${this.required ? 'true' : 'false'}"
            aria-invalid="${this.invalid ? 'true' : 'false'}"
            aria-describedby="${ifDefined(this._describedBy())}"
            @click="${this._handleTriggerClick}"
            @keydown="${this._handleKeydown}"
            @blur="${this._handleBlur}"
          >
            <span class="value ${chosen ? '' : 'is-placeholder'}">${text}</span>
            <agtc-icon class="chevron ${this._open ? 'is-open' : ''}" name="chevron-down" size="control" decorative></agtc-icon>
          </div>
        </div>

        <div
          id="${this._listId}"
          class="list ${this._open ? 'is-open' : ''}"
          role="listbox"
          popover="manual"
          aria-labelledby="${ifDefined(this.label ? this._labelId : undefined)}"
          @mousedown="${(e) => e.preventDefault()}"
        >
          ${this._renderList(flat)}
        </div>

        ${this.helperText && !showError ? html`
          <span id="${this._helperId}" class="helper">${this.helperText}</span>
        ` : ''}

        <!-- The live region wraps the message: with role="alert" on the described element
             itself, Safari + VoiceOver do not read it as the field's description. -->
        <span class="live ${showError ? '' : 'is-empty'}" role="alert">
          <span id="${this._errorId}" class="error-message">${showError ? this.errorMessage : ''}</span>
        </span>

      </div>
    `;
  }
}

customElements.define('agtc-select', AgtcSelect);
export { AgtcSelect };
