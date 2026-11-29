const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../analytics.js'), 'utf8');
const counters = 'child_astrology_local_analytics_v1';
function start() {
  const values = new Map([['language', 'uk']]);
  const scripts = [], handlers = {};
  const window = { CHILD_ASTROLOGY_ANALYTICS: { measurementId: 'G-ABCDEF' } };
  const document = { cookie: '', title: '', getElementById: () => null,
    createElement: () => ({}), head: { appendChild: s => scripts.push(s) },
    addEventListener: (key, fn) => { handlers[key] = fn; } };
  const localStorage = { getItem: k => values.get(k) ?? null,
    setItem: (k,v) => values.set(k,v), removeItem: k => values.delete(k) };
  vm.runInNewContext(source, { window, localStorage, document, location: { origin: 'https://example.test', pathname: '/' } });
  handlers.DOMContentLoaded();
  return { window, api:window.AppAnalytics, values, scripts };
}
test('no usage counters or tag before opt-in or after refusal', () => {
  const { api, values, scripts } = start();
  assert.equal(values.has(counters), false);
  api.setConsent(true);
  api.track('section_view');
  assert.equal(JSON.parse(values.get(counters)).events.section_view, 1);
  api.setConsent(false);
  api.track('section_view');
  assert.equal(values.has(counters), false);
  assert.equal(scripts.length, 1);
});
test('reset revokes the loaded tag and forgets counters before allowing another choice', () => {
  const { api, values, scripts, window } = start();
  assert.equal(scripts.length, 0);
  api.setConsent(true);
  api.track('section_view');
  api.resetConsent();
  assert.equal(api.getConsent(), 'unset');
  assert.equal(window['ga-disable-G-ABCDEF'], true);
  api.track('section_view');
  assert.equal(values.has(counters), false);
  api.setConsent(true);
  api.track('section_view');
  assert.equal(window['ga-disable-G-ABCDEF'], false);
  assert.equal(scripts.length, 1);
});
test('Ukrainian OS locale is reported as the Ukrainian app language', () => {
  const { api, window } = start();
  api.setConsent(true);
  api.track('section_view');
  assert.equal(window.dataLayer.at(-1)[2].language, 'ua');
});
