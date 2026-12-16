import { Component, CUSTOM_ELEMENTS_SCHEMA, DOCUMENT, effect, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <header class="page-header">
      <img src="/assets/logo-color.svg" alt="" aria-hidden="true" class="logo logo-light" height="28" width="28" />
      <img src="/assets/logo-color-white.svg" alt="" aria-hidden="true" class="logo logo-dark" height="28" width="28" />
      <nav aria-label="Examples">
        <ul>
          <li><a routerLink="/" routerLinkActive="active" ariaCurrentWhenActive="page" [routerLinkActiveOptions]="{ exact: true }">Home</a></li>
          <li><a routerLink="/kitchen-sink" ariaCurrentWhenActive="page" routerLinkActive="active">Kitchen sink</a></li>
          <li><a routerLink="/forms" ariaCurrentWhenActive="page" routerLinkActive="active">Forms</a></li>
          <li><a routerLink="/events" ariaCurrentWhenActive="page" routerLinkActive="active">Events</a></li>
        </ul>
      </nav>
      <agtc-button variant="secondary" (agtc-click)="toggleTheme()">
        {{ theme() === 'dark' ? 'Switch to light' : 'Switch to dark' }}
      </agtc-button>
    </header>
    <main class="page-content"><router-outlet /></main>
  `,
})
export class App {
  private readonly document = inject(DOCUMENT);
  protected readonly theme = signal<Theme>((localStorage.getItem('agentica-theme') as Theme | null) ?? 'light');

  constructor() {
    // Tokens switch on the data-theme attribute of <html>.
    effect(() => {
      this.document.documentElement.setAttribute('data-theme', this.theme());
      localStorage.setItem('agentica-theme', this.theme());
    });
  }

  protected toggleTheme(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }
}
