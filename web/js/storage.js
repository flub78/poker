// Historique des tentatives, conservé dans le navigateur (localStorage).
// Règle : un test est validé après deux réussites séparées d'au moins
// CONFIG.minDaysBetween jours calendaires.
// createStore(clé) renvoie le magasin d'un niveau : chaque niveau a sa propre clé.
import { CONFIG } from './config.js';

// manual : critères du cours vérifiés à la table, cochés par le joueur ({ id: date ISO }).
const EMPTY = () => ({ version: 1, player: '', tests: {}, manual: {} });

// Prénom du joueur : un seul pour tout le site (page Profil). Avant, chaque niveau avait le sien
// (champ player de ses données) : s'il n'y a pas encore de prénom global, on reprend celui-là.
const PLAYER_KEY = 'poker.joueur';

export function getPlayerName() {
  try {
    const name = localStorage.getItem(PLAYER_KEY);
    if (name !== null) return name;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (/^poker\.niveau\d+\./.test(key)) {
        const old = JSON.parse(localStorage.getItem(key) || '{}').player;
        if (old) return old;
      }
    }
  } catch { /* stockage bloqué */ }
  return '';
}

export function setPlayerName(name) {
  try {
    localStorage.setItem(PLAYER_KEY, name.trim());
    return true;
  } catch {
    return false;
  }
}

// Tests que le joueur passe avec chronomètre (case sur la carte du test) : préférence gardée
// d'une visite à l'autre, pour tous les niveaux. Clés « niveau-N/test ».
const CHRONO_KEY = 'poker.chrono';

export function loadTimedTests() {
  try {
    const list = JSON.parse(localStorage.getItem(CHRONO_KEY) || '[]');
    return new Set(Array.isArray(list) ? list.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

export function setTimedTest(key, on) {
  const set = loadTimedTests();
  if (on) set.add(key); else set.delete(key);
  try { localStorage.setItem(CHRONO_KEY, JSON.stringify([...set])); return true; } catch { return false; }
}

// Tentative en tableau compact (code de transfert, profil.js) :
// [secondes depuis 1970, graine, score, total, réussi 0/1, durée en s, chronomètre en s].
// Le chronomètre (7e case) n'existe que pour un test qui le propose : 0 sans, 10 avec 10 s par
// question. Absent des tentatives plus anciennes ; une ancienne version ignore cette case.
export const compactAttempt = (a) => {
  const row = [Math.floor(Date.parse(a.date) / 1000), a.seed, a.score, a.total, a.passed ? 1 : 0, a.seconds ?? 0];
  if (Number.isFinite(a.chrono)) row.push(a.chrono);
  return row;
};
export const expandAttempt = ([t, seed, score, total, passed, seconds, chrono]) => ({
  date: new Date(t * 1000).toISOString(), seed, score, total, passed: passed === 1, seconds,
  ...(Number.isFinite(chrono) ? { chrono } : {}),
});

const dayIndex = (iso) => {
  const d = new Date(iso);
  return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
};

export function addDays(iso, n) {
  const d = new Date(iso);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

// Identité d'une tentative : sa seconde et sa graine. Une tentative n'est jamais modifiée, donc
// fusionner deux historiques revient à les réunir sans doublon (code de transfert, import).
const attemptKey = (a) => `${Math.floor(Date.parse(a.date) / 1000)}|${a.seed}`;

// Fusionne incoming dans base (deux données de niveau { version, player, tests, manual }).
// Renvoie { data, added } : added compte les tentatives et les critères cochés ajoutés ; base
// n'est pas modifié. Un critère coché des deux côtés garde la date la plus ancienne.
// (Le prénom est global : getPlayerName.)
export function mergeData(base, incoming) {
  const data = { ...EMPTY(), ...base, tests: { ...base.tests }, manual: { ...(base.manual || {}) } };
  let added = 0;
  for (const [id, date] of Object.entries(incoming.manual || {})) {
    if (!date) continue;
    if (!data.manual[id]) { data.manual[id] = date; added++; } else if (date < data.manual[id]) data.manual[id] = date;
  }
  for (const [testId, t] of Object.entries(incoming.tests || {})) {
    const mine = data.tests[testId]?.attempts || [];
    const seen = new Set(mine.map(attemptKey));
    const fresh = (t.attempts || []).filter((a) => a && a.date && !seen.has(attemptKey(a)) && seen.add(attemptKey(a)));
    if (!fresh.length) continue;
    added += fresh.length;
    data.tests[testId] = { ...data.tests[testId], attempts: [...mine, ...fresh].sort((a, b) => a.date.localeCompare(b.date)) };
  }
  return { data, added };
}

export function createStore(storageKey) {
  function read() {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? { ...EMPTY(), ...JSON.parse(raw) } : EMPTY();
    } catch {
      return EMPTY();
    }
  }

  function write(data) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      return true;
    } catch {
      return false;          // navigation privée ou stockage bloqué : le test reste utilisable
    }
  }

  const attempts = (testId) => read().tests[testId]?.attempts || [];

  return {
    getPlayer: getPlayerName,
    setPlayer: setPlayerName,

    attempts,

    addAttempt(testId, attempt) {
      const data = read();
      data.tests[testId] = data.tests[testId] || { attempts: [] };
      data.tests[testId].attempts.push(attempt);
      return write(data);
    },

    // État d'un test : 'none' | 'progress' | 'once' | 'validated'
    // pass (facultatif) : seuil actuel du test. Une tentative enregistrée quand le seuil était plus
    // haut est rejugée d'après son score ; une réussite acquise n'est jamais retirée.
    status(testId, { pass } = {}) {
      const list = attempts(testId);
      if (!list.length) return { state: 'none', count: 0 };
      const passed = list.filter((a) => a.passed || (pass > 0 && a.score >= pass)).sort((a, b) => a.date.localeCompare(b.date));
      if (!passed.length) return { state: 'progress', count: list.length };
      const first = passed[0];
      const second = passed.find((a) => dayIndex(a.date) - dayIndex(first.date) >= CONFIG.minDaysBetween);
      // firstChrono, secondChrono : chronomètre de ces réussites (undefined : non enregistré).
      if (second) {
        return { state: 'validated', count: list.length, first: first.date, second: second.date,
          firstChrono: first.chrono, secondChrono: second.chrono };
      }
      return {
        state: 'once', count: list.length, first: first.date, firstChrono: first.chrono,
        nextFrom: addDays(first.date, CONFIG.minDaysBetween),
      };
    },

    exportData: () => read(),

    // Critère vérifié à la table : date où il a été coché, ou null.
    manualDate: (id) => read().manual?.[id] || null,

    setManual(id, checked) {
      const data = read();
      data.manual = { ...(data.manual || {}) };
      if (checked) data.manual[id] = new Date().toISOString(); else delete data.manual[id];
      return write(data);
    },

    exportJSON: () => JSON.stringify(read(), null, 2),

    // Ajoute les tentatives de incoming qui manquent ; renvoie leur nombre (false si l'écriture échoue).
    merge(incoming) {
      const { data, added } = mergeData(read(), incoming);
      if (!added) return 0;
      return write(data) ? added : false;
    },

    // Import d'un fichier exporté : fusion, pas remplacement (les tentatives locales restent).
    importJSON(text) {
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || typeof data.tests !== 'object') {
        throw new Error('Fichier non reconnu.');
      }
      const added = this.merge(data);
      if (added === false) throw new Error('le navigateur bloque l\'enregistrement.');
      return added;
    },

    reset() {
      write(EMPTY());
    },
  };
}
