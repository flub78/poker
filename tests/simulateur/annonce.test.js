// Règle à reconnaître avant d'agir (web/simulateur/annonce.js) et situations de l'exercice
// « Quelle règle ? » (web/simulateur/situations.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RULES, rulesFor, acceptedRules, judgeAnnonce, diagnose, summarizeAnnonces } from '../../web/simulateur/annonce.js';
import { drawSituation, judgeSituation } from '../../web/simulateur/situations.js';
import { decider } from '../../web/simulateur/bots.js';
import { legalActions } from '../../web/simulateur/moteur/table.js';
import { newGame, startHand, playBot, play, humanToAct, HUMAN } from '../../web/simulateur/partie.js';
import { evaluateGame, annonceComments } from '../../web/simulateur/evaluation.js';
import { rng } from '../../web/js/cards.js';

const advice = (facts, type = 'call', raisons = [], level = 3) => ({ facts, action: { type }, raisons, level });
const post = (cls, more = {}) => ({ street: 'flop', cls, faced: false, ...more });

test('règles proposées selon le niveau et le moment', () => {
  assert.deepEqual(rulesFor(1, 'preflop').map((r) => r.id), ['liste', 'relance', 'surrelance']);
  assert.deepEqual(rulesFor(2, 'river').map((r) => r.id), ['valeur', 'prudence', 'rien']);
  assert.deepEqual(rulesFor(3, 'flop').map((r) => r.id), ['valeur', 'prudence', 'rien', 'tirage']);
  assert.equal(rulesFor(4, 'preflop').length, 4);
  assert.deepEqual(rulesFor(4, 'flop'), []);
});

test('avant le flop : le nombre de relances donne la règle', () => {
  const pre = (type, raisons) => acceptedRules(advice({ street: 'preflop', sit: { type } }, 'fold', raisons));
  assert.deepEqual(pre('open'), ['liste']);
  assert.deepEqual(pre('bb'), ['liste']);
  assert.deepEqual(pre('vsRaise'), ['relance']);
  for (const t of ['vs3bet', 'squeeze', 'vs4bet']) assert.deepEqual(pre(t), ['surrelance']);
  assert.deepEqual(pre('vsRaise', [{ code: 'C3.4', texte: '' }]), ['brelan']);
});

test('après le flop : force de la main, mise adverse et tirage', () => {
  assert.deepEqual(acceptedRules(advice(post('forte', { faced: true }))), ['valeur']);
  assert.deepEqual(acceptedRules(advice(post('top'))), ['valeur']);
  assert.deepEqual(acceptedRules(advice(post('top', { faced: true }))), ['prudence']);
  assert.deepEqual(acceptedRules(advice(post('paire'))), ['rien']);
  assert.deepEqual(acceptedRules(advice(post('rien', { faced: true, outs: 9 }))), ['tirage']);
  assert.deepEqual(acceptedRules(advice(post('rien', { faced: true, outs: 9 }), 'fold')), ['tirage']);
  assert.deepEqual(acceptedRules(advice(post('paire', { faced: true, outs: 2 }), 'fold')), ['tirage', 'rien']);
  assert.deepEqual(acceptedRules(advice(post('rien'), 'check', [], 4)), []);
  assert.equal(judgeAnnonce('rien', advice(post('rien'), 'check', [], 4)), null);
});

test('diagnostic et bilan : règle non reconnue ou mal appliquée', () => {
  assert.equal(diagnose(true, false), 'mal appliquée');
  assert.equal(diagnose(false, true), 'chance');
  const d = (ok, verdict, mentor) => ({ annonce: { ok, regle: 'tirage' }, verdict, mentor });
  const a = summarizeAnnonces([d(true, 'conforme'), d(true, 'erreur'), d(true, 'conforme', 'repris'), d(false, 'défendable'), d(false, 'erreur'), { annonce: null, verdict: 'erreur' }]);
  assert.equal(a.total, 5);
  assert.equal(a.recognized, 3);
  assert.deepEqual(a.counts, { juste: 1, 'mal appliquée': 2, chance: 1, 'mauvaise règle': 1 });
  assert.deepEqual(a.missed, [{ id: 'tirage', count: 2 }]);
  assert.match(annonceComments(a).join(' '), /3 fois sur 5/);
  assert.equal(summarizeAnnonces([{ annonce: null }]), null);
});

test('situations : toutes les règles du niveau sortent, et le corrigé est jugé juste', () => {
  for (const [level, step] of [[2, null], [2, 0], [3, null]]) {
    const rand = rng(11 + level);
    const seen = new Map();
    for (let i = 0; i < 80; i++) {
      const q = drawSituation(rand, { level, step });
      seen.set(q.rule, (seen.get(q.rule) || 0) + 1);
      assert.equal(q.hand.toAct, q.seat);
      const offered = rulesFor(level, q.hand.street).map((r) => r.id);
      assert.ok(offered.includes(q.rule));
      const best = decider(q.hand, q.seat, level, step).action.type;
      const r = judgeSituation(q, { regle: q.rule, action: best });
      assert.ok(r.ruleOk && r.moveOk, `${q.rule} ${best}`);
      const legal = legalActions(q.hand);
      for (const action of [legal.check ? 'check' : 'fold', legal.call && 'call', legal.raise && 'raise'].filter(Boolean)) judgeSituation(q, { regle: 'x', action });
    }
    const expected = RULES.filter((r) => r.from <= level).map((r) => r.id);
    assert.deepEqual([...seen.keys()].sort(), expected.sort());
  }
});

test('partie : l\'annonce est jugée et entre dans l\'évaluation', () => {
  const g = newGame({ seed: 5, humanLevel: 3 });
  for (let i = 0; i < 15; i++) {
    startHand(g);
    while (!g.hand.done) {
      if (!humanToAct(g)) { playBot(g); continue; }
      const adv = decider(g.hand, HUMAN, 3);
      play(g, adv.action, { annonce: acceptedRules(adv)[0] });
    }
  }
  const ev = evaluateGame(g);
  assert.ok(ev.annonces.total >= 15);
  assert.equal(ev.annonces.recognized, ev.annonces.total);
  assert.equal(ev.annonces.counts.juste, ev.annonces.total);
  assert.equal(g.decisions.find((d) => d.seat !== HUMAN).annonce, null);
});
