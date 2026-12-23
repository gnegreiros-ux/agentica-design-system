import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
@Component({
  selector: 'app-forms',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Forms</h1>
    <!-- The controls are form-associated (components 1.2.0): a native form, without @angular/forms. -->
    <agtc-card variant="elevated">
      <h2>Create an account</h2>
      <form (submit)="submit($event)" (reset)="reset()">
      <agtc-input label="Full name" name="fullname"></agtc-input>
      <agtc-input label="Email" name="email" type="email"></agtc-input>
      <agtc-radio-group label="Billing" name="plan">
        <agtc-radio value="monthly" label="Monthly"></agtc-radio>
        <agtc-radio value="yearly" label="Yearly"></agtc-radio>
      </agtc-radio-group>
      <agtc-toggle label="Email notifications" name="notifications"></agtc-toggle>
      <agtc-checkbox label="I accept the terms" name="terms"></agtc-checkbox>
      <agtc-checkbox label="Locked option" name="locked" disabled></agtc-checkbox>
      <div class="row">
        <agtc-button type="submit" variant="primary">Submit</agtc-button>
        <agtc-button type="reset" variant="secondary">Reset</agtc-button>
      </div>
      </form>
    </agtc-card>
    <h2>Submitted values</h2>
    <pre data-testid="submitted-values" aria-live="polite">{{ submitted() }}</pre>
  `,
})
export class FormsPage {
  protected readonly submitted = signal('{}');

  // A checked box or switch submits "on".
  protected submit(event: Event): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const values = Object.fromEntries([...data].map(([name, value]) => [name, value === 'on' ? true : value]));
    this.submitted.set(JSON.stringify(values, null, 2));
  }

  protected reset(): void {
    this.submitted.set('{}');
  }
}
