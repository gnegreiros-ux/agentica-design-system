import { Directive, ElementRef, forwardRef, inject, Provider, Type } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { detailOf } from './detail';

// Connects the Agentica controls to ngModel, formControl and formControlName.
// Meant to be copied into a product: it is not part of the published packages (yet).

type Control = HTMLElement & { value: string; checked: boolean; disabled: boolean };

const accessor = (type: () => Type<unknown>): Provider => ({
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(type),
  multi: true,
});

@Directive()
abstract class AgtcAccessor<T> implements ControlValueAccessor {
  protected readonly el: Control = inject<ElementRef<Control>>(ElementRef).nativeElement;
  protected onChange: (value: T) => void = () => {};
  protected onTouched: () => void = () => {};

  abstract writeValue(value: T | null): void;

  registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.el.disabled = disabled;
  }
}

@Directive({
  selector: 'agtc-input[formControlName], agtc-input[formControl], agtc-input[ngModel]',
  providers: [accessor(() => AgtcInputAccessor)],
  host: {
    '(agtc-input)': 'changed($event)',
    '(agtc-change)': 'changed($event)',
    '(focusout)': 'onTouched()',
  },
})
export class AgtcInputAccessor extends AgtcAccessor<string> {
  writeValue(value: string | null): void {
    this.el.value = value ?? '';
  }

  protected changed(event: Event): void {
    this.onChange(detailOf<{ value: string }>(event).value);
  }
}

@Directive({
  selector:
    'agtc-checkbox[formControlName], agtc-checkbox[formControl], agtc-checkbox[ngModel], ' +
    'agtc-toggle[formControlName], agtc-toggle[formControl], agtc-toggle[ngModel]',
  providers: [accessor(() => AgtcCheckedAccessor)],
  host: { '(agtc-change)': 'changed($event)', '(focusout)': 'onTouched()' },
})
export class AgtcCheckedAccessor extends AgtcAccessor<boolean> {
  writeValue(value: boolean | null): void {
    this.el.checked = !!value;
  }

  protected changed(event: Event): void {
    this.onChange(detailOf<{ checked: boolean }>(event).checked);
  }
}

@Directive({
  selector:
    'agtc-radio-group[formControlName], agtc-radio-group[formControl], agtc-radio-group[ngModel]',
  providers: [accessor(() => AgtcRadioGroupAccessor)],
  host: { '(agtc-change)': 'changed($event)', '(focusout)': 'onTouched()' },
})
export class AgtcRadioGroupAccessor extends AgtcAccessor<string> {
  writeValue(value: string | null): void {
    this.el.value = value ?? '';
  }

  protected changed(event: Event): void {
    this.onChange(detailOf<{ value: string }>(event).value);
  }
}

@Directive({
  selector: 'agtc-select[formControlName], agtc-select[formControl], agtc-select[ngModel]',
  providers: [accessor(() => AgtcSelectAccessor)],
  host: { '(agtc-change)': 'changed($event)', '(focusout)': 'onTouched()' },
})
export class AgtcSelectAccessor extends AgtcAccessor<string> {
  writeValue(value: string | null): void {
    this.el.value = value ?? '';
  }

  protected changed(event: Event): void {
    this.onChange(detailOf<{ value: string }>(event).value);
  }
}

export const AGENTICA_FORMS = [
  AgtcInputAccessor,
  AgtcCheckedAccessor,
  AgtcRadioGroupAccessor,
  AgtcSelectAccessor,
];
