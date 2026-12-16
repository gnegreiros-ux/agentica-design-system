import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { detailOf } from '../detail';

interface ChangeDetail { name?: string; value?: string; checked?: boolean }

@Component({
  selector: 'app-forms',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Forms</h1>
    <!-- The components are not form-associated: values are read from agtc-change and written back with [value] / [checked]. -->
    <agtc-card variant="elevated" (agtc-change)="onChange($event)">
      <h2>Create an account</h2>
      <agtc-input label="Full name" name="fullname" [value]="text('fullname')"></agtc-input>
      <agtc-input label="Email" name="email" type="email" [value]="text('email')"></agtc-input>
      <agtc-radio-group label="Billing" name="plan" [value]="text('plan')">
        <agtc-radio value="monthly" label="Monthly"></agtc-radio>
        <agtc-radio value="yearly" label="Yearly"></agtc-radio>
      </agtc-radio-group>
      <agtc-toggle label="Email notifications" name="notifications" [checked]="flag('notifications')"></agtc-toggle>
      <agtc-checkbox label="I accept the terms" name="terms" [checked]="flag('terms')"></agtc-checkbox>
      <agtc-checkbox label="Locked option" name="locked" disabled></agtc-checkbox>
      <div class="row">
        <agtc-button variant="primary" (agtc-click)="submit()">Submit</agtc-button>
        <agtc-button variant="secondary" (agtc-click)="reset()">Reset</agtc-button>
      </div>
    </agtc-card>
    <h2>Submitted values</h2>
    <pre data-testid="submitted-values" aria-live="polite">{{ submitted() }}</pre>
  `,
})
export class FormsPage {
  private readonly values = signal<Record<string, string | boolean>>({});
  protected readonly submitted = signal('{}');

  protected text(name: string): string {
    const v = this.values()[name];
    return typeof v === 'string' ? v : '';
  }

  protected flag(name: string): boolean {
    return this.values()[name] === true;
  }

  protected onChange(event: Event): void {
    const { name, value, checked } = detailOf<ChangeDetail>(event);
    if (!name) return;
    this.values.update((v) => ({ ...v, [name]: checked ?? value ?? '' }));
  }

  protected submit(): void {
    this.submitted.set(JSON.stringify(this.values(), null, 2));
  }

  protected reset(): void {
    this.values.set({});
    this.submitted.set('{}');
  }
}
