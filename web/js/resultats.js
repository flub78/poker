// Tous les résultats du joueur dans ce navigateur, pour tous les niveaux à la fois : les lire en une
// sauvegarde complète (format du fichier exporté, voir fusion.js) et y ajouter une sauvegarde reçue.
// Servent à la page Profil (fichier, code de transfert) et à la synchronisation (synchro.js).
// L'ajout passe par les fusions de chaque magasin : rien de local n'est jamais retiré.
import { LEVELS } from './config.js';
import { createStore, mergeData, getPlayerName, setPlayerName } from './storage.js';
import { loadParties, mergeParties } from '../simulateur/historique.js';
import { loadAll as loadReflexes, mergeAll as mergeReflexes } from '../reflexes/stockage.js';
import { loadChoices, mergeStoredChoices } from './sous-niveaux.js';
import { FILE_FORMAT } from './fusion.js';

// Niveaux prêts : numéro, titre, définition (niveau-N/niveau.js) et magasin de résultats.
export async function levels() {
  const out = [];
  for (const l of LEVELS.filter((x) => x.ready)) {
    try {
      const def = (await import(`../niveau-${l.n}/niveau.js`)).default;
      out.push({ n: l.n, title: l.title, def, store: createStore(def.storageKey) });
    } catch { /* niveau illisible : ignoré */ }
  }
  return out;
}

// Fusionne { niveau: données } dans les résultats locaux ; apply = false : simple simulation.
// Renvoie { rows: [{ n, received, added }], ignored: [niveaux inconnus ici] }.
export async function mergeLevels(byLevel, apply) {
  const known = await levels();
  const ignored = Object.keys(byLevel).filter((n) => !known.some((l) => String(l.n) === String(n)));
  const rows = [];
  for (const lvl of known) {
    const incoming = byLevel[lvl.n];
    if (!incoming) continue;
    const received = Object.values(incoming.tests || {}).reduce((s, t) => s + (t.attempts?.length || 0), 0)
      + Object.keys(incoming.manual || {}).length;
    let added;
    if (apply) {
      added = lvl.store.merge(incoming);
      if (added === false) throw new Error('le navigateur bloque l\'enregistrement (navigation privée ?)');
    } else {
      added = mergeData(lvl.store.exportData(), incoming).added;
    }
    rows.push({ n: lvl.n, received, added });
  }
  return { rows, ignored };
}

// Sauvegarde complète de ce navigateur.
export async function collectSave() {
  const niveaux = {};
  for (const lvl of await levels()) niveaux[lvl.n] = lvl.store.exportData();
  return { format: FILE_FORMAT, version: 1, joueur: getPlayerName(), niveaux, simulateur: loadParties(), reflexes: loadReflexes(), sousNiveaux: loadChoices() };
}

// Ajoute une sauvegarde à ce navigateur. Renvoie { added, suites, rows } : added compte les
// tentatives, critères et parties ajoutés ; suites, les suites des Réflexes reçues.
export async function applySave(save) {
  const done = await mergeLevels(save.niveaux || {}, true);
  let changedName = false;
  if (!getPlayerName() && save.joueur) changedName = setPlayerName(save.joueur);
  const parties = mergeParties(save.simulateur || []);
  const suites = save.reflexes ? mergeReflexes(save.reflexes) : 0;
  mergeStoredChoices(save.sousNiveaux);
  if (parties === false || suites === false) throw new Error('le navigateur bloque l\'enregistrement (navigation privée ?)');
  if (changedName) window.dispatchEvent(new Event('profil-change'));
  return { added: done.rows.reduce((s, r) => s + r.added, 0) + parties, suites, rows: done.rows };
}
