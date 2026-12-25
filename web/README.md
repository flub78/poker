# Application d'entraînement

Une seule page web (HTML, CSS, JavaScript sans dépendance ni compilation) pour tous les niveaux du programme d'initiation au poker. Chaque niveau a sa page du cours (onglet Cours), ses tests de passage, ses exercices d'entraînement et, au besoin, ses propres onglets. Le contenu de chaque niveau est décrit dans son README : niveaux [1](niveau-1/README.md), [2](niveau-2/README.md), [3](niveau-3/README.md), [4](niveau-4/README.md), [5](niveau-5/README.md), [6](niveau-6/README.md).

## Adresses

Tout passe par `index.html` ; la partie après `#` choisit le niveau et l'onglet.

| Adresse | Affiche |
| --- | --- |
| `index.html` | le dernier niveau ouvert dans ce navigateur (sinon le niveau 1) |
| `index.html#niveau-2` | le niveau 2, sur le dernier onglet ouvert dans ce navigateur (Tests la première fois) |
| `index.html#niveau-2/tests` | l'onglet Tests du niveau 2 |
| `index.html#niveau-2/cours` | l'onglet Cours du niveau 2 : sa page du cours, sans quitter le niveau |
| `index.html#cours/niveau-2` | la page du cours du niveau 2 : ouvre l'onglet Cours du niveau (`#niveau-2/cours`, section comprise) |
| `index.html#niveau-2/exercices` | l'onglet Exercices du niveau 2 |
| `index.html#niveau-2/reflexes` | l'onglet Réflexes du niveau 2 : questions courtes en répétition espacée (voir « Réflexes » plus bas) |
| `index.html#niveau-2/aide` | onglet Aide-mémoire : l'annexe « Aide-mémoire — Niveau N » du cours (niveaux 1 à 5) |
| `index.html#cours` | le cours : accueil et table des matières |
| `index.html#cours/niveau-3` | une page du cours (`introduction`, `mode-d-emploi`, `niveau-1` à `niveau-6`, `grille`, `ressources`, `glossaire`) |
| `index.html#cours/niveau-3/c3-7-compter-les-mains-qui-vous-battent` | une section d'une page du cours |
| `index.html#cours/imprimer` | tout le cours sur une page, pour l'impression (source du PDF) |
| `index.html#simulateur` | le simulateur de table (lien « Table ») : vous contre 5 bots, avec indice ; voir [simulateur/README.md](simulateur/README.md) |
| `index.html#profil` | le Profil (bouton à droite des niveaux) : prénom, résultats, changement d'appareil, sauvegarde, effacement |
| `index.html#transfert/1.…` | lien de transfert reçu : page Profil, avec le résumé de ce qui arrive |

Les anciennes adresses `niveau-1/` et `niveau-2/` redirigent vers `index.html#niveau-N`, pour ne pas casser les favoris.

## Lancer en local

Les modules JavaScript ne fonctionnent pas en ouvrant le fichier directement (`file://`) : il faut un serveur HTTP. Depuis la racine du dépôt :

```bash
bin/serve.sh            # affiche http://localhost:8000/web/ et l'adresse de chaque niveau
```

## Déployer sur un serveur

Le dossier `web/` est autonome : tous les chemins sont relatifs à `index.html`, cartes comprises (`cartes/`). On le copie tel quel, sous le nom qu'on veut :

```bash
rsync -av --delete web/ utilisateur@vps:/chemin/public_html/poker/
```

La page est alors à `https://domaine/poker/`. Des fichiers statiques suffisent, sauf pour la synchronisation entre appareils (page Profil) : `api/synchro.php` demande PHP 8.1 ou plus. Ses données vont dans `private/poker-synchro/` si un dossier `private/` existe à côté de la racine du site (cas de Hestia), sinon dans `poker-synchro/` à côté de cette racine (hors de la partie publique, et hors de portée de `rsync --delete`), ou dans le dossier donné par la variable d'environnement `POKER_SYNCHRO_DIR`. À sauvegarder régulièrement. Les `.svg` doivent être servis en `image/svg+xml` et les `.js` en `text/javascript` (réglages par défaut de nginx et d'Apache).

