import './shell.js';

// Array-valued properties cannot be set from HTML attributes: set them in JavaScript.
document.getElementById('ks-segmented').options = [
  { value: 'fr', label: 'FR' },
  { value: 'en', label: 'EN' },
];
document.getElementById('ks-segmented').value = 'en';

const table = document.getElementById('ks-table');
table.columns = [
  { label: 'Token', align: 'start' },
  { label: 'Layer', align: 'start' },
];
table.rows = [
  ['--agtc-semantic-color-text-primary', 'semantic'],
  ['--agtc-semantic-color-border-default', 'semantic'],
];

document.getElementById('ks-tabs').tabs = [
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
];

document.getElementById('ks-top-nav').items = [
  { labelFr: 'Accueil', labelEn: 'Home', href: '/' },
  { labelFr: 'Formulaires', labelEn: 'Forms', href: '/forms' },
];
