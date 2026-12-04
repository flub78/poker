// Chronomètre facultatif (web/js/serie.js) : sans chronomètre, une réponse juste compte quel que
// soit le temps ; avec, elle doit arriver dans le temps imparti.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { judgeTime, CHRONO, makeTest } from '../../web/js/serie.js';
import niveau3 from '../../web/niveau-3/niveau.js';

test('sans chronomètre, une réponse juste et lente reste juste', () => {
  assert.deepEqual(judgeTime(true, 45, 0), { right: true, late: false, ok: true });
  assert.deepEqual(judgeTime(false, 2, 0), { right: false, late: false, ok: false });
});

test('avec chronomètre, une réponse juste mais lente compte faux', () => {
  assert.deepEqual(judgeTime(true, 9.9, 10), { right: true, late: false, ok: true });
  assert.deepEqual(judgeTime(true, 10, 10), { right: true, late: false, ok: true });
  assert.deepEqual(judgeTime(true, 10.1, 10), { right: true, late: true, ok: false });
  assert.deepEqual(judgeTime(false, 12, 10), { right: false, late: true, ok: false });
});

test('le réglage des exercices est « Sans chronomètre » par défaut', () => {
  assert.equal(CHRONO.default, '0');
  assert.ok(CHRONO.options.some((o) => o.value === CHRONO.default));
});

test('un test propose son chronomètre sans l\'imposer', () => {
  const t = makeTest({ id: 'x', question: () => ({}), count: 10, pass: 9, limit: 10 });
  assert.equal(t.limit, 10);
  assert.equal(makeTest({ id: 'y', question: () => ({}), count: 5, pass: 4 }).limit, 0);
});

test('niveau 3 : Test 3 propose 10 s, l\'exercice cartes-flash est sans chronomètre par défaut', () => {
  const t3 = niveau3.tests.find((t) => t.id === 'call-fold');
  assert.equal(t3.limit, 10);
  const flash = niveau3.practices.find((p) => p.id === 'cartes-flash');
  assert.equal(flash.settings.find((s) => s.id === 'time').default, '0');
});

// ---------- enregistrement (web/js/storage.js) ----------

import { compactAttempt, expandAttempt, loadTimedTests, setTimedTest, createStore } from '../../web/js/storage.js';

// Stockage du navigateur simulé en mémoire.
function fakeStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
}

const DATE = '2026-12-04T10:00:00.000Z';

test('code de transfert : le chronomètre fait l\'aller-retour', () => {
  const avec = { date: DATE, seed: 7, score: 19, total: 20, passed: true, seconds: 300, chrono: 10 };
  const sans = { ...avec, chrono: 0 };
  assert.deepEqual(compactAttempt(avec).length, 7);
  assert.deepEqual(expandAttempt(compactAttempt(avec)), avec);
  assert.deepEqual(expandAttempt(compactAttempt(sans)), sans);
});

test('code de transfert : une tentative sans chronomètre enregistré garde 6 cases', () => {
  const ancienne = { date: DATE, seed: 7, score: 5, total: 6, passed: false, seconds: 60 };
  assert.equal(compactAttempt(ancienne).length, 6);
  assert.deepEqual(expandAttempt(compactAttempt(ancienne)), ancienne);
  assert.equal('chrono' in expandAttempt([1764842400, 1, 2, 3, 1, 4]), false);
});

test('la case « Avec chronomètre » est gardée d\'une visite à l\'autre', () => {
  globalThis.localStorage = fakeStorage();
  assert.equal(loadTimedTests().size, 0);
  setTimedTest('niveau-3/call-fold', true);
  assert.ok(loadTimedTests().has('niveau-3/call-fold'));
  assert.equal(loadTimedTests().has('niveau-1/call-fold'), false);
  setTimedTest('niveau-3/call-fold', false);
  assert.equal(loadTimedTests().size, 0);
  localStorage.setItem('poker.chrono', 'pas du JSON');
  assert.equal(loadTimedTests().size, 0);
});

test('l\'état d\'un test dit si ses réussites étaient chronométrées', () => {
  globalThis.localStorage = fakeStorage();
  const store = createStore('poker.niveau3.test');
  store.addAttempt('call-fold', { date: '2026-12-01T10:00:00.000Z', seed: 1, score: 19, total: 20, passed: true, seconds: 200, chrono: 10 });
  assert.equal(store.status('call-fold').firstChrono, 10);
  store.addAttempt('call-fold', { date: '2026-12-04T10:00:00.000Z', seed: 2, score: 18, total: 20, passed: true, seconds: 400, chrono: 0 });
  const st = store.status('call-fold');
  assert.equal(st.state, 'validated');
  assert.deepEqual([st.firstChrono, st.secondChrono], [10, 0]);
});
