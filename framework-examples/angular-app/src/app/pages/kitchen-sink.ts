import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-kitchen-sink',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Kitchen sink</h1>
    <section aria-labelledby="ks-content"><h2 id="ks-content">Content</h2>
      <div class="row">
        <agtc-icon name="check" decorative></agtc-icon>
        <agtc-image src="/assets/logo-color.svg" alt="Agentica logo" width="48" height="48"></agtc-image>
        <agtc-badge variant="success">Available</agtc-badge>
        <agtc-link href="https://agentica.design" external>agentica.design</agtc-link>
      </div>
      <agtc-banner variant="info" heading="Information">A read-only message.</agtc-banner>
      <agtc-feature-card heading="Feature card" heading-level="3">Short supporting text.</agtc-feature-card>
      <agtc-card variant="elevated"><h3>Card</h3><p>Card content.</p></agtc-card>
      <agtc-code-block language="html"><code>&lt;agtc-button&gt;Save&lt;/agtc-button&gt;</code></agtc-code-block>
      <agtc-table caption="Tokens" [columns]="columns" [rows]="rows"></agtc-table>
    </section>
    <section aria-labelledby="ks-controls"><h2 id="ks-controls">Controls</h2>
      <div class="row">
        <agtc-button variant="primary">Primary</agtc-button>
        <agtc-segmented label="Language" [options]="languages" value="en"></agtc-segmented>
      </div>
      <agtc-input label="Full name" name="fullname"></agtc-input>
      <agtc-textarea label="About you" name="about" maxlength="200"></agtc-textarea>
      <agtc-select label="Fruit" name="fruit"></agtc-select>
      <agtc-checkbox label="Accept" name="accept"></agtc-checkbox>
      <agtc-radio-group label="Plan" name="plan">
        <agtc-radio value="monthly" label="Monthly"></agtc-radio>
        <agtc-radio value="yearly" label="Yearly"></agtc-radio>
      </agtc-radio-group>
      <agtc-toggle label="Notifications" name="notifications"></agtc-toggle>
    </section>
    <section aria-labelledby="ks-nav"><h2 id="ks-nav">Navigation</h2>
      <agtc-tabs label="Sections" selected="one" [tabs]="tabs">
        <div slot="one">First panel.</div>
        <div slot="two">Second panel.</div>
      </agtc-tabs>
      <agtc-top-nav nav-label="Example navigation" [items]="navItems"></agtc-top-nav>
    </section>
  `,
})
export class KitchenSinkPage {
  // Array-valued properties: bound with [prop], they cannot be HTML attributes.
  protected readonly languages = [{ value: 'fr', label: 'FR' }, { value: 'en', label: 'EN' }];
  protected readonly columns = [{ label: 'Token', align: 'start' }, { label: 'Layer', align: 'start' }];
  protected readonly rows = [
    ['--agtc-semantic-color-text-primary', 'semantic'],
    ['--agtc-semantic-color-border-default', 'semantic'],
  ];
  protected readonly tabs = [{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }];
  protected readonly navItems = [
    { labelFr: 'Accueil', labelEn: 'Home', href: '/' },
    { labelFr: 'Formulaires', labelEn: 'Forms', href: '/forms' },
  ];
}
