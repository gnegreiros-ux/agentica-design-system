import { Routes } from '@angular/router';
import { HomePage } from './pages/home';
import { KitchenSinkPage } from './pages/kitchen-sink';
import { FormsPage } from './pages/forms';
import { EventsPage } from './pages/events';
import { FormsSpikePage } from './pages/forms-spike';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'kitchen-sink', component: KitchenSinkPage },
  { path: 'forms', component: FormsPage },
  { path: 'events', component: EventsPage },
  { path: 'forms-spike', component: FormsSpikePage },
];
