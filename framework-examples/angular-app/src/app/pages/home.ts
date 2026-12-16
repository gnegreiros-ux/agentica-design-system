import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <h1>Agentica Angular example</h1>
    <p>Angular standalone, zoneless, strict templates, signals, no Angular Material. Consumes
      <code>@agentica-ds/tokens</code> and <code>@agentica-ds/components</code> from the npm registry.</p>
    <ul>
      <li><a routerLink="/kitchen-sink">Kitchen sink</a>: every component rendered once</li>
      <li><a routerLink="/forms">Forms</a>: a realistic form with values read from component events</li>
      <li><a routerLink="/events">Events</a>: component events logged as they fire</li>
    </ul>
  `,
})
export class HomePage {}
