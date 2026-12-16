// Side effect import: registers every agtc-* custom element (the barrel), as the
// kitchen-sink page needs all 18. An app using a few components can import them one by one
// ('@agentica-ds/components/agtc-button') and ship a much smaller bundle: see README.
import '@agentica-ds/components';

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
