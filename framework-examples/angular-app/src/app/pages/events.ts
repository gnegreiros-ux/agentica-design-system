import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { detailOf } from '../detail';

@Component({
  selector: 'app-events',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Events</h1>
    <agtc-card variant="elevated"
      (agtc-input)="log('agtc-input', $event)" (agtc-change)="log('agtc-change', $event)"
      (agtc-click)="log('agtc-click', $event)" (change)="log('change', $event)">
      <agtc-input label="Search" name="search"></agtc-input>
      <agtc-toggle label="Dark mode" name="dark"></agtc-toggle>
      <agtc-tabs label="Sections" selected="overview" [tabs]="tabs">
        <div slot="overview">Overview panel.</div>
        <div slot="tokens">Tokens panel.</div>
      </agtc-tabs>
      <agtc-button variant="primary">Click me</agtc-button>
    </agtc-card>
    <h2>Event log</h2>
    <pre data-testid="event-log" aria-live="polite">{{ entries() }}</pre>
  `,
})
export class EventsPage {
  protected readonly tabs = [{ value: 'overview', label: 'Overview' }, { value: 'tokens', label: 'Tokens' }];
  protected readonly entries = signal('');

  // One line per event: "<event name> <tag> <detail as JSON>".
  protected log(name: string, event: Event): void {
    const tag = (event.target as Element).localName;
    if (!tag.startsWith('agtc-')) return;
    this.entries.update((log) => `${log}${name} ${tag} ${JSON.stringify(detailOf<unknown>(event) ?? {})}\n`);
  }
}
