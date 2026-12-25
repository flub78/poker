// Squelette commun des niveaux : onglets, tableau de bord des tests,
// passage d'une épreuve, correction, exercices d'entraînement, outils.
// Appelé par js/app.js avec la définition du niveau (niveau-N/niveau.js) et l'onglet demandé.
//
// startApp({
//   level: 2,                          numéro du niveau
//   storageKey: 'poker.niveau2.v1',    clé localStorage du niveau
//   tests: [...],                      épreuves (modules { id, code, title, competences, rule, create,
//                                        series?, pass?, since? } : plusieurs séries, score additionné jugé
//                                        sur pass ; since 'AAAA-MM-JJ' = test ajouté après coup, facultatif
//                                        pour qui avait déjà validé le niveau (js/validation.js))
//   practices: [...],                  exercices (modules { id, title, competences, summary, settings, create })
//   manual: [{ id, text }],            critères vérifiés à la table (moyennes, durées, volume de jeu) :
//                                        cases à cocher, enregistrées avec leur date
//   aide: { completer(body)? },        onglet Aide-mémoire : l'annexe du cours pour ce niveau (facultatif) ;
//                                        completer ajoute à la page ce que l'annexe ne peut pas montrer
//   testsNote: nœud ou texte affiché sous l'introduction des tests (facultatif)
//   css: 'style.css'                   feuille de style du niveau (facultatif, lue par app.js)
// }, 'exercices')
import { h, clear, formatDate } from './dom.js';
import { rng, newSeed } from './cards.js';
import { CONFIG } from './config.js';
import { createStore, loadTimedTests, setTimedTest } from './storage.js';
import { requirements, levelProgress } from './validation.js';
import { reviewLinks, levelCompetences, competenceNames, renderLevelCours, renderLevelAide } from './cours.js';
import { subLevelsOf, currentSubLevel, setSubLevel, subLevelLabel } from './sous-niveaux.js';

const STATE_LABEL = {
  none: 'Non tenté',
  progress: 'En cours',
  once: 'Validé une fois',
  validated: 'Validé',
};

// Chronomètre d'une réussite, s'il a été enregistré.
const chronoNote = (c) => (c === undefined ? '' : c ? ` (avec chronomètre, ${c} s)` : ' (sans chronomètre)');

function statusLine(st) {
  if (st.state === 'validated') {
    return `Validé le ${formatDate(st.second)}${chronoNote(st.secondChrono)}`
      + (st.firstChrono !== undefined ? ` · 1re réussite${chronoNote(st.firstChrono)}` : '');
  }
  if (st.state === 'once') {
    const ready = new Date() >= new Date(st.nextFrom);
    const first = `1re réussite le ${formatDate(st.first)}${chronoNote(st.firstChrono)}`;
    return ready
      ? `${first} · 2e validation possible dès maintenant`
      : `${first} · 2e validation possible à partir du ${formatDate(st.nextFrom)}`;
  }
  if (st.state === 'progress') return `${st.count} tentative${st.count > 1 ? 's' : ''}, pas encore réussi`;
  return 'Pas encore de tentative';
}

const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

// Dernier onglet ouvert de chaque niveau (ce navigateur) : « Niveau N » y ramène (js/app.js).
const tabKey = (level) => `poker.onglet.niveau-${level}`;
export function savedTab(level) {
  try { return localStorage.getItem(tabKey(level)); } catch { return null; }   // stockage bloqué
}