**Cache.** Les modules JavaScript n'ont pas de numéro de version. Le serveur doit donc envoyer les `.html`, `.js` et `.css` en `Cache-Control: no-cache`, revalidés à chaque visite par l'etag. Sinon, un navigateur peut mélanger un ancien module et un nouveau, et le niveau ne se charge plus (« does not provide an export named… »). Sur flub78.net (Hestia, nginx devant Apache), le domaine utilise le modèle nginx `sans-cache` : une copie du modèle `default` avec `expires epoch;` au lieu de `expires max;` (`/usr/local/hestia/data/templates/web/nginx/sans-cache.tpl` et `.stpl`, appliqué par `v-change-web-domain-proxy-tpl <utilisateur> <domaine> sans-cache`). Vérifier : `curl -sI https://domaine/poker/js/app.js | grep -i cache-control` doit répondre `no-cache`.

## Vérifier

`bin/tester.sh` (depuis la racine) lance tous les tests ; `bin/tester.sh --rapide` se limite aux tests unitaires.

Les tests unitaires (`tests/`, lancés par `node --test`, sans dépendance) vérifient la logique des modules purs, ceux qui ne touchent pas à la page : classement des mains, ranges, cotes, outs. Un module importé par un test ne doit pas utiliser `document` ni `window` au chargement.

`node tools/verifier_web.mjs` (depuis la racine) ouvre chaque page dans Chrome headless, en thème clair et sombre, y compris l'intérieur des exercices et des tests. Il signale les erreurs JavaScript, les fichiers introuvables, les boutons et liens peu lisibles (contraste WCAG AA) et les liens internes du cours sans cible.

## Organisation

```
web/
├── index.html              la page unique
├── css/style.css           mise en page commune, thème clair et sombre, mobile
├── cartes/                 jeu de cartes vectoriel poker-qr (SVG)
├── cours/
│   ├── contenu.js          le tutoriel découpé en pages (généré par tools/cours_html.py, ne pas modifier)
│   └── img/                ses illustrations
├── js/
│   ├── app.js              lit l'adresse, dessine l'en-tête et la barre Cours + niveaux, charge niveau-N/niveau.js
│   ├── cours.js            le cours : sommaire, pages, navigation précédent / suivant (flèches du clavier aussi)
│   ├── profil.js           page Profil : prénom, résumé, code de transfert, fichier, effacement
│   ├── serie.js            séries de questions (10 au plus), une à la fois : makeTest, makePractice (niveaux 3 à 6)
│   ├── config.js           chemin des cartes, écart de jours, liste des niveaux (LEVELS : titre, rang, couleur)
│   ├── shell.js            onglets, tableau de bord, passage d'un test, correction, exercices, export
│   ├── dom.js              construction du DOM
│   ├── niveau-couleur.js   code couleur des niveaux : pastilles, points, niveau de travail de la page (body data-niveau)
│   ├── sous-niveaux.js     sous-niveaux cumulatifs (2.0 à 2.5) : thèmes de la banque, choix enregistré (poker.sousniveaux.v1)
│   ├── cards.js            paquet, tirage reproductible (graine), affichage des cartes
│   └── storage.js          historique des tentatives (localStorage), règle des 3 jours, scores rejugés au seuil actuel du test, fusion
├── reflexes/               onglet Réflexes de chaque niveau (répétition espacée, méthode Leitner)
│   ├── banque/             banque exportée par mentor, déposée telle quelle (questions.csv, images/, banque.json)
│   ├── banque.js           lecture du CSV au format mentor, verdict d'une réponse (module pur)
│   ├── leitner.js          boîtes, séances, introduction des questions, reprise des erreurs (module pur)
│   ├── stockage.js         progression dans le navigateur (poker.reflexes.v1), une suite par niveau
│   └── reflexes.js         l'écran : état des boîtes, séance, correction, bilan
├── niveau-1/
│   ├── niveau.js           définition du niveau : tests, exercices
│   ├── index.html          redirection vers ../index.html#niveau-1
│   └── …                   modules propres au niveau
└── niveau-2/
    ├── niveau.js           définition du niveau : tests, exercices, onglet Aide-mémoire, feuille de style
    ├── style.css           styles propres au niveau, chargés par app.js
    ├── index.html          redirection vers ../index.html#niveau-2
    └── …
```

## Le cours

Le bouton « Cours », avant les niveaux, affiche le tutoriel complet en 19 pages : l'accueil avec la table des matières, l'introduction, le mode d'emploi, une page par niveau, puis une page par annexe (de l'exercice à la table, grille d'auto-évaluation, ressources, aide-mémoire, glossaire). Chaque page a, en haut et en bas, un bouton Sommaire et des liens vers la page précédente et la suivante ; les flèches gauche et droite du clavier font de même. Les pages d'un niveau prêt renvoient aussi vers ses exercices et ses tests.

