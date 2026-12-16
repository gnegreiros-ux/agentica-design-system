import { test, expect } from '@playwright/test';
// @ts-expect-error shared tests are plain JavaScript, framework-neutral
import { kitchenSinkTests, formsTests, eventsTests, consoleTests } from '../../shared-tests/index.js';

kitchenSinkTests(test, expect);
formsTests(test, expect);
eventsTests(test, expect);
consoleTests(test, expect);