export function startApp({ level, storageKey, tests, practices, manual = [], aide = null, testsNote = null }, startTab = 'tests', section = null) {
  const store = createStore(storageKey);
  // Tests chronométrés choisis par le joueur (case sur la carte du test), gardés d'une visite à
  // l'autre. Sans case cochée, pas de chronomètre : une réponse juste compte, quel que soit le temps.
  const chronoKey = (ex) => `niveau-${level}/${ex.id}`;
  const base = `#niveau-${level}`;
  const main = document.getElementById('app');

  // ---------- onglets ----------

  const TABS = [
    { id: 'cours', label: 'Cours', hash: `${base}/cours`, view: coursView },
    { id: 'tests', label: 'Tests', hash: `${base}/tests`, view: dashboard },
    { id: 'exercices', label: 'Exercices', hash: `${base}/exercices`, view: exercisesHome },
    { id: 'reflexes', label: 'Réflexes', hash: `${base}/reflexes`, view: reflexesView },
    ...(aide ? [{ id: 'aide', label: 'Aide-mémoire', hash: `${base}/aide`, view: aideView }] : []),
  ];

  function tabs(active) {
    return h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Rubriques' },
      TABS.map((t) => h('button', {
        type: 'button', class: 'tab', role: 'tab', id: `tab-${t.id}`,
        'aria-selected': active === t.id ? 'true' : 'false',
        onclick: () => { if (active !== t.id) t.view(); },
      }, t.label)));
  }

  // replaceState ne déclenche pas hashchange : on change d'onglet sans recharger le niveau.
  function setHash(hash) {
    if (location.hash !== hash) history.replaceState(null, '', hash);
    const tab = hash.slice(base.length + 1).split('/')[0] || 'tests';
    try { localStorage.setItem(tabKey(level), tab); } catch { /* stockage bloqué */ }
  }

  // Aide-mémoire : ce qu'il faut faire dans chaque situation, sans explication (annexe du cours).
  function aideView() {
    clear(main);
    setHash(`${base}/aide`);
    const body = h('div', {});
    main.append(tabs('aide'), body);
    if (renderLevelAide(body, level)) {
      aide.completer?.(body);
      body.append(h('div', { class: 'practice-actions no-print' },
        h('button', { type: 'button', class: 'btn secondary', onclick: () => window.print() }, 'Imprimer l\'aide-mémoire')));
    } else {
      body.append(h('p', { class: 'form-message' }, 'L\'aide-mémoire de ce niveau n\'a pas pu être chargé.'));
    }
    window.scrollTo(0, 0);
  }

  // Cours : la page du cours de ce niveau (js/cours.js), dans les onglets du niveau.
  // sectionId : section à afficher (adresse #niveau-N/cours/<section>, ou #cours/niveau-N/<section>).
  function coursView(sectionId = null) {
    clear(main);
    setHash(`${base}/cours`);
    const body = h('div', {});
    main.append(tabs('cours'), body);
    if (!renderLevelCours(body, level, typeof sectionId === 'string' ? sectionId : null)) {
      body.append(h('p', { class: 'form-message' }, 'Le cours de ce niveau n\'a pas pu être chargé.'));
      window.scrollTo(0, 0);
    }
  }

  // Réflexes : questions courtes en répétition espacée (reflexes/reflexes.js, chargé à la demande).
  function reflexesView() {
    clear(main);
    setHash(`${base}/reflexes`);
    const body = h('div', {});
    main.append(...[tabs('reflexes'), subLevelBar(reflexesView), body].filter(Boolean));
    import('../reflexes/reflexes.js')
      .then((m) => { if (body.isConnected) m.renderReflexes(body, level, currentSubLevel(level)?.step ?? null); })
      .catch((err) => body.append(h('p', { class: 'form-message' }, `Impossible de charger les Réflexes : ${err.message}`)));
  }

  // Choix du sous-niveau (js/sous-niveaux.js), pour un niveau découpé en étapes : en tête des
  // exercices et des Réflexes ; le simulateur lit le même choix. refresh : vue à redessiner.
  function subLevelBar(refresh) {
    const list = subLevelsOf(level);
    if (!list) return null;
    const cur = currentSubLevel(level);
    return h('section', { class: 'sublevel-bar' },
      h('label', { class: 'setting' }, 'Sous-niveau',
        h('select', { onchange: (e) => { setSubLevel(level, e.target.value); refresh(); } },
          list.map((s) => h('option', { value: s.code, selected: s.code === cur.code }, subLevelLabel(s))))),
      h('p', { class: 'meta' }, `Exercices, Réflexes et simulateur suivent la stratégie de l'étape ${cur.step} du cours `,
        `(« Pour retenir la grille »), en reprenant les étapes précédentes. Passez à la suivante après 18 sur 20 à « Quelle décision ? ».`));
  }

  // Bouton vers le simulateur (index.html#simulateur), en tête des onglets Tests et Exercices.
  function simInvite() {
    return h('section', { class: 'sim-invite' },
      h('p', {}, h('strong', {}, 'Mettre le cours en pratique : '),
        'une table à 6 contre des bots qui appliquent les règles du cours, avec un indice à la demande.'),
      h('a', { class: 'btn', href: '#simulateur' }, 'Jouer à la table'));
  }

  // ---------- tableau de bord ----------

  function dashboard() {
    clear(main);
    setHash(`${base}/tests`);
    const reqs = requirements(tests, (id, t) => store.status(id, t));
    const { done, total, ok } = levelProgress(reqs);
    const checked = manual.filter((m) => store.manualDate(m.id)).length;
    const levelOk = ok && checked === manual.length;
    const progress = [
      total ? `${plural(done, 'test')} validé${done > 1 ? 's' : ''} sur ${total}` : null,
      manual.length ? `${plural(checked, 'critère')} coché${checked > 1 ? 's' : ''} sur ${manual.length}` : null,
    ].filter(Boolean).join(' · ');

    main.append(
      tabs('tests'),
      h('section', { class: 'intro' },
        tests.length ? h('p', {}, `Ces tests vérifient les compétences du niveau ${level}. Chaque test est validé après `,
          h('strong', {}, `deux réussites à au moins ${CONFIG.minDaysBetween} jours d'écart`),
          '. Les questions changent à chaque essai.') : null,
        testsNote ? h('p', {}, testsNote) : null,
        // Prénom, sauvegarde, transfert, effacement : page Profil (bouton à droite des niveaux).
        h('p', { class: 'meta' }, store.getPlayer() ? `Joueur : ${store.getPlayer()} · ` : '',
          h('a', { href: '#profil' }, store.getPlayer() ? 'Profil' : 'Indiquez votre prénom dans le Profil'),
          ' (sauvegarde, changement d\'appareil)')),
      simInvite(),
      h('section', { class: `level-status ${levelOk ? 'ok' : ''}` },
        levelOk
          ? h('p', {}, h('strong', {}, `Niveau ${level} validé.`), ` Reportez la date dans votre carnet.`)
          : h('p', {}, h('strong', {}, `${progress}.`), ' Le niveau est validé quand tout l\'est.')),
      h('ul', { class: 'test-list' }, reqs.map(({ test: ex, status: st, required }) => {
        return h('li', { class: 'test-card' },
          h('div', { class: 'test-head' },
            h('span', { class: 'test-code' }, ex.code),
            h('span', { class: `chip ${st.state}` }, STATE_LABEL[st.state])),
          h('h2', {}, ex.title),
          h('p', { class: 'meta' }, `Compétences ${ex.competences} · Réussite : ${ex.rule}`),
          h('p', { class: 'meta' }, statusLine(st)),
          required ? null : h('p', { class: 'meta' }, h('strong', {}, 'Facultatif pour vous'),
            ` : test ajouté le ${formatDate(`${ex.since}T00:00:00`)}, après la validation de votre niveau. Il ne compte pas dans le bilan.`),
          reviewLinks(ex.competences),
          ex.limit ? h('label', { class: 'manual-item chrono-choice' },
            h('input', { type: 'checkbox', checked: loadTimedTests().has(chronoKey(ex)), onchange: (e) => setTimedTest(chronoKey(ex), e.target.checked) }),
            h('span', {}, `Avec chronomètre : ${ex.limit} secondes par question, une réponse plus lente compte faux.`)) : null,
          h('button', { type: 'button', class: 'btn', onclick: () => run(ex) },
            st.state === 'none' ? 'Commencer' : 'Refaire le test'));
      })),
      ...(manual.length ? [manualSection()] : []),   // append (natif) écrirait « null » en texte
    );
  }

  // Critères du cours qui portent sur le jeu réel : le joueur les coche lui-même.
  function manualSection() {
    return h('section', { class: 'block manual' },
      h('h2', {}, 'À vérifier à la table'),
      h('p', { class: 'meta' }, 'Ces critères portent sur votre jeu réel (résultats, durée, volume de mains) : ',
        'l\'application ne peut pas les mesurer. Cochez-les quand ils sont remplis.'),
      h('ul', { class: 'manual-list' }, manual.map((m) => {
        const date = store.manualDate(m.id);
        return h('li', {},
          h('label', { class: 'manual-item' },
            h('input', { type: 'checkbox', checked: Boolean(date), onchange: (e) => { store.setManual(m.id, e.target.checked); dashboard(); } }),
            h('span', {}, m.text, date ? h('span', { class: 'meta' }, ` · coché le ${formatDate(date)}`) : null)));
      })));
  }

  // ---------- exercices d'entraînement ----------

  function exercisesHome() {
    clear(main);
    setHash(`${base}/exercices`);
    main.append(
      tabs('exercices'),
      ...[subLevelBar(exercisesHome)].filter(Boolean),
      h('section', { class: 'intro' },
        h('p', {}, 'Entraînez-vous autant que vous voulez avant de passer les tests. ',
          'La correction est immédiate et ', h('strong', {}, 'rien n\'est enregistré'), '.')),
      simInvite(),
      ...[levelCompetences(level)].filter(Boolean),
      h('ul', { class: 'test-list' }, practices.map((px) => h('li', { class: 'test-card' },
        h('div', { class: 'test-head' }, h('span', { class: 'test-code' }, competenceNames(px.competences) || `Compétences ${px.competences}`)),
        h('h2', {}, px.title),
        h('p', { class: 'meta' }, px.summary),
        reviewLinks(px.competences),
        h('button', { type: 'button', class: 'btn', onclick: () => practice(px) }, 'S\'entraîner')))),
    );
  }

  function practice(px, settings = Object.fromEntries(px.settings.map((s) => [s.id, s.default]))) {
    clear(main);
    window.scrollTo(0, 0);
    let done = 0;
    let good = 0;
    const counter = h('p', { class: 'counter', 'aria-live': 'polite' });
    const update = () => {
      counter.textContent = done
        ? `Depuis le début : ${good} réussite${good > 1 ? 's' : ''} sur ${done}.`
        : 'Aucune réponse pour l\'instant.';
    };
    update();

    const body = h('div', { class: 'exercise-body' });
    main.append(
      h('div', { class: 'exercise-head' },
        h('button', { type: 'button', class: 'link-btn', onclick: exercisesHome }, '← Exercices'),
        h('h2', {}, px.title),
        h('p', { class: 'meta' }, `${competenceNames(px.competences) || `Compétences ${px.competences}`} · ${px.summary}`),
        reviewLinks(px.competences)),
      ...[subLevelBar(() => practice(px, settings))].filter(Boolean),
      h('div', { class: 'settings' }, px.settings.map((s) => h('label', { class: 'setting' }, s.label,
        h('select', { onchange: (e) => practice(px, { ...settings, [s.id]: e.target.value }) },
          s.options.map((o) => h('option', { value: o.value, selected: settings[s.id] === o.value }, o.label)))))),
      counter,
      body,
    );
    const sub = currentSubLevel(level);
    const instance = px.create(rng(newSeed()), sub ? { ...settings, step: sub.step } : settings, (ok) => {
      done++;
      if (ok) good++;
      update();
    });
    instance.render(body);
  }

  // ---------- passage d'un test ----------

  // Un test peut se passer en plusieurs séries (ex.series, défaut 1) de 10 questions au plus,
  // chacune avec des données différentes ; le score est alors additionné et jugé sur ex.pass.
  // Une seule graine pour toutes les séries : la tentative reste reproductible.
  function run(ex) {
    const chrono = Boolean(ex.limit) && loadTimedTests().has(chronoKey(ex));
    const seed = newSeed();
    const rand = rng(seed);
    const count = ex.series || 1;
    const done = [];
    const started = Date.now();

    function serie(k) {
      const instance = ex.create(rand, { serie: k, series: count, timed: chrono });
      clear(main);
      window.scrollTo(0, 0);
      const message = h('p', { class: 'form-message', role: 'alert' });
      const body = h('div', { class: 'exercise-body' });
      const last = k === count;
      main.append(
        h('div', { class: 'exercise-head' },
          h('button', { type: 'button', class: 'link-btn', onclick: () => { if (confirm('Abandonner ce test ? Il ne sera pas enregistré.')) dashboard(); } }, '← Retour'),
          h('h2', {}, `${ex.code} · ${ex.title}`),
          h('p', { class: 'meta' }, `Réussite : ${ex.rule}`),
          ex.limit ? h('p', { class: 'meta' }, chrono ? `Chronomètre activé : ${ex.limit} secondes par question.` : 'Sans chronomètre : prenez le temps qu\'il faut.') : null,
          count > 1 ? h('p', { class: 'serie-badge' }, `Série ${k} sur ${count}`, h('span', { class: 'meta' }, ' · chaque série a des données différentes')) : null),
        body,
        h('div', { class: 'submit-bar' },
          message,
          h('button', {
            type: 'button', class: 'btn primary',
            onclick: () => {
              const missing = instance.missing();
              if (missing) { message.textContent = missing; return; }
              done.push(instance);
              if (last) finish(ex, done, seed, started, chrono); else serie(k + 1);
            },
          }, last ? 'Valider mes réponses' : `Valider et passer à la série ${k + 1}`)),
      );
      instance.render(body);
    }
    serie(1);
  }

  function finish(ex, instances, seed, started, chrono) {
    const grades = instances.map((x) => x.grade());
    const result = grades.length === 1 ? grades[0] : {
      score: grades.reduce((s, g) => s + g.score, 0),
      total: grades.reduce((s, g) => s + g.total, 0),
      items: grades.flatMap((g, k) => g.items.map((it) => ({ ...it, title: `Série ${k + 1} · ${it.title}` }))),
    };
    if (grades.length > 1) result.passed = result.score >= ex.pass;
    const attempt = {
      date: new Date().toISOString(),
      seed,
      score: result.score,
      total: result.total,
      passed: result.passed,
      seconds: Math.round((Date.now() - started) / 1000),
      // Test qui propose un chronomètre : secondes par question si le joueur l'a activé, sinon 0.
      ...(ex.limit ? { chrono: chrono ? ex.limit : 0 } : {}),
    };
    const saved = store.addAttempt(ex.id, attempt);
    const st = store.status(ex.id, ex);

    clear(main);
    window.scrollTo(0, 0);
    const verdict = result.passed
      ? (st.state === 'validated' ? 'Réussi : ce test est maintenant validé.' : `Réussi. Repassez-le à partir du ${formatDate(st.nextFrom)} pour le valider définitivement.`)
      : 'Pas encore : relisez la correction, refaites les exercices de la compétence, puis retentez.';

    main.append(
      h('div', { class: 'exercise-head' },
        h('h2', {}, `${ex.code} · ${ex.title}`)),
      h('section', { class: `result ${result.passed ? 'ok' : 'ko'}` },
        h('p', { class: 'score' }, `${result.score} / ${result.total}`),
        h('p', {}, verdict),
        h('p', { class: 'meta' }, `Durée : ${Math.floor(attempt.seconds / 60)} min ${attempt.seconds % 60} s`,
          ex.limit ? (chrono ? ` · avec chronomètre (${ex.limit} s par question)` : ' · sans chronomètre') : ''),
        saved ? null : h('p', { class: 'meta' }, 'Attention : votre navigateur bloque l\'enregistrement, ce résultat ne sera pas conservé.'),
        reviewLinks(ex.competences)),
      h('section', { class: 'block' },
        h('h3', {}, 'Correction'),
        h('ol', { class: 'review' }, result.items.map((it) => h('li', { class: it.ok ? 'ok' : 'ko' },
          h('div', { class: 'review-title' }, h('span', { class: 'mark', 'aria-label': it.ok ? 'juste' : 'faux' }, it.ok ? '✓' : '✗'), it.title),
          h('div', { class: 'review-body' }, it.body))))),
      h('div', { class: 'submit-bar' },
        h('button', { type: 'button', class: 'btn secondary', onclick: () => run(ex) }, 'Refaire ce test'),
        h('button', { type: 'button', class: 'btn primary', onclick: dashboard }, 'Retour au tableau de bord')),
    );
  }

  const start = TABS.find((t) => t.id === startTab) || TABS.find((t) => t.id === 'tests');
  if (start.id === 'cours') coursView(section); else start.view();
}
