import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

import { APP_ACCOUNT_SECTION_ITEMS, APP_PRIMARY_ITEMS, selectedPrimaryHref, selectedSettingsHref } from './app-navigation';

function routesUnder(section: string): string[] {
  const root = join(__dirname, '..', 'app');
  const routes: string[] = [];
  const walk = (directory: string, route: string) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        walk(join(directory, entry.name), `${route}/${entry.name.replace(/^\[.*\]$/, 'abc-123')}`);
      } else if (entry.name === 'page.tsx') {
        routes.push(route);
      }
    }
  };
  walk(join(root, section), `/${section}`);
  return routes;
}

const primaryHrefs = APP_PRIMARY_ITEMS.map((item) => item.href);
const settingsHrefs = APP_ACCOUNT_SECTION_ITEMS.map((item) => item.href);

test('every glass route selects exactly one primary item', () => {
  const routes = routesUnder('glass');
  assert.ok(routes.length > 0);
  for (const route of routes) {
    assert.ok(primaryHrefs.includes(selectedPrimaryHref(route) as string), route);
  }
  assert.equal(selectedPrimaryHref('/glass/dashboard'), '/glass/dashboard');
  assert.equal(selectedPrimaryHref('/glass/clients'), '/glass/clients');
  assert.equal(selectedPrimaryHref('/glass'), '/glass');
  assert.equal(selectedPrimaryHref('/glass/new'), '/glass');
  assert.equal(selectedPrimaryHref('/glass/quotes/abc-123'), '/glass');
  assert.equal(selectedPrimaryHref('/glass/windows'), '/glass');
});

test('every settings and account route selects Settings and exactly one sub item', () => {
  const routes = [...routesUnder('settings'), ...routesUnder('account')];
  for (const route of routes) {
    assert.equal(selectedPrimaryHref(route), '/settings', route);
    assert.ok(settingsHrefs.includes(selectedSettingsHref(route) as string), route);
  }
  assert.deepEqual(routes.map(selectedSettingsHref).sort(), [...settingsHrefs].sort());
});