Chaque exercice et chaque test renvoie vers les sections du cours de ses compétences (« Revoir dans le cours : C1.3 »). La page Grille d'auto-évaluation se remplit avec les résultats des tests enregistrés dans le navigateur. La vue `#cours/imprimer` met tout le cours sur une page ; c'est elle que `tools/pdf_cours.mjs` imprime pour fabriquer le PDF.

Le contenu vient du Claude Doc du tutoriel. Après une modification du doc (commande `/publier-tutoriel` dans Claude Code) : l'exporter au format `html`, puis

```bash
python3 tools/cours_html.py export.html
```

Le script s'arrête avec un message si le doc a changé de structure (grande partie ajoutée, image inconnue, lien interne sans cible, tableau d'escalier introuvable) : il faut alors compléter `tools/cours_config.json`. Ce fichier contient tout ce qui est propre au doc ; le script lui-même sert pour n'importe quel Claude Doc.

## Ajouter un niveau

1. Créer `niveau-N/niveau.js`, qui exporte par défaut :

   ```js
   export default {
     level: 3,
     storageKey: 'poker.niveau3.v1',   // clé localStorage, propre au niveau
     tests: [...],                     // épreuves
     manual: [{ id, text }],           // facultatif : critères vérifiés à la table, à cocher
     practices: [...],                 // exercices d'entraînement
     aide: { completer(body) },        // facultatif : onglet Aide-mémoire (annexe du cours) ;
                                       // completer, facultatif, ajoute ce que l'annexe ne montre pas
     testsNote: '…',                   // facultatif : texte sous l'introduction des tests
     css: 'style.css',                 // facultatif : relatif au dossier du niveau
   };
   ```

2. Passer `ready` à `true` pour ce niveau dans `LEVELS` (`js/config.js`). Les niveaux pas encore prêts apparaissent grisés dans la barre.

Les modules d'un niveau importent le code commun par `../js/…` (ou `../../js/…` depuis un sous-dossier).

**Un critère à cocher** (`manual`) : ce que l'application ne peut pas mesurer (résultats sur des milliers de mains, durée, habitude de jeu). Il s'affiche dans l'onglet Tests, rubrique « À vérifier à la table » ; le joueur le coche, la date est enregistrée (`manual` dans les données du niveau) et suit le transfert et la sauvegarde. Le niveau est validé quand tous les tests le sont et que tous les critères sont cochés.

**Une épreuve** exporte `{ id, code, title, competences, rule, create(rand) }`. `create` reçoit un générateur aléatoire et renvoie un objet avec `render(root)`, `missing()` (message si des réponses manquent) et `grade()` (`{ score, total, passed, items }`). Avec `series: 2` et `pass: 18`, le test se passe en 2 séries : `create` est appelé une fois par série (même générateur, donc d'autres données), les scores sont additionnés et jugés sur `pass`. Une série ne doit pas poser plus de 10 questions.

**Un exercice d'entraînement** exporte `{ id, title, competences, summary, settings, create(rand, settings, report) }`. `settings` décrit les listes déroulantes (`{ id, label, default, options: [{ value, label }] }`) ; changer une option relance l'exercice. `create` renvoie un objet avec `render(root)` et appelle `report(ok)` après chaque réponse pour mettre à jour le compteur.

Chaque tentative enregistre sa graine aléatoire : on peut régénérer exactement les mêmes questions pour une revue.

## Réflexes

Chaque niveau a un onglet **Réflexes** : des questions courtes, à réponse immédiate, souvent sur une image de main ou de tableau (« Qui gagne ? », « UTG, A♠ J♦ : que faites-vous ? », « Outs pour la couleur ? »). Elles reviennent par **répétition espacée** (méthode Leitner) :

- 5 boîtes ; chaque séance pose la boîte 1 et **une seule boîte haute**, en rotation : à la séance *n*, la boîte 2 + *v*, où *v* est le nombre de fois que *n* est divisible par 2 (boîte 2 une séance sur deux, boîte 3 une sur quatre, boîte *k* une sur 2^(k−1) ; si la boîte calculée dépasse la 5e, seule la boîte 1 est posée). La charge reste régulière ;
- juste : la question monte d'une boîte ; juste dans la boîte 5 : maîtrisée ; faux : elle recule d'une boîte, et revient en boîte 1 au second échec de suite ;
- seule la première réponse d'une séance compte ; une erreur est reposée en fin de séance jusqu'à être réussie ;
- au début d'une séance, la boîte 1 est complétée jusqu'à 10 questions avec des nouvelles.
- une séance interrompue (page quittée, onglet changé) se **reprend** : on continue ses questions restantes, avec le même numéro de séance. **Nouvelle séance** abandonne le reste et avance le numéro, donc les boîtes posées. La séance en cours est enregistrée après chaque réponse (`current` dans la suite).

Ce sont les règles du module Leitner de **mentor** (son PRD, §7), pour qu'une question se comporte pareil dans les deux applications. Clavier : chiffres 1 à 9 (0 pour le dixième) pour les choix, V ou F pour vrai ou faux, Entrée pour passer à la suite.

**La banque de questions** est éditée dans mentor, jamais ici. On l'exporte de mentor (archive ZIP au format d'échange des banques : `questions.csv`, `images/`, `banque.json`), puis :

