import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

// Friction spike for the forms decision: what Angular's built-in forms support does with the
// components as they are today (not form-associated, no ControlValueAccessor). `ngDefaultControl`
// attaches Angular's DefaultValueAccessor, which listens to the native `input` event and
// writes the `value` property. Characterised by tests/forms-spike.spec.ts; not part of the
// shared tests, not a recommended pattern.
@Component({
  selector: 'app-forms-spike',
  imports: [FormsModule, ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Forms spike: ngModel and reactive forms</h1>
    <agtc-input label="Template-driven" name="a" [ngModel]="a()" (ngModelChange)="a.set($event)" ngDefaultControl></agtc-input>
    <agtc-input label="Reactive" name="b" [formControl]="b" ngDefaultControl></agtc-input>
    <agtc-checkbox label="Checkbox" name="c" [ngModel]="c()" (ngModelChange)="c.set($event)" ngDefaultControl></agtc-checkbox>
    <agtc-toggle label="Toggle" name="t" [ngModel]="t()" (ngModelChange)="t.set($event)" ngDefaultControl></agtc-toggle>
    <agtc-radio-group label="Radio" name="r" [ngModel]="r()" (ngModelChange)="r.set($event)" ngDefaultControl>
      <agtc-radio value="monthly" label="Monthly"></agtc-radio>
      <agtc-radio value="yearly" label="Yearly"></agtc-radio>
    </agtc-radio-group>
    <button type="button" (click)="fill()">Set from model</button>
    <pre data-testid="model">{{ model() }}</pre>
  `,
})
export class FormsSpikePage {
  protected readonly a = signal<string | null>('');
  protected readonly b = new FormControl('');
  protected readonly c = signal<unknown>(false);
  protected readonly t = signal<unknown>(false);
  protected readonly r = signal<unknown>('');
  protected fill(): void {
    this.a.set('from-model');
    this.b.setValue('from-model');
    this.c.set(true);
    this.t.set(true);
    this.r.set('yearly');
  }

  protected model() {
    return JSON.stringify({ a: this.a(), b: this.b.value, c: this.c(), t: this.t(), r: this.r() });
  }
}
