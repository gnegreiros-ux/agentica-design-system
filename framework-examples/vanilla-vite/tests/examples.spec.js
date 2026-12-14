import { test, expect } from '@playwright/test';
import {
  kitchenSinkTests, formsTests, eventsTests, consoleTests,
} from '../../shared-tests/index.js';

kitchenSinkTests(test, expect);
formsTests(test, expect);
eventsTests(test, expect);
consoleTests(test, expect);