```bash
bin/installer-banque.sh export-mentor.zip     # remplace web/reflexes/banque/ et lance les tests unitaires
```

Les questions du niveau *N* sont celles dont le **thème** commence par « Niveau *N* ». Le niveau 2 est découpé en sous-niveaux cumulatifs : un thème « Niveau 2.3 — Le reste du CO » range la question au sous-niveau 2.3, posée à partir de ce sous-niveau (`js/sous-niveaux.js`) ; mentor garde le thème en texte libre, la convention ne lui demande rien. Types lus : QCM, vrai / faux, auto-évaluation, valeur numérique ; les autres sont écartés. La progression est rattachée à la **référence** de la question (colonne `reference` du format mentor, ici l'ID du brouillon : `N1-13`) : corriger un énoncé dans mentor ne fait rien perdre. Une question sans référence est rattachée à son type et à son énoncé, et repart de zéro si l'énoncé change. La progression enregistrée avant les références est reprise automatiquement à l'ouverture de l'onglet. Un QCM non mélangé s'affiche dans l'ordre de la colonne `ordre` (les dix combinaisons dans l'ordre du classement, « A · B · Partage ») : la position du bouton devient un repère.

La première banque a été amorcée depuis le cours : `doc/leitner/questions.md` (brouillon lisible, niveaux 1 à 6), `tools/leitner_images.mjs` (images), `tools/leitner_export.py` (ZIP au format mentor).

La progression est enregistrée dans le navigateur (clé `poker.reflexes.v1`), avec les autres résultats : sauvegarde dans un fichier et effacement par le Profil. Le code de transfert ne la contient pas encore.

## Résultats

Les résultats restent dans le navigateur du joueur (`localStorage`), une clé par niveau (`poker.niveauN.v1`). En navigation privée, la page fonctionne mais rien n'est conservé.

**Le Profil** (`js/profil.js`, bouton à droite des niveaux, qui affiche le prénom une fois saisi) regroupe tout ce qui concerne le joueur, pour tous les niveaux à la fois : le prénom, commun à tout le site (clé `poker.joueur` ; un prénom saisi autrefois dans un niveau est repris), le résumé des résultats, le changement d'appareil, la sauvegarde dans un fichier et l'effacement.

**Changer d'appareil : le code de transfert.** Le Profil crée un lien qui contient le prénom et tous les résultats, compressé : environ 2,4 Ko pour 200 tentatives. Ouvert sur un autre appareil, il ajoute les tentatives qui y manquent. Aucun serveur : le code est après le `#`, que le navigateur n'envoie jamais. Format : `#transfert/1.<base64url(deflate-raw(JSON))>`, chaque tentative en tableau `[secondes, graine, score, total, réussi, durée]`.

**Sauvegarde dans un fichier.** Un fichier JSON pour tous les niveaux (`{ format: "poker-resultats", joueur, niveaux: { 1: …, 2: … } }`). L'import accepte aussi les anciens fichiers d'un seul niveau, reconnus à leurs tests.

**Fusion, jamais remplacement.** Une tentative n'est jamais modifiée ; elle est identifiée par sa seconde et sa graine. Fusionner deux historiques revient à les réunir sans doublon (`mergeData`, `js/storage.js`) : rouvrir un lien ou réimporter un fichier ne change rien, un vieux lien ne fait rien perdre, on peut transférer dans les deux sens.
