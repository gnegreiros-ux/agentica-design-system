import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { map } from 'rxjs';
import { AGENTICA_FORMS } from '../agentica-forms';

@Component({
  selector: 'app-forms-accessors',
  imports: [FormsModule, ReactiveFormsModule, ...AGENTICA_FORMS],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Angular forms with the Agentica accessors</h1>
    <form [formGroup]="form">
      <agtc-input label="Full name" formControlName="name"></agtc-input>
      <agtc-checkbox label="Terms" formControlName="terms"></agtc-checkbox>
      <agtc-toggle label="Alerts" formControlName="alerts"></agtc-toggle>
      <agtc-radio-group label="Plan" formControlName="plan">
        <agtc-radio value="monthly" label="Monthly"></agtc-radio>
        <agtc-radio value="yearly" label="Yearly"></agtc-radio>
      </agtc-radio-group>
      <agtc-select label="Fruit" formControlName="fruit" [options]="fruits"></agtc-select>
    </form>
    <agtc-input label="Nickname" [ngModel]="nickname()" (ngModelChange)="nickname.set($event)"></agtc-input>
    <button type="button" (click)="fill()">Set from model</button>
    <button type="button" (click)="form.reset()">Reset</button>
    <button type="button" (click)="form.disable()">Disable</button>
    <pre data-testid="model">{{ model() }}</pre>
    <pre data-testid="state">{{ state() }}</pre>
  `,
})
export class FormsAccessorsPage {
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    terms: [false, Validators.requiredTrue],
    alerts: [false],
    plan: ['', Validators.required],
    fruit: ['', Validators.required],
  });
  protected readonly fruits = ['Apple', 'Banana', 'Cherry'];
  protected readonly nickname = signal('');

  // The app is zoneless: turn the form's events into a signal so the template follows them.
  private readonly snapshot = toSignal(this.form.events.pipe(map(() => this.read())), {
    initialValue: this.read(),
  });

  protected model(): string {
    return JSON.stringify({ ...this.snapshot().value, nickname: this.nickname() });
  }

  protected state(): string {
    const { valid, dirty, touched } = this.snapshot();
    return JSON.stringify({ valid, dirty, touched });
  }

  protected fill(): void {
    this.form.setValue({ name: 'from-model', terms: true, alerts: true, plan: 'yearly', fruit: 'Banana' });
    this.nickname.set('nick');
  }

  private read() {
    const f = this.form;
    return { value: f.getRawValue(), valid: f.valid, dirty: f.dirty, touched: f.touched };
  }
}
