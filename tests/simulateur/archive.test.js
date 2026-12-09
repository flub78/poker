// Mains enregistrées dans l'historique (web/simulateur/archive.js, historique.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame, startHand, replayHand, playBot, play, humanToAct, HUMAN } from '../../web/simulateur/partie.js';
import { archiveHands, rebuildHand, yourMoves, encodeActions, decodeActions } from '../../web/simulateur/archive.js';
import { trim, MAX_DETAIL } from '../../web/simulateur/historique.js';
import { legalActions } from '../../web/simulateur/moteur/table.js';

const calling = (g) => (legalActions(g.hand).check ? { type: 'check' } : { type: 'call' });
function playGame(g, n) {
  for (let i = 0; i < n; i++) {
    startHand(g);
    while (!g.hand.done) { if (humanToAct(g)) play(g, calling(g)); else playBot(g); }
  }
  return g;
}

test('actions en texte : aller-retour', () => {
  const a = [{ type: 'raise', to: 5 }, { type: 'fold' }, { type: 'call' }, { type: 'check' }];
  assert.equal(encodeActions(a.map((x) => ({ ...x }))), 'r5 f c x');
  assert.deepEqual(decodeActions('r5 f c x'), a);
  assert.deepEqual(decodeActions(''), []);
});

for (const keepStacks of [false, true]) {
  test(`chaque main se reconstruit à l'identique (tapis ${keepStacks ? 'conservés' : 'fixes'})`, () => {
    const g = playGame(newGame({ seed: 11, humanLevel: 3, keepStacks }), 30);
    const party = JSON.parse(JSON.stringify(archiveHands(g, HUMAN)));       // comme dans le stockage
    assert.equal(party.mains.length, 30);
    assert.equal(party.joueurs.length, 6);
    for (const m of party.mains) {
      const orig = g.finished.find((f) => f.hand.no === m.no).hand;
      const hand = rebuildHand(party, m);
      assert.deepEqual(hand.board, orig.board);
      assert.deepEqual(hand.seats.map((s) => s.hole), orig.seats.map((s) => s.hole));
      assert.deepEqual(hand.history, orig.history);
      assert.deepEqual(hand.result.net, orig.result.net);
      assert.deepEqual(hand.rebuys, orig.rebuys ?? []);
    }
  });
}

test('vos verdicts et les avis du mentor sur vos coups non conformes', () => {
  const g = playGame(newGame({ seed: 7, humanLevel: 2 }), 20);
  const party = archiveHands(g, HUMAN);
  const mine = g.decisions.filter((d) => d.seat === HUMAN);
  const moves = party.mains.flatMap(yourMoves);
  assert.equal(moves.length, mine.length);
  assert.deepEqual(moves.map((x) => x.verdict), mine.map((d) => d.verdict));
  const bad = moves.filter((x) => x.verdict !== 'conforme');
  assert.ok(bad.length > 0 && bad.every((x) => x.conseil && Array.isArray(x.why)));
  assert.ok(moves.filter((x) => x.verdict === 'conforme').every((x) => !x.conseil));
});

test('une main rejouée n\'est pas enregistrée', () => {
  const g = playGame(newGame({ seed: 7 }), 3);
  replayHand(g, 2);
  while (!g.hand.done) { if (humanToAct(g)) play(g, calling(g)); else playBot(g); }
  assert.deepEqual(archiveHands(g, HUMAN).mains.map((m) => m.no), [1, 2, 3]);
});

test('historique : les mains des seules MAX_DETAIL dernières parties sont gardées', () => {
  const list = Array.from({ length: MAX_DETAIL + 3 }, (_, i) => ({
    date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString(), seed: i, bb: 2, stack: 200, joueurs: [], mains: [{ no: 1 }],
  }));
  const kept = trim(list);
  assert.equal(kept.length, MAX_DETAIL + 3);
  assert.equal(kept.filter((p) => p.mains).length, MAX_DETAIL);
  assert.ok(!kept[0].mains && !kept[0].joueurs && kept.at(-1).mains);
  assert.equal(trim(list, 0).filter((p) => p.mains).length, 0);
});
