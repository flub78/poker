# Suggestions d'amélioration

Mis à jour le 2026-12-12 (ajout de S-044 et S-045, après vérification du calcul des tapis ; avant, le 2026-12-11 : S-008 retirée : `bin/deploy.sh` supprimé ; avant : S-039 et S-034 faites, ajout de S-043 ; avant : S-012 option B réalisée, en attente de déploiement ; avant : ajout de S-041, étapes 1 et 2 faites, et de S-042, refusée ; avant : S-011 close : C3.7 passée en C5.2 ; avant : ajout de S-039 et S-040 ; ajout de S-038, faite pour les niveaux 2 à 6 ; S-033 reportée ; avant : ajout de S-036 et S-037, S-037 faite ; avant : ajout de S-035 ; avant : S-032 faite, une page web par niveau ; ajout de S-033 et S-034 ; avant : S-031 faite ; avant : ajout de S-031 ; avant : ajout de S-030 ; avant : S-029 faite ; avant : ajout de S-029 ; avant : S-028 faite ; avant : ajout de S-027 ; avant : ajout de S-026 ; avant : ajout de S-025 ; avant : note sur S-015 ; avant : S-023 et S-024 faites ; avant : ajout de S-023 ; avant : S-022 faite ; avant : ajout de S-022 ; avant : ajout de S-017 ; avant : ajout de S-015 et S-016 ; avant : réalisation de S-001, S-003 à S-010, S-012 option A, S-013, S-014). Fiches classées par section ; index trié par rapport
bénéfice/coût. Statuts : proposée · acceptée · en cours · faite · reportée · refusée.
Règles de tenue et commandes : voir [`strategie_suggestions.md`](../strategie_suggestions.md).

Coût : S = moins d'une session ; M = quelques sessions ; L = un chantier.

## Index

| ID | Section | Suggestion | Bénéfice | Coût | Rapport | Statut |
|---|---|---|---|---|---|---|
| S-022 | Par fonctionnalité | Exercice d'entraînement « Comparer deux mains » au niveau 1, sur le générateur du test 5 | moyen | S | élevé | faite |
| S-021 | Système | Ordre des propositions d'un QCM dans le format d'échange de mentor | moyen | S | moyen | faite |
| S-018 | Système | Identifiant stable des questions dans le format d'échange de mentor (colonne `reference`) | moyen | S | élevé | faite |
| S-019 | Par fonctionnalité | Réflexes : progression dans le code de transfert | moyen | S | élevé | proposée |
| S-020 | Par fonctionnalité | Réflexes : chronomètre facultatif (10 s), comme mentor §7.7 | moyen | S | moyen | proposée |
| S-036 | Système | Réflexes : énoncés distincts dans la banque mentor (« … avec A♠ 9♦ ») plutôt que 14 fois le même texte | moyen | M | moyen | proposée |
| S-037 | Par fonctionnalité | Réflexes : énoncés identiques espacés dans la séance, une seule reprise par erreur, jamais à la suite | moyen | S | élevé | faite |
| S-030 | Transverses | Test de fumée : signaler un message « Impossible de charger » affiché, sans dépendre de la console | faible | S | moyen | proposée |
| S-017 | Transverses | Réparer le contrôle « null / undefined / NaN affichés » du test de fumée, qui ne voyait rien | moyen | S | élevé | faite |
| S-016 | Méthodes | Tests automatiques systématiques : `node --test` sur les modules purs, commande unique `bin/tester.sh` | élevé | S | élevé | faite |
| S-015 | Par fonctionnalité | Simulateur de table à 6 : bots des niveaux 2 à 6, Indice, Mentor, évaluation des décisions | élevé | L | moyen | acceptée |
| S-012 | Architecture | Garder les progrès d'un appareil à l'autre : code de transfert (A), puis petit serveur PHP + fichiers JSON (B) | élevé | S puis M | élevé | A faite, B faite (à déployer) |
| S-014 | Tutoriel | Écrire dans le cours trois règles que l'application a dû fixer (c-bet sur flop apparié ou monotone, seuils des profils, catégories de range) | moyen | S | élevé | faite |
| S-013 | Par fonctionnalité | Quiz préflop du niveau 2 en 2 séries de 10 (règle des 10 questions par série) | moyen | S | élevé | faite |
| S-010 | Tutoriel | Corriger l'écart de VPIP du test du niveau 2 (18–26 % ou 12–20 %) | moyen | S | élevé | faite |
| S-024 | Par fonctionnalité | Sous-niveaux cumulatifs du niveau 2 (2.0 à 2.5) pour les exercices, les Réflexes et le simulateur | élevé | M | élevé | faite |
| S-028 | Par fonctionnalité | Réponses « en avance » : juste à un sous-niveau ou un niveau plus avancé = juste, avec la réponse attendue au niveau de l'élève | élevé | S | élevé | faite |
| S-029 | Par fonctionnalité | Aide-mémoire du niveau 2 aligné sur le cours réécrit : grille par famille et tableau des relances, générés depuis `strategy.js` | moyen | S | élevé | faite |
| S-027 | Par fonctionnalité | Réflexes : renvoyer au paragraphe précis de C2.2 (« Face à une relance »…) plutôt qu'à toute la section | moyen | S | élevé | proposée |
| S-026 | Par fonctionnalité | Comprendre pourquoi le niveau 4 ne gagne pas plus que le 3 contre des profils faibles | moyen | S | élevé | proposée |
| S-025 | Tutoriel | Étymologie à la première utilisation : la garder, ou s'appuyer sur les liens vers le glossaire | moyen | S | élevé | proposée |
| S-032 | Tutoriel | Annexe « Aide-mémoire » : une page de règles sans explication par niveau | élevé | S | élevé | faite |
| S-038 | Tutoriel | Niveaux du cours : introduction sans jargon en tête, « Ce que vous devez retenir » en fin de chapitre | élevé | M | élevé | faite |
| S-040 | Interface et parcours | Lien « Niveau suivant → » en bas de l'onglet Cours d'un niveau | moyen | S | élevé | proposée |
| S-039 | Interface et parcours | Onglet « Aide-mémoire » dans chaque niveau, tiré de l'annexe du cours (le niveau 2 a déjà le sien) | moyen | S | élevé | faite |
| S-033 | Tutoriel | Renvoi vers l'aide-mémoire du niveau depuis « Règles du niveau N » | moyen | S | élevé | reportée (S-038) |
| S-034 | Transverses | Vérifier que l'annexe Aide-mémoire et l'onglet Aide-mémoire de l'application donnent les mêmes chiffres | moyen | M | moyen | faite |
| S-043 | Méthodes | Serveur local sans cache (`Cache-Control: no-cache`) pour le développement | faible | S | élevé | proposée |
| S-044 | Interface et parcours | Simulateur : résultat de la main en trois chiffres (pot gagné, dont vos mises, gain net) | moyen | S | élevé | proposée |
| S-045 | Méthodes | Test de propriétés au niveau de la partie (bots, tapis conservés, gains, recaves) | moyen | S | élevé | proposée |
| S-046 | Architecture | Comptes joueurs (identifiant et mot de passe) ajoutés à la synchronisation existante, pour retrouver ses progrès après un effacement du navigateur | élevé | M | élevé | proposée |
| S-047 | Par fonctionnalité | Exercice « Quelle règle ? » (niveaux 2 et 3) : reconnaître la règle dans une situation de table, puis choisir le coup | élevé | M | élevé | faite |
| S-048 | Par fonctionnalité | Simulateur, réglage « J'annonce » : nommer la règle avant d'agir ; bilan « non reconnue » ou « mal appliquée » | élevé | M | élevé | faite (après le flop : niveaux 1 à 3) |
| S-049 | Tutoriel | Page « De l'exercice à la table » : quatre questions, un objectif par session, étapes vers la vraie table | élevé | S | élevé | faite |
| S-050 | Méthodes | `bin/tester.sh` : lancer les trois contrôles, et les deux thèmes du test de fumée, en parallèle | moyen | S | élevé | proposée |
| S-035 | Tutoriel | Top paire : exemples et contre-exemples en C2.3, terme unique pour la paire servie, Réflexes sur la paire servie sous la carte haute | moyen | S | élevé | faite |
| S-041 | Par fonctionnalité | Simulateur : historique des mains de chaque partie, revue dans le Profil, puis exports texte (journal français, format « hand history ») | élevé | M | élevé | en cours (étapes 1 et 2 faites) |
| S-042 | Par fonctionnalité | Simulateur : enregistrer aussi les parties sans limite de mains ou interrompues | moyen | S | élevé | refusée |
| S-031 | Tutoriel | Expliquer les lettres des cartes (A, K, Q, J, T) au niveau 1, où elles servent dès C1.1 | moyen | S | élevé | faite |
| S-023 | Tutoriel | Renvoyer vers l'annexe « Grille des mains à colorier » là où le cours demande de colorier la grille | faible | S | élevé | faite |
| S-011 | Tutoriel | Ajouter C3.7 à la grille d'auto-évaluation | faible | S | élevé | faite |
| S-002 | Système | Remplacer le carnet PDF par la progression enregistrée dans l'application | élevé | M | moyen | proposée |
| S-001 | Système | Remplacer le PDF du tutoriel par une version imprimable du site | élevé | S | élevé | faite |
| S-005 | Par fonctionnalité | Lier chaque exercice et chaque test à sa section du cours | moyen | S | élevé | faite |
| S-004 | Méthodes | Une commande qui enchaîne toute la publication du tutoriel | moyen | S | élevé | faite |
| S-007 | Méthodes | Test de fumée automatique : toutes les pages, sans erreur, contraste suffisant | moyen | S | élevé | faite |
| S-003 | Système | Supprimer le texte de l'escalier des niveaux recopié dans le générateur | faible | S | moyen | faite |
| S-006 | Par fonctionnalité | Grille d'auto-évaluation du cours remplie avec les résultats réels | moyen | M | moyen | faite |
| S-008 | Méthodes | Numéro de version des fichiers (`?v=N`) calculé automatiquement | faible | S | moyen | faite, puis retirée |
| S-009 | Autres projets | Générateur générique « Claude Doc → site à pages » | moyen | M | faible | faite en partie |

## 1. Système et organisation du projet

### S-001 · Remplacer le PDF du tutoriel par une version imprimable du site
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : discussion sur la fusion cours + exercices
- **Constat** : le tutoriel est produit deux fois depuis le Claude Doc : le PDF (export, mise en
  page par `tools/mise_en_page_pdf.py`, vérification `pdftotext`) et le cours HTML
  (`tools/cours_html.py`). L'utilisateur passe de toute façon par le site pour s'entraîner.
- **Proposition** : faire du site la seule version de référence. Le PDF devient une impression
  du cours : une page « tout le cours » et une feuille `@media print` (sauts de page avant
  chaque partie, liens visibles).
- **Bénéfices** : une seule chaîne de fabrication ; pas d'écart possible entre les deux
  versions ; une étape de moins (et un script de moins) à chaque modification du doc.
- **Coûts** : S. Feuille d'impression et page « tout le cours ». On perd la table des
  matières paginée et les signets du PDF actuel. Garder le PDF existant tant que la version
  imprimée n'est pas jugée suffisante.
- **Rapport** : élevé.
- **Premier pas** : imprimer en PDF la page Niveau 1 du cours avec une feuille d'impression
  minimale, comparer avec le PDF actuel.
- **Décision** : 2026-11-09, acceptée et réalisée. Vue `#cours/imprimer` (tout le cours sur une
  page) et feuille d'impression ; `tools/pdf_cours.mjs` l'imprime dans Chrome headless en deux
  passes (numéros de page de la table des matières lus avec `pdftotext`), avec signets et
  « Page X sur N ». 36 pages au lieu de 40, sans perte de texte (comparaison des mots).
  `tools/mise_en_page_pdf.py` et la dépendance PyMuPDF sont supprimés.

### S-002 · Remplacer le carnet PDF par la progression enregistrée dans l'application
- **Statut** : proposée · **Date** : 2026-11-09 · **Origine** : relecture du README
- **Constat** : la progression est suivie à deux endroits : le carnet
  (`doc/carnet-progression-poker.pdf`, formulaire à remplir à la main, avec des copies
  personnelles dans `doc/progressions/` et `progressions/`) et l'application, qui enregistre
  déjà chaque tentative et la règle des 3 jours (`localStorage`, export JSON). Même cause que
  S-001 : deux supports pour la même chose.
- **Proposition** : un onglet « Ma progression » dans l'application : toutes les compétences,
  leur statut, les dates de validation, et un champ de notes par session (ce que le carnet
  demande : nombre de mains jouées, erreur principale). Impression possible pour garder une
  trace papier.
- **Bénéfices** : plus de double saisie ; le carnet est toujours à jour ; les tests
  déclaratifs (VPIP sur 500 mains…) y trouvent leur place.
- **Coûts** : M. Nouvel écran, stockage des notes, prise en compte des niveaux pas encore
  développés (saisie manuelle). Les données restent dans un seul navigateur (export JSON
  existant).
- **Rapport** : moyen.
- **Premier pas** : lister les champs du carnet PDF et voir lesquels l'application connaît déjà.
- **Décision** :

### S-003 · Supprimer le texte de l'escalier des niveaux recopié dans le générateur
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : création du cours HTML
- **Constat** : le graphique « Six niveaux, chacun ouvert par un test de passage » est un
  widget du doc, absent de l'export HTML. Son texte est recopié en dur dans
  `tools/cours_html.py` (`STAIRS`). Une modification du widget ne serait pas reportée.
- **Proposition** : dans le doc, remplacer le widget par un tableau (niveau, objectif, durée,
  test), que le générateur met en forme en escalier ; ou faire lire au générateur les données
  du widget.
- **Bénéfices** : une seule source ; plus de risque d'écart silencieux.
- **Coûts** : S. Toucher au doc (le PDF change aussi, sauf si S-001 est fait).
- **Rapport** : moyen.
- **Premier pas** : vérifier si l'export `markdown` ou `notion` du doc contient les données du widget.
- **Décision** : 2026-11-09, acceptée et réalisée. Le widget du doc est remplacé par un tableau
  (Niveau, Objectif, Durée, Test de passage) ; le générateur le dessine en escalier (`escaliers`
  dans `tools/cours_config.json`). L'export `markdown` n'a pas été essayé : trop gros pour être lu
  directement, et le tableau règle la question pour tous les formats. Le PDF en profite (S-001).
  Effet de bord découvert : voir S-010.

## 2. Architecture

### S-012 · Garder les progrès d'un appareil à l'autre
- **Statut** : options A et B faites (B à déployer) · **Date** : 2026-11-09 · **Origine** : question de l'utilisateur
- **Constat** : les résultats ne vivent que dans un navigateur (`localStorage`). Changer de
  téléphone, d'ordinateur ou de navigateur fait tout perdre, sauf export JSON manuel par niveau.
  L'import remplaçait les données locales au lieu de les compléter.
- **Proposition** : sans base de données ni framework, par étapes.
  - **A. Code de transfert** : un lien qui contient tous les résultats, compressé, après le `#`
    (jamais envoyé au serveur) ; ouvert ailleurs, il fusionne. Aucun serveur.
  - **B. Synchronisation** : `api.php` (~120 lignes) et un fichier JSON par joueur hors de la partie
    publique ; un « code joueur » secret de 128 bits gardé dans un cookie `HttpOnly; Secure;
    SameSite=Strict`. Variante C : SQLite (intégré à PHP) au lieu des fichiers JSON.
  - Écartées : D, service externe (Firebase, Supabase : dépendance, données ailleurs) ;
    E, Laravel de `doc/architecture.md` (framework et MySQL).
- **Bénéfices** : A : changement d'appareil et sauvegarde en un lien. B : synchronisation
  automatique, plus besoin d'y penser.
- **Coûts** : A : S (~250 lignes avec la page et le test). B : M (1 à 2 sessions), plus une
  sauvegarde régulière du dossier de données ; demande PHP sur le serveur (à vérifier : `php -v`).
  Sans PHP, un petit service Python, avec un service système et un proxy à gérer.
- **Rapport** : élevé.
- **Premier pas pour B** : vérifier que le serveur exécute PHP.
- **Décision** : 2026-11-09, A acceptée et réalisée. `web/js/transfert.js`, page `#transfert`,
  bouton dans l'onglet Tests et lien en pied de page ; fusion `mergeData` dans `web/js/storage.js`,
  utilisée aussi par l'import de fichier (qui ne remplace plus). Lien d'environ 2,4 Ko pour 200
  tentatives. Testé par `tools/verifier_web.mjs` : aller-retour entre deux profils de navigateur,
  sans doublon, lien rouvert sans effet, code abîmé signalé. Pas de QR code (bibliothèque à ajouter,
  peu lisible au-delà de 1 Ko) : « Partager » du téléphone à la place. B reste à décider.
  Puis, à la demande : tout est regroupé dans une page **Profil** (`web/js/profil.js`, bouton à
  droite des niveaux) : prénom commun à tout le site (clé `poker.joueur`, reprise de l'ancien prénom
  d'un niveau), résumé des résultats, transfert, fichier de sauvegarde unique pour tous les niveaux
  (anciens fichiers d'un niveau acceptés), effacement de tout. L'onglet Tests de chaque niveau perd
  son champ prénom et ses quatre boutons.

### S-046 · Comptes joueurs sur la synchronisation existante
- **Statut** : proposée · **Date** : 2026-12-25 · **Origine** : progrès perdus plusieurs fois par
  l'utilisateur ; demande d'évaluer Laraskel
- **Constat** : la synchronisation (S-012 B) répond en ligne (vérifié le 2026-12-25 ; écriture non
  essayée). Mais elle est à activer à la main, et son code secret est dans `localStorage` : un
  effacement emporte les résultats et la clé qui permet de les reprendre au serveur.
- **Proposition** : `web/api/compte.php` associe un identifiant et un mot de passe (haché) au code de
  synchronisation. Se connecter rend le code au navigateur ; la fusion et `synchro.php` ne changent
  pas. Comptes créés et mots de passe réinitialisés par un script en ligne de commande.
- **Alternative** : application dérivée de Laraskel (`laraskel-users`). Apporte l'inscription, le mot
  de passe oublié par e-mail, les rôles et l'administration. Coût L : déploiement Oracle/Hestia pas
  encore écrit, Composer, base et migrations sur le serveur, fin de la simple copie du dépôt.
  À retenir si le site s'ouvre au public ou si les clubs et coachs de `architecture.md` se font.
- **Bénéfices** : progrès retrouvés sur tout navigateur en se connectant ; un compte par joueur.
- **Coûts** : M. Limitation des essais de connexion, sauvegarde du dossier des données.
- **Rapport** : élevé.
- **Premier pas** : décider qui aura un compte (proches ou inscription libre).

## 3. Méthodes de développement
- **Décision B** : 2026-12-10, acceptée et réalisée, avec une exigence : la synchronisation ne
  supprime jamais rien, elle ajoute à chaque appareil ce qui a été fait sur l'autre.
  `web/api/synchro.php` (~100 lignes) ne fait que garder une sauvegarde par code, avec un numéro de
  version : on n'écrit que sur la version lue (sinon 409, et le client recommence), 3 copies de
  secours. La fusion est dans le navigateur (`web/js/fusion.js`, pure), jamais en double en PHP. On
  envoie la fusion serveur + local, jamais la seule copie locale (le navigateur raccourcit l'historique
  des parties). Code secret de 128 bits gardé dans `localStorage` (pas de cookie : le second appareil
  le reçoit par un lien `#synchro/<code>`), fichier nommé par l'empreinte SHA-256 du code, dossier
  `poker-synchro` à côté de la racine du site (hors de `rsync --delete`). Effacer ses résultats délie
  l'appareil. Décocher un critère ne se propage pas : il revient à la synchronisation suivante.
  Tests : `tests/synchro/` (fusion, protocole contre un faux serveur, API avec `php -S`), plus un
  essai à deux navigateurs dans Chrome.

### S-004 · Une commande qui enchaîne toute la publication du tutoriel
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : relecture de `CLAUDE.md`
- **Constat** : après chaque modification du doc, `CLAUDE.md` prévoit 5 étapes manuelles :
  export PDF, mise en page, vérification, nombre de pages dans le README, export HTML et
  génération du cours. Un oubli laisse les supports désynchronisés.
- **Proposition** : une commande `/publier-tutoriel` (skill) qui fait les exports, lance les
  deux scripts, vérifie, met à jour le README et résume ce qui a changé (`git diff --stat`).
- **Bénéfices** : rien n'est oublié ; moins de tokens dépensés à relire les consignes.
- **Coûts** : S. À simplifier si S-001 supprime le PDF.
- **Rapport** : élevé.
- **Premier pas** : écrire le skill à partir de la liste de `CLAUDE.md`.
- **Décision** : 2026-11-09, acceptée et réalisée. Skill `.claude/skills/publier-tutoriel/` ;
  `tools/decoder_export.py` décode l'export enregistré par Claude Code. `CLAUDE.md` renvoie à la
  commande. Pas encore lancée de bout en bout comme commande (les étapes l'ont été une à une).

### S-007 · Test de fumée automatique : toutes les pages, sans erreur, contraste suffisant
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : correction du bouton invisible
- **Constat** : le projet n'a pas de test automatique de l'application web. Un bouton au texte
  invisible (cours) et des boutons peu lisibles en thème sombre (contraste 2,25) sont passés
  inaperçus. Un script ponctuel, lancé dans Chrome headless, les a trouvés en quelques secondes.
- **Proposition** : `tools/verifier_web.mjs` : ouvre chaque adresse (cours, niveaux, onglets,
  exercices, tests) en thème clair et sombre ; échoue sur une erreur JavaScript, une image
  manquante ou un contraste inférieur à 4,5 (3 pour les grands textes).
- **Bénéfices** : les régressions visibles sont attrapées avant l'utilisateur ; vérification
  en une commande après chaque modification.
- **Coûts** : S. Dépend de Chrome et de Node, déjà présents.
- **Rapport** : élevé.
- **Premier pas** : reprendre le script de contraste écrit le 2026-11-09 et l'ajouter à `tools/`.
- **Décision** : 2026-11-09, acceptée et réalisée. `tools/verifier_web.mjs` (module commun
  `tools/chrome.mjs`) : 62 vues, deux thèmes. Seuils WCAG AA (4,5 ; 3 pour un grand texte), boutons,
  liens et pastilles ; liens internes du cours. Premier passage : icône d'onglet manquante
  (`favicon.ico` en 404), corrigée par une icône intégrée à `index.html`. Limite : le contraste du
  texte courant n'est pas mesuré, seulement celui des éléments interactifs.

### S-008 · Numéro de version des fichiers calculé automatiquement
- **Statut** : faite, puis retirée · **Date** : 2026-11-09 · **Origine** : mise à jour de `style.css`
- **Constat** : `web/index.html` charge `style.css?v=6` et `app.js?v=5`, numéros à augmenter à
  la main ; les autres modules JavaScript n'en ont pas et peuvent rester en cache.
- **Proposition** : un petit script de déploiement qui remplace `?v=…` par l'empreinte du
  fichier ou le commit courant.
- **Bénéfices** : plus de version périmée chez les joueurs après une mise à jour.
- **Coûts** : S. Une étape de plus au déploiement (à intégrer à la commande `rsync`).
- **Rapport** : moyen.
- **Premier pas** : `bin/deploy.sh` qui écrit le commit court dans `index.html` avant `rsync`.
- **Décision** : 2026-11-09, acceptée et réalisée. `bin/deploy.sh <destination> [options rsync]`
  copie `web/`, remplace `?v=…` par le commit (suffixe `-modifie` si `web/` a des changements non
  commités), puis lance rsync. Essayé vers un dossier local ; pas encore vers le serveur.
- **Retrait** : 2026-12-11, `bin/deploy.sh` supprimé. La mise en ligne se fait par un script
  générique qui recopie le dépôt GitHub, sans passer par ce script. Le cache est réglé côté serveur :
  modèle nginx Hestia `sans-cache` (`expires epoch`), tous les fichiers en `no-cache`. Ça couvre aussi
  les modules importés, que le `?v=` ne couvrait pas. Les `?v=` restés dans `web/index.html` sont
  sans effet.

### S-043 · Serveur local sans cache
- **Statut** : proposée · **Date** : 2026-12-11 · **Origine** : erreur « does not provide an export
  named 'completerAide' » après la refonte de l'aide-mémoire
- **Constat** : `python3 -m http.server` n'envoie pas de `Cache-Control`. Le navigateur peut garder
  un ancien module importé (sans `?v=`) à côté d'un nouveau, et le niveau ne se charge plus jusqu'au
  rechargement forcé.
- **Proposition** : `bin/serveur.sh`, petit serveur Python qui sert `web/` avec
  `Cache-Control: no-cache` ; `tools/chrome.mjs` peut le reprendre.
- **Bénéfices** : plus de faux bogues dus au cache en développement.
- **Coûts** : S.
- **Rapport** : élevé.
- **Premier pas** : sous-classe de `SimpleHTTPRequestHandler` qui ajoute l'en-tête.

### S-016 · Tests automatiques systématiques
- **Statut** : faite · **Date** : 2026-11-10 · **Origine** : préparation du simulateur
- **Constat** : le seul test automatique est le test de fumée (S-007), qui vérifie l'affichage.
  La logique (classement des mains, ranges, cotes, outs) n'est testée qu'à la main. Le simulateur
  ajoute un moteur de jeu (pots annexes, relances) où une erreur passe inaperçue à l'œil.
- **Proposition** : `node --test` (inclus dans Node 24, aucune dépendance) sur les modules
  JavaScript purs, dans `tests/` ; `bin/tester.sh` enchaîne tests unitaires et test de fumée ;
  règle dans `CLAUDE.md` : pas de module pur modifié sans ses tests.
- **Bénéfices** : modifications sans crainte de régression ; les exemples du cours deviennent des
  cas de test, donc cours et application restent d'accord.
- **Coûts** : S pour l'outillage et les premiers tests rétroactifs ; ensuite, une part de chaque
  développement.
- **Rapport** : élevé.
- **Premier pas** : phase 0 de [`plan-simulateur.md`](plan-simulateur.md). Vérifié : les modules
  purs actuels s'importent sous Node sans modification.
- **Décision** : 2026-11-10, acceptée avec le plan du simulateur et réalisée : `tests/` (21 tests
  rétroactifs des niveaux 1 à 3), `bin/tester.sh`, règle dans `CLAUDE.md`. Reste en option :
  intégration continue GitHub (tests unitaires seuls, le test de fumée demande Chrome).

### S-045 · Test de propriétés au niveau de la partie
- **Statut** : proposée · **Date** : 2026-12-12 · **Origine** : doute sur le calcul des tapis
- **Constat** : `tests/moteur/proprietes.test.js` vérifie la conservation des jetons main par main,
  mais rien ne vérifie la partie entière : tapis reportés d'une main à l'autre, recaves, gains
  cumulés (`game.totals`). Un script ponctuel (120 parties, 7 200 mains, bots des niveaux 1 à 6,
  tapis fixes et conservés) n'a trouvé aucune erreur.
- **Proposition** : en faire un test dans `tests/simulateur/partie.test.js`.
- **Bénéfices** : un doute sur les tapis se lève par `bin/tester.sh` ; protège les évolutions des
  tapis conservés.
- **Coûts** : S.
- **Rapport** : élevé.
- **Premier pas** : à chaque main, somme des tapis = somme des tapis de départ ; net = gagné −
  engagé ; en tapis conservés, somme des gains = 0 et somme des tapis = départ + recaves × 100 BB.

### S-050 · `bin/tester.sh` en parallèle
- **Statut** : proposée · **Date** : 2026-12-25
- **Constat** : les contrôles s'enchaînent alors qu'ils sont indépendants. Le test de fumée accepte déjà
  `--theme=clair` et `--theme=sombre` (2 min 14 s en parallèle).
- **Coûts et risques** : deux Chrome à la fois ; il faut garder une sortie lisible et le code d'erreur.
- **Premier pas** : lancer les parties en arrière-plan, une sortie par fichier, puis `wait` sur chacune.

## 4. Interface et parcours

(voir aussi S-005 et S-006)

### S-044 · Résultat de la main en trois chiffres
- **Statut** : proposée · **Date** : 2026-12-12 · **Origine** : impression d'erreurs dans le calcul
  des tapis (« il a fallu miser beaucoup pour gagner peu »)
- **Constat** : en fin de main, « Vous gagnez 23 BB » donne le pot, qui contient vos propres mises ;
  le gain réel n'apparaît que dans « Pour vous : +3 BB ». En tapis fixes, le tapis revient à 100 BB
  à chaque main, ce qui efface ce qu'on vient de gagner ou de perdre. Le calcul est juste, mais les
  chiffres semblent ne pas s'accorder.
- **Proposition** : « Vous gagnez 23 BB (dont 20 BB de vos mises) : +3 BB » ; rappeler sous la
  table, en tapis fixes, que chaque main repart de 100 BB.
- **Bénéfices** : plus de faux doutes ; on voit d'un coup d'œil ce qu'une main a rapporté.
- **Coûts** : S (`journal.js`, `simulateur.js`).
- **Rapport** : élevé.
- **Premier pas** : dans `handLog`, ajouter `hand.seats[seat].committed` à la ligne du gagnant.

## 5. Par fonctionnalité

### 5.1 Cours

### S-005 · Lier chaque exercice et chaque test à sa section du cours
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : création du cours HTML
- **Constat** : le cours renvoie vers les exercices (« S'entraîner au niveau N »), mais pas
  l'inverse. Chaque exercice et chaque test connaît déjà ses compétences (`competences: 'C1.3'`),
  et chaque section du cours a une adresse (`#cours/niveau-1/c1-3-…`).
- **Proposition** : sur les cartes d'exercice et dans la correction d'un test, un lien
  « Revoir C1.3 » vers la section du cours.
- **Bénéfices** : après une erreur, on retrouve la notion en un clic : c'est le parcours
  naturel « échec → révision → nouvel essai » que décrit le mode d'emploi.
- **Coûts** : S. Une table code → adresse tirée de `cours/contenu.js`.
- **Rapport** : élevé.
- **Premier pas** : afficher le lien sur les cartes de l'onglet Exercices.
- **Décision** : 2026-11-09, acceptée et réalisée. « Revoir dans le cours : C1.1 · C1.2 » sur les
  cartes de tests et d'exercices, en tête d'un exercice et dans le résultat d'un test. Les plages
  (« C2.1 à C2.3 ») sont développées. Le cours est chargé aussi pour les niveaux (86 Ko, une fois).

### S-006 · Grille d'auto-évaluation du cours remplie avec les résultats réels
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : création du cours HTML
- **Constat** : la page « Grille d'auto-évaluation » du cours affiche « Non commencé » partout,
  alors que l'application connaît le statut des tests des niveaux 1 et 2.
- **Proposition** : remplir les colonnes Statut et Date de validation à partir des résultats
  enregistrés ; laisser les compétences sans test automatique en saisie manuelle. Rejoint S-002.
- **Bénéfices** : la grille devient le tableau de bord de toute la progression.
- **Coûts** : M. Correspondance compétence ↔ test à établir ; cas des compétences évaluées
  hors de l'application.
- **Rapport** : moyen.
- **Premier pas** : faire S-005, qui crée la correspondance code → section.
- **Décision** : 2026-11-09, acceptée et réalisée. Statut par compétence d'après les tests qui la
  couvrent : Validé (tous validés, date de la dernière validation), Validé une fois, En cours, Non
  commencé ; la note dit de quels tests il s'agit. Les compétences sans test dans l'application ne
  changent pas. Rien n'est écrit : les données restent celles du navigateur. Vérifié avec des
  résultats simulés. Rejoint S-002 sans la remplacer : le carnet reste nécessaire pour la table.

### S-013 · Quiz préflop du niveau 2 en 2 séries de 10
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : réalisation du niveau 3
- **Constat** : depuis le niveau 3, une série ne pose pas plus de 10 questions ; les tests de 20
  situations se passent en 2 séries avec des données différentes (option `series` de `shell.js`).
  Le test 2 du niveau 2 (quiz préflop) pose encore ses 20 situations sur une seule page.
- **Proposition** : `series: 2, pass: 18` et 10 situations par série (dont 5 face à une relance),
  comme le test 3 du niveau 3.
- **Bénéfices** : même rythme dans tous les niveaux ; une page moins longue, surtout sur mobile.
- **Coûts** : S. Répartir le plan des 20 situations en deux moitiés équilibrées.
- **Rapport** : élevé.
- **Premier pas** : découper `PLAN` dans `web/niveau-2/exercises/quiz.js`.
- **Décision** : 2026-11-09, acceptée et réalisée. Deux plans de 10 (5 face à une relance chacun),
  `series: 2, pass: 18`. Au passage, les deux critères de table du niveau 2 (VPIP sur 500 mains,
  aucun limp) sont devenus des cases à cocher dans l'onglet Tests.

### S-029 · Aide-mémoire du niveau 2 aligné sur le cours réécrit
- **Statut** : faite · **Date** : 2026-11-17 · **Origine** : réécriture du niveau 2 (tableaux
  par niveau de relance, demande d'un tableau « position × main → action »)
- **Constat** : le niveau 2 du cours passe à une grille par famille (une borne par famille et par
  colonne) et à un tableau des relances jusqu'au tapis. L'onglet Aide-mémoire (`web/niveau-2/aide.js`)
  garde l'ancienne forme (une ligne par position, quatre situations sans le tapis) et recopie à la
  main le tableau des étapes. Un tableau complet « ma main, ma position → l'action » (136 cases) a
  été jugé trop lourd pour le cours : il fait double emploi et devrait être tenu à jour à la main.
- **Proposition** : générer dans l'Aide-mémoire, depuis `strategy.js`, les mêmes tableaux que le
  cours ; en option, une vue « ma main, ma position » calculée par `decide()` (choisir une main et
  une position, voir l'action à chaque niveau de relance).
- **Bénéfices** : cours, aide-mémoire et simulateur d'accord sans recopie ; le tableau B existe
  sans rien maintenir.
- **Coûts** : S pour aligner les tableaux ; M avec la vue interactive.
- **Rapport** : élevé.
- **Premier pas** : une fonction pure qui produit les lignes du tableau par famille depuis UTG, CO
  et BTN, avec son test (doit redonner les cellules du cours).
- **Décision** : 2026-11-17, acceptée et réalisée (sans la vue interactive). `FAMILIES` et
  `familyColumn()` dans `strategy.js`, test `tests/existants/familles.test.js` (chaque colonne redonne
  la liste de sa position). Aide-mémoire dans l'ordre des quatre règles : grille coloriée, grille
  par famille, relances jusqu'au tapis, après le flop, sous-niveaux. Le tableau des étapes reste
  recopié du cours (`STEP_ADDS`). Commit : à venir.

### 5.2 Contenu du tutoriel

### S-014 · Écrire dans le cours les règles que l'application a dû fixer
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : réalisation des niveaux 4 et 5
- **Constat** : pour corriger sans ambiguïté, l'application applique trois règles que le cours ne
  donne pas :
  1. taille de c-bet sur flop **apparié** et **monotone** : petite (1/3) dans l'application ; le
     cours ne la donne que pour sec (petite) et humide (grosse) ;
  2. **seuils des profils** (C5.4) : serré VPIP < 25 %, large > 35 % ; passif AF < 1,5,
     agressif > 2,5 ;
  3. **catégories de la range** à la river (test du niveau 5) : forte = deux paires ou mieux,
     moyenne = une paire, bluff = moins qu'une paire.
- **Proposition** : les écrire dans le doc (C4.3 ou C4.4, C5.4, C5.1), ou corriger l'application si
  le cours dit autre chose, puis `/publier-tutoriel`.
- **Bénéfices** : le cours et les tests disent la même chose ; le joueur trouve la règle dans le cours.
- **Coûts** : S. Trois paragraphes ou lignes de tableau dans le doc.
- **Rapport** : élevé.
- **Premier pas** : valider ou corriger les trois règles (question de contenu).
- **Décision** : 2026-11-09, acceptée. Ajouts dans le doc : en C4.3, c-bet petite sur flops
  appariés et monotones ; en C5.1, les trois catégories de range à la river ; en C5.4, les repères
  chiffrés des profils. L'application renvoie désormais à ces passages du cours. Cours et PDF
  republiés.

### S-010 · Corriger l'écart de VPIP du test du niveau 2
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : réalisation de S-003
- **Constat** : le doc donne deux seuils pour le même test. L'escalier du mode d'emploi (repris de
  l'ancien widget) dit « VPIP 18 à 26 % sur 500 mains » ; le test de passage du niveau 2 dit
  « entre 12 et 20 % », comme l'application (`web/niveau-2/niveau.js`, `testsNote`).
- **Proposition** : choisir la bonne valeur et corriger l'autre dans le doc, puis `/publier-tutoriel`.
- **Bénéfices** : un objectif clair pour le joueur ; plus de contradiction entre cours et application.
- **Coûts** : S. Une cellule du doc (ou la note de l'application).
- **Rapport** : élevé.
- **Premier pas** : décider du seuil (question de contenu, pas de code).
- **Décision** : 2026-11-09, acceptée. Seuil retenu : **12 à 20 %**, celui du test de passage du
  niveau 2 et de l'application ; l'escalier du mode d'emploi (18 à 26 %, repris de l'ancien
  graphique) est corrigé dans le doc. Cours et PDF republiés.

### S-011 · Ajouter C3.7 à la grille d'auto-évaluation
- **Statut** : faite · **Date** : 2026-11-09 · **Origine** : réalisation de S-006
- **Constat** : la section C3.7 « Compter les mains qui vous battent » existe dans le niveau 3, mais
  la grille s'arrête à C3.6.
- **Proposition** : ajouter la ligne C3.7 à la grille du doc (et vérifier le carnet PDF).
- **Bénéfices** : la grille couvre toutes les compétences.
- **Coûts** : S. Une ligne du tableau.
- **Rapport** : élevé.
- **Premier pas** : ajouter la ligne dans le doc, puis `/publier-tutoriel`.
- **Décision** : la ligne C3.7 avait été ajoutée à la grille du doc. Le 2026-12-09, la section entière est passée au niveau 5, fondue dans C5.2 (« Peser la range : compter les combos ») : le niveau 3 ne s'en servait pas pour décider. La ligne C3.7 de la grille est supprimée ; C5.2 la couvre.

### S-028 · Réponses « en avance »
- **Statut** : faite (commit « Réponses en avance : justes aux exercices et au mentor ») · **Date** : 2026-11-17 · **Origine** : question de l'utilisateur
  (le niveau réel d'un élève ne recoupe pas forcément les niveaux de la formation)
- **Constat** : « Quelle décision ? », « Position minimum », « Colorier la grille » et le mentor du
  simulateur jugeaient strictement au sous-niveau choisi. La réponse de la grille complète, donnée
  par un élève en 2.1, comptait comme une erreur et pouvait lui faire rater le 19 sur 20.
- **Proposition** : une réponse fausse au sous-niveau mais juste à un sous-niveau ou un niveau plus
  avancé compte juste, « en avance », avec la réponse attendue au niveau de l'élève ; le bilan les
  compte à part et propose de monter de sous-niveau à partir de 3.
- **Réalisation** : `grade` (`niveau-2/strategy.js`), `judgeMove` et `higherRules`
  (`simulateur/mentor.js`), compteur `ahead` de l'évaluation ; tests dans
  `tests/existants/avance.test.js`, `tests/simulateur/` ; une phrase dans C2.2 (« Pour retenir la grille »).
- **Limite** : une réponse plus large que l'étape peut être juste par hasard ; la mention et le
  décompte à part la rendent visible. Les Réflexes ne sont pas concernés : une seule bonne réponse
  par question (non vérifié question par question).
- **Bénéfices** : l'élève qui en sait plus n'est pas pénalisé ; il voit qu'il peut avancer.
- **Coûts** : S.
- **Rapport** : élevé.
- **Décision** : acceptée le 2026-11-17, simulateur compris.

### S-027 · Réflexes : renvoyer au paragraphe précis d'une section
- **Statut** : proposée · **Date** : 2026-11-15 · **Origine** : liens des Réflexes vers le cours
- **Constat** : les explications finissent par « Cours : C2.2. » ; 62 questions renvoient ainsi à
  toute la section C2.2, longue (grille, « Personne n'a relancé », « Face à une relance », « Pour
  retenir la grille »). Le cours a maintenant une ancre par paragraphe à titre en gras
  (`#cours/niveau-2/c2-2-…--face-a-une-relance`).
- **Proposition** : accepter « Cours : C2.2 « Face à une relance ». » dans l'explication (édité
  dans mentor) ; le lecteur mène au paragraphe, ou à la section si le titre n'existe pas.
- **Bénéfices** : l'élève tombe sur la règle qui explique sa réponse, sans chercher.
- **Coûts** : S. Une expression régulière dans `reflexes.js`, une fonction dans `cours.js` ;
  la mise à jour des explications côté mentor (ou `doc/leitner/questions.md` puis réimport).
- **Rapport** : élevé.
- **Premier pas** : la lecture côté poker, puis la reprise des 62 explications de C2.2.

### S-026 · Le niveau 4 ne gagne pas plus que le 3 contre des profils faibles
- **Statut** : proposée · **Date** : 2026-11-15 · **Origine** : partie de contrôle, partie 2 (étape 6 du plan des niveaux 5 et 6)
- **Constat** : contre la table rock, station, maniaque, rock, station (50 000 mains), le niveau 3
  gagne +74 BB/100 et le niveau 4 +71 (−2,5 ± 2,7). Le niveau 4 apporte la c-bet, la texture et le
  SPR, mais rien n'y gagne contre ces joueurs. Piste : face à une relance, top paire se couche
  quand le SPR dépasse 3 ; or le maniaque relance top paire, tirages et paires moyennes.
- **Proposition** : mesurer, par règle du niveau 4, ce qu'elle gagne ou perd contre chaque profil
  (comme `facts.ajustement` pour le niveau 5), puis décider s'il manque une règle au cours (par
  exemple dans le niveau 4) ou si l'écart est normal (le niveau 4 vise les joueurs corrects).
- **Bénéfices** : une progression des niveaux qui se voit aussi contre des joueurs faibles ;
  peut-être une règle du cours à préciser.
- **Coûts** : S. Une mesure, puis une décision.
- **Rapport** : élevé.
- **Premier pas** : compter les décisions du niveau 4 par règle (`raisons[0].code`) et le gain
  associé, contre le maniaque.

### S-025 · Étymologie à la première utilisation, maintenant que le texte renvoie au glossaire
- **Statut** : proposée · **Date** : 2026-11-15 · **Origine** : liens automatiques vers le glossaire
- **Constat** : le principe 1 de CLAUDE.md demande l'origine de chaque terme deux fois, dans le
  glossaire et entre parenthèses à sa première utilisation. Les 38 termes ajoutés au glossaire le
  2026-11-15 (brelan, full, tour d'enchères, flop sec…) n'ont pas encore leur parenthèse dans le
  texte. Depuis que chaque terme renvoie à sa ligne du glossaire, la parenthèse fait doublon et
  alourdit les phrases.
- **Proposition** : deux options. A : ajouter les 38 parenthèses manquantes (règle actuelle).
  B : réserver la parenthèse aux termes anglais et aux sigles (sens littéral utile à la lecture),
  et laisser l'étymologie des mots français au glossaire, joignable d'un clic.
- **Bénéfices** : A, cohérence avec la règle ; B, texte plus court, une seule source pour
  l'étymologie.
- **Coûts** : S. A, 38 retouches du doc ; B, modifier le principe 1 de CLAUDE.md.
- **Rapport** : élevé.
- **Premier pas** : choisir A ou B.

### S-031 · Expliquer les lettres des cartes dès le niveau 1
- **Statut** : faite (2026-11-18, commit à venir) · **Date** : 2026-11-18 · **Origine** : déplacement de « Notation des mains » en tête du niveau 2
- **Constat** : la notation courte (AKs, QQ+) est maintenant définie avant sa première utilisation,
  en tête du niveau 2. Mais les lettres anglaises des cartes (A, K, Q, J) servent dès C1.1
  (« A♠️ K♥️ ») et dans le tableau de C1.3 (« K K K K 4 »). Un jeu français marque R, D, V.
- **Proposition** : une phrase en C1.1, à la première carte écrite : « A = As, K = Roi (King),
  Q = Dame (Queen), J = Valet (Jack), T = 10 (Ten) ». La notation des mains du niveau 2 y renvoie.
- **Bénéfices** : aucun terme utilisé avant d'être expliqué, comme le demandent les principes de
  rédaction.
- **Coûts** : S. Une phrase dans le doc, puis `/publier-tutoriel`.
- **Rapport** : élevé.
- **Premier pas** : ajouter la phrase sous la liste des étapes de C1.1.
- **Décision** : acceptée le 2026-11-18. Paragraphe « Les cartes s'écrivent par leur initiale
  anglaise » en C1.1, avec l'étymologie et les symboles de couleur ; la notation du niveau 2
  renvoie à C1.1 ; ligne « Lettres des cartes » au glossaire.

### S-023 · Renvoyer vers la grille à colorier depuis le cours
- **Statut** : faite (2026-11-15, commit à venir) · **Date** : 2026-11-15 · **Origine** : ajout de l'annexe « Grille des mains à colorier »
- **Constat** : le niveau 2 demande trois fois de colorier la grille 13 × 13 (« Pour retenir la
  grille », étapes de l'escalier, case à cocher « Je colorie de mémoire… »), sans dire qu'une grille
  vierge est en annexe.
- **Proposition** : ajouter « (grille à imprimer en annexe) » avec un lien interne à ces endroits.
- **Bénéfices** : le lecteur trouve la grille au moment où il en a besoin.
- **Coûts** : S. Trois liens dans le doc ; vérifier que le générateur résout un lien vers une page
  d'annexe (il résout aujourd'hui les liens par titre de section h3).
- **Rapport** : élevé.
- **Premier pas** : un lien dans le paragraphe « Pour retenir la grille », puis `/publier-tutoriel`.
- **Décision** : acceptée le 2026-11-15. Deux liens (paragraphe sur les sous-niveaux sous « Pour
  retenir la grille », case « Je colorie de mémoire… ») ; le générateur résout maintenant un lien
  vers une grande partie par son titre.

### S-024 · Sous-niveaux cumulatifs du niveau 2
- **Statut** : faite (2026-11-15, commit à venir) · **Date** : 2026-11-15 · **Origine** : discussion
  sur la charge de mémorisation du niveau 2 (43 des 61 questions des Réflexes portent sur la grille C2.2)
- **Constat** : les étapes « Pour retenir la grille » n'existaient que dans « Quelle décision ? ».
  Les autres exercices, les Réflexes et le simulateur demandaient la grille complète d'emblée.
- **Proposition** : l'étape N devient le sous-niveau 2.N, choisi une fois et suivi partout
  (exercices, Réflexes, Indice, mentor et évaluation du simulateur). Cumulatif, choix libre ; les
  tests du niveau restent sur la grille complète. Banque : thème « Niveau 2.N — nom » ; mentor
  inchangé (thème en texte libre).
- **Bénéfices** : une petite quantité à retenir à la fois ; même stratégie partout à un moment donné.
- **Coûts** : M. `js/sous-niveaux.js`, réglage dans le shell, quatre exercices, simulateur, Profil,
  banque reclassée (61 questions, une colonne Sous-niveau), tests.
- **Rapport** : élevé.
- **Décision** : acceptée le 2026-11-15 (cumulatif, choix libre, évaluation au sous-niveau).
  Autres niveaux non découpés : le niveau 1 (C1.3, 31 questions) serait le candidat suivant.

### S-015 · Simulateur de table à 6 joueurs
- **Statut** : acceptée · **Date** : 2026-11-10 · **Origine** : demande de l'utilisateur
- **Constat** : l'application entraîne chaque compétence isolément ; rien ne les met en jeu
  ensemble, dans une main complète, face à des adversaires.
- **Proposition** : un onglet « Simulateur » : l'humain et 5 bots de niveaux 2 à 6 (mélangés
  possibles) ; modes sans aide, Indice, Mentor (verdicts conforme / défendable / erreur, avec la
  règle et la section du cours) ; évaluation des décisions en fin de partie. Tout dans le
  navigateur, bots algorithmiques ; une IA ne ferait éventuellement que rédiger le commentaire.
  Idées associées, intégrées au plan : chaque règle du cours écrite comme une fonction qui renvoie
  sa raison (une seule source de vérité pour bots, indice, mentor et tests) ; donnes tirées
  d'une graine, pour rejouer une main à l'identique.
- **Bénéfices** : le joueur pratique tout le cours en situation ; retour immédiat et expliqué.
- **Coûts** : L. Moteur de jeu (pots annexes), règles postflop des niveaux 4 à 6, règles
  manquantes à écrire d'abord dans le cours.
- **Rapport** : moyen (élevé pour les phases 1 à 3).
- **Premier pas** : [`plan-simulateur.md`](plan-simulateur.md), phase 0 (S-016) puis phase 1.
- **Décision** : 2026-11-10, acceptée. Pas de serveur ; Laraskel écarté pour cette
  fonctionnalité (à reconsidérer seulement avec S-012 B ou un relais vers une IA).

- **Note du 2026-11-15** : chaque niveau du cours commence maintenant par ses règles complètes (« Règles du niveau N »). Celles des niveaux 4 à 6 donnent la base des bots et du mentor de la phase 5 ; le niveau 1 est déjà jugé avec les siennes (étape 0 de la grille). Niveau 4 codé le même jour (`regles/postflop4.js`, bots, Indice, mentor ; voir `doc/plan-simulateur.md`, phase 5).
### S-022 · Exercice d'entraînement « Comparer deux mains » au niveau 1
- **Statut** : faite (commit « Niveau 1 : test 5 et exercice « Comparer deux mains » ») · **Date** : 2026-11-14 · **Origine** : ajout du test 5 du niveau 1
- **Constat** : le test 5 (comparer deux mains proches) n'a pas d'exercice correspondant dans
  l'onglet Exercices : le joueur découvre ce type de question au moment d'être noté.
- **Proposition** : un exercice qui réutilise `questions()` et `explanation()` de
  `web/niveau-1/comparaison.js`, une question à la fois, correction immédiate.
- **Bénéfices** : entraînement illimité avant le test ; aucune logique nouvelle.
- **Coûts** : S (un fichier dans `practice/`, une ligne dans `niveau.js`).

### S-032 · Annexe « Aide-mémoire », une page par niveau
- **Statut** : faite (2026-11-19, commit à venir) · **Date** : 2026-11-19 · **Origine** : demande d'une fiche des règles du niveau 2
- **Constat** : les règles d'un niveau sont dispersées entre « Règles du niveau N » et les sections.
- **Proposition** : une annexe « Aide-mémoire » avec une page par niveau : tableaux et consignes, sans explication.
- **Bénéfices** : une fiche à imprimer et garder à côté de l'écran.
- **Coûts** : S. Six sections dans le doc, option `decouper` de `tools/cours_html.py` : une page du cours par niveau (`#cours/aide-memoire-niveau-N`), avec Précédent / Suivant et la couleur du niveau.
- **Rapport** : élevé.
- **Décision** : acceptée le 2026-11-19. Pages 37 à 42 du PDF.

### S-033 · Renvoyer vers l'aide-mémoire depuis chaque niveau
- **Statut** : reportée (2026-12-06) : S-038 met ce lien dans « Ce que vous devez retenir » ; fait pour les niveaux 2 à 6 ; reste le niveau 1, qui garde ses règles en tête · **Date** : 2026-11-19 · **Origine** : S-032
- **Constat** : rien dans le niveau ne signale que son résumé est en annexe.
- **Proposition** : en fin de « Règles du niveau N », un lien « Résumé : Aide-mémoire, niveau N ».
- **Bénéfices** : l'élève trouve la fiche au moment où il lit les règles.
- **Coûts** : S. Six liens dans le doc, puis `/publier-tutoriel`.
- **Rapport** : élevé.
- **Premier pas** : le lien du niveau 2.

### S-049 · Page « De l'exercice à la table »
- **Statut** : faite · **Date** : 2026-12-25 · **Origine** : comme S-047
- **Réalisation** : page annexe du cours, liée depuis le mode d'emploi et les exercices des niveaux 2
  et 3 : pourquoi c'est plus dur à la table, quatre questions avant chaque coup, un seul objectif par
  session, étapes du simulateur à la vraie table.

### S-038 · Définir avant d'utiliser : introduction générale, « Ce que vous devez retenir » en fin de niveau
- **Statut** : faite (2026-12-06 : niveaux 3 et 2, commit 9a5bf3c ; niveaux 4 à 6, commit à venir) · **Date** : 2026-12-06 · **Origine** : remarque de l'utilisateur
- **Constat** : chaque niveau commence par « Règles du niveau N », écrites avec des notions définies
  plus loin dans le chapitre (au niveau 3 : outs, équité, équité requise, avant C3.1 à C3.3). Le
  lecteur les apprend par cœur ou les saute. Les règles précises existent aussi dans l'annexe
  Aide-mémoire (S-032).
- **Proposition** : en tête de niveau, l'objectif et « Ce que change ce niveau », en langage courant ;
  en fin de niveau, avant les exercices, une section « Ce que vous devez retenir » : quelques points
  qui renvoient aux sections (C3.1…), sans réécrire les règles, et un lien vers l'Aide-mémoire du
  niveau, seule rédaction des règles précises.
- **Bénéfices** : chaque notion est définie avant d'être utilisée ; ordre comprendre, retenir,
  s'entraîner, se tester ; les règles ne sont pas écrites une fois de plus.
- **Coûts** : M pour les cinq niveaux. Attention : les « Règles du niveau 4 » à 6 sont citées par
  le simulateur (`web/simulateur/regles/postflop4.js`, `niveau5.js`, `niveau6.js`), leurs tests
  et `web/niveau-2/aide.js` ; mettre à jour ces commentaires si le titre disparaît. Le niveau 1
  garde ses règles en tête (on joue dès ce niveau).
- **Rapport** : élevé.
- **Premier pas** : fait aux niveaux 3 et 2. Au niveau 2, la définition du limp (étymologie à la
  première utilisation) est passée des règles supprimées à « Ce que change ce niveau » ; le filet
  (sous-niveau 2.0) reste en tête, car on l'applique dès la première partie. Niveaux 4 à 6 : les
  commentaires du simulateur et de ses tests renvoient maintenant à l'annexe Aide-mémoire.

### S-039 · Un onglet « Aide-mémoire » dans chaque niveau
- **Statut** : faite · **Date** : 2026-12-06 · **Origine** : ajout de l'onglet « Cours » aux pages de niveau
- **Constat** : chaque page de niveau a maintenant un onglet « Cours » (`renderLevelCours`, `web/js/cours.js`).
  Seul le niveau 2 a un onglet « Aide-mémoire » (`web/niveau-2/aide.js`) ; pour les niveaux 1 et 3 à 6,
  la fiche n'existe que dans l'annexe du cours (pages `aide-memoire-niveau-N`), vers laquelle renvoie
  « Ce que vous devez retenir » (S-038), ce qui fait quitter la page du niveau.
- **Proposition** : un onglet « Aide-mémoire » commun (`js/shell.js`) qui affiche la page
  `aide-memoire-niveau-N` du cours, sauf au niveau 2 qui garde le sien (grilles générées depuis
  `strategy.js`).
- **Bénéfices** : la fiche du niveau à un clic, sans quitter le niveau ; même source que le PDF.
- **Coûts** : S. Une fonction proche de `renderLevelCours`, un onglet ; le test de fumée visite déjà
  tous les onglets.
- **Rapport** : élevé.
- **Premier pas** : l'onglet pour le niveau 3.
- **Décision** : 2026-12-11, demandée et réalisée (commit f62fda1) pour les niveaux 1 à 5 ; pas
  d'onglet au niveau 6, dont l'annexe parle surtout d'études et de mesures. Différence avec la
  proposition : le niveau 2 n'a plus d'onglet à part. Il affiche aussi l'annexe, plus la grille
  coloriée (`completerAide`) ; ses tableaux générés depuis `strategy.js` (S-029) sont retirés.

### S-040 · Lien « Niveau suivant » en bas de l'onglet Cours
- **Statut** : proposée · **Date** : 2026-12-06 · **Origine** : redirection des pages de niveau du cours vers l'onglet Cours
- **Constat** : `#cours/niveau-N` ouvre maintenant l'onglet Cours du niveau (`js/app.js`), sans la barre
  Précédent / Suivant du cours. La lecture à la suite s'arrête à la fin de chaque niveau.
- **Proposition** : en bas de `renderLevelCours` (`web/js/cours.js`), un lien « Niveau suivant → »
  vers `#niveau-(N+1)/cours` (et « ← Niveau précédent »), le niveau 6 menant aux annexes.
- **Bénéfices** : on relit le cours d'un bout à l'autre sans repasser par le sommaire.
- **Coûts** : S.
- **Rapport** : élevé.
- **Premier pas** : le lien « Niveau suivant ».

### S-034 · Une seule source pour les chiffres de l'aide-mémoire
- **Statut** : faite · **Date** : 2026-11-19 · **Origine** : S-032
- **Constat** : les grilles et seuils sont maintenant écrits trois fois : sections du cours, annexe
  Aide-mémoire, onglet Aide-mémoire de l'application (généré depuis `strategy.js`, S-029). Un changement
  de règle oublié dans l'annexe passera inaperçu.
- **Proposition** : un test qui lit `web/cours/contenu.js` et compare les tableaux de l'annexe aux
  valeurs de `strategy.js` (grille par position, tableau des relances, équités requises).
- **Bénéfices** : cours, annexe et application restent d'accord, comme le demande CLAUDE.md.
- **Coûts** : M. Analyse des tableaux HTML de l'annexe.
- **Rapport** : moyen.
- **Premier pas** : comparer la grille d'ouverture du niveau 2.
- **Décision** : 2026-12-11, réalisée avec S-039 (commit f62fda1). L'onglet affiche maintenant
  l'annexe : il n'y a plus que deux sources (cours et `strategy.js`).
  `tests/existants/aide-memoire.test.js` compare les tableaux des familles et des relances de
  l'annexe du niveau 2 aux listes de `strategy.js`. Pas encore couvert : les équités requises du
  niveau 3.

### S-035 · Mieux expliquer la top paire
- **Statut** : faite (2026-11-19, commit à venir) · **Date** : 2026-11-19 · **Origine** : question de l'utilisateur (88 sur A♣ 6♥ J♦)
- **Constat** : la définition existe (C2.3 dans une case de tableau, C4.1, glossaire), mais sans
  exemple dans le cours. Le cas « paire servie sous la carte haute » (88 sur A J 6) n'apparaît nulle
  part. Le cours dit « paire en main », C3.2 et le simulateur « paire servie » ; le glossaire omet
  la paire servie au-dessus du tableau. Réflexes : 3 questions (N2-53 à N2-55), explications d'un mot.
- **Proposition** : paragraphe « Top paire ou pas ? » sous le tableau de C2.3 (4 exemples, dont
  88 sur A J 6) ; « paire servie » partout ; glossaire complété ; 3 questions Réflexes de plus
  (paire servie sous la carte haute, paire du tableau seul, deuxième paire) avec explication en une phrase.
- **Bénéfices** : la notion qui décide de presque toutes les actions après le flop aux niveaux 2 à 5.
- **Coûts** : S. Doc + `/publier-tutoriel`, lignes du CSV des Réflexes et leurs images.
- **Rapport** : élevé.
- **Premier pas** : le paragraphe d'exemples en C2.3.

### S-041 · Historique des mains du simulateur
- **Statut** : en cours (étapes 1 et 2 faites) · **Date** : 2026-12-09 · **Origine** : demande de l'utilisateur
- **Proposition** : garder toutes les mains jouées, les revoir, les rejouer, les exporter en texte.
  1. Enregistrer chaque main en peu de place (graine, bouton, tapis, actions, avis du mentor sur vos
     coups) avec le résumé de la partie ; le moteur la reconstruit (`archive.js`). Faite. Les
     actions sont gardées, pas seulement la graine : la main reste la même quand les règles des
     bots changent.
  2. Page Profil, « Voir » : les mains d'une partie et le journal de chacune, verdict par coup
     (`revue.js`). Faite.
  3. Exports texte, une main, une partie ou tout l'historique : le journal en français d'abord,
     puis le format « hand history » des sites en ligne (lisible par les logiciels d'analyse).
     Boutons « Rejouer cette partie » (graine) et « Rejouer cette main ». Relecture pas à pas sur
     la table. Proposée.
- **Bénéfices** : revoir ses erreurs après coup ; me soumettre une main ; sauvegarde.
- **Coûts** : M en tout. Stockage : environ 80 octets par main sans erreur ; mains gardées pour les
  50 dernières parties (`MAX_DETAIL`), retirées des plus anciennes si le stockage est plein.
- **Rapport** : élevé.

### S-042 · Enregistrer les parties sans limite ou interrompues
- **Statut** : refusée · **Date** : 2026-12-09 · **Origine** : S-041
- **Constat** : une partie n'est enregistrée que quand sa dernière main est jouée. Une partie
  « Sans limite » ne l'est jamais ; une partie abandonnée (« Nouvelle partie », page quittée) non plus.
- **Proposition** : enregistrer aussi, avec la mention « interrompue », une partie d'au moins
  quelques mains quand on en commence une autre ou à l'évaluation demandée.
- **Bénéfices** : « toutes les parties jouées » sont vraiment dans l'historique.
- **Coûts** : S. Attention aux doublons (enregistrer une seule fois, mettre à jour ensuite).
- **Rapport** : élevé.
- **Décision** (2026-12-09) : refusée par l'utilisateur : on ne garde pas les parties interrompues.
  Seules les parties terminées entrent dans l'historique.

### S-047 · Exercice « Quelle règle ? »
- **Statut** : faite · **Date** : 2026-12-25 · **Origine** : l'utilisateur sait les règles des premiers
  niveaux mais ne fait pas le lien en partie réelle
- **Constat** : chaque exercice annonce déjà la règle à utiliser ; rien n'entraînait à la reconnaître.
- **Réalisation** : `web/simulateur/exercice-regle.js`, situations tirées de mains entre bots
  (`situations.js`), règle attendue déduite du conseil du bot (`annonce.js`).

### S-048 · Simulateur : réglage « J'annonce »
- **Statut** : faite · **Date** : 2026-12-25 · **Origine** : comme S-047
- **Réalisation** : la règle se choisit avant le coup (touches 1 à 4) ; l'évaluation sépare les règles
  non reconnues des règles mal appliquées. Reste possible : l'après-flop du niveau 4 et plus.

## 6. Transverses

### S-017 · Réparer le contrôle « null / undefined / NaN affichés » du test de fumée
- **Statut** : faite (commit à venir) · **Date** : 2026-11-11 · **Origine** : code couleur des niveaux
- **Constat** : un « null » s'affichait sous le titre du sommaire du cours, du Profil et des pages
  du cours sans niveau (`append` natif dans l'en-tête de `app.js`). `tools/verifier_web.mjs` a un
  contrôle prévu pour ça, mais il passait sans rien voir : l'expression régulière est écrite dans
  une chaîne de gabarit (`CHECK`), où `\b` devient le caractère « retour arrière ». Le contrôle
  n'a donc jamais rien pu trouver depuis sa création.
- **Proposition** : écrire `\\b` dans la chaîne, comme `\\d` pour le contraste.
- **Bénéfices** : le contrôle fonctionne enfin ; il attrape une erreur visible et récurrente.
- **Coûts** : S. Deux caractères.
- **Rapport** : élevé.
- **Décision** : 2026-11-11, faite à la demande. Vérifiée en remettant volontairement le « null »
  dans l'en-tête : le test de fumée le signale, puis passe une fois l'en-tête corrigé.

### S-018 · Identifiant stable des questions dans le format d'échange de mentor
- **Statut** : faite (mentor : PRD banques 0.3, lot B1.1 ; poker : commit à venir) · **Date** : 2026-11-11 · **Origine** : lecteur des Réflexes
- **Constat** : le CSV de mentor n'a pas d'identifiant de question. Poker rattache donc la progression au type et à l'énoncé : corriger un énoncé dans mentor remet la question à zéro. Pour que les énoncés restent uniques, l'export ajoute l'ID du brouillon (« Quelle main ? (N1-13) »), visible par l'étudiant.
- **Proposition** : une colonne facultative `reference` dans le format d'échange de mentor (PRD banques §8), conservée à l'import et à l'export ; poker l'utilise comme identifiant quand elle existe.
- **Bénéfices** : progression conservée après une correction ; plus d'ID dans les énoncés.
- **Coûts** : S dans mentor (une colonne, avant l'étape B5) ; S dans poker.
- **Rapport** : élevé.

### S-019 · Réflexes : progression dans le code de transfert
- **Statut** : proposée · **Date** : 2026-11-11 · **Origine** : lecteur des Réflexes
- **Constat** : la progression des Réflexes est dans la sauvegarde en fichier, pas dans le code de transfert.
- **Proposition** : ajouter les suites au code (boîte par question, compacte), fusion par `mergeSuites`.
- **Bénéfices** : changer d'appareil sans perdre ses boîtes. **Coûts** : S. **Rapport** : élevé.

### S-020 · Réflexes : chronomètre facultatif
- **Statut** : proposée · **Date** : 2026-11-11 · **Origine** : lecteur des Réflexes
- **Constat** : le but est la réponse immédiate, mais rien ne mesure le temps.
- **Proposition** : chronomètre facultatif de 10 s par question (règles de mentor §7.7 : sans réponse à temps, la question est fausse).
- **Bénéfices** : entraîne vraiment le réflexe. **Coûts** : S. **Rapport** : moyen.
- **Note (2026-12-04)** : règle décidée pour les exercices et les tests : le chronomètre est désactivé par défaut (le défilement des secondes stresse sans rendre meilleur). Le joueur l'active s'il le veut ; seulement dans ce cas, une réponse trop lente compte faux. Les Réflexes suivraient la même règle (`CHRONO` et `judgeTime` dans `web/js/serie.js`).

### S-036 · Réflexes : énoncés distincts dans la banque
- **Statut** : proposée · **Date** : 2026-11-25 · **Origine** : « trois fois la même question à la suite » dans les Réflexes
- **Constat** : beaucoup de questions partagent mot pour mot leur énoncé et ne diffèrent que par l'image (14 « vous êtes au CO… que faites-vous ? », 11 au bouton, 10 « quelle combinaison… »). L'élève les prend pour une seule question répétée.
- **Proposition** : dans mentor, préciser l'énoncé (la main, la position ou le tableau en texte), pour qu'on reconnaisse chaque question sans l'image.
- **Bénéfices** : séries moins monotones ; questions lisibles aussi sans image. **Coûts** : M (côté mentor, ~120 questions). **Rapport** : moyen.

### S-037 · Réflexes : pas de répétition dans une séance
- **Statut** : faite (commit b10921e) · **Date** : 2026-11-25 · **Origine** : même signalement
- **Constat** : la séance était mélangée au hasard (3 énoncés identiques de suite dans 33 à 63 % des parcours de 8 séances) ; une erreur était reposée jusqu'à être réussie, aussitôt si c'était la dernière question.
- **Proposition** : `spread` dans `leitner.js` (énoncés identiques jamais côte à côte quand c'est possible) ; une seule reprise par erreur, jamais à la suite. Écart assumé avec mentor, noté en tête du module.
- **Bénéfices** : plus de « même question trois fois ». **Coûts** : S. **Rapport** : élevé.

### S-021 · Ordre des propositions d'un QCM dans le format d'échange de mentor
- **Statut** : faite (mentor : PRD banques 0.3, lot B1.1 ; poker : commit à venir) · **Date** : 2026-11-11 · **Origine** : question « Quelle est cette combinaison ? » des Réflexes
- **Constat** : le CSV de mentor range la bonne réponse, puis les mauvaises ; l'ordre d'affichage voulu est perdu. Avec `melange` à `non`, la bonne réponse sortait donc toujours en premier (défaut corrigé dans poker en mélangeant tout). Or certaines listes ont un ordre utile : les 10 combinaisons dans l'ordre du classement, « A · B · Partage », « Relancer · Suivre · Se coucher ».
- **Proposition** : dans mentor, une colonne facultative `ordre` (liste des propositions dans l'ordre d'affichage), utilisée quand `melange` vaut `non` ; poker la lit de même.
- **Bénéfices** : listes stables, plus rapides à lire ; la position du bouton devient un repère (réflexe).
- **Coûts** : S dans mentor (format et affichage QCM), S dans poker. **Rapport** : moyen.

### S-030 · Test de fumée : signaler un message « Impossible de charger » affiché
- **Statut** : proposée · **Date** : 2026-11-17 · **Origine** : une parenthèse de trop dans
  `niveau-2/aide.js` empêchait tout le niveau 2 de se charger ; le test de fumée annonçait
  « Aucun problème » (l'erreur était attrapée par `app.js` et affichée, sans trace en console).
- **Déjà fait** : `app.js` écrit l'erreur en console (`console.error`) pour le cours, le simulateur
  et les niveaux ; le test de fumée la signale (vérifié en remettant la faute).
- **Proposition** : en plus, chercher dans chaque vue un `.form-message` qui commence par
  « Impossible de charger », pour ne pas dépendre d'un `console.error` qu'on pourrait oublier
  dans un futur `catch`.
- **Bénéfices** : filet de plus, indépendant du code de l'application.
- **Coûts** : S, quelques lignes dans `CHECK` de `tools/verifier_web.mjs`.
- **Rapport** : moyen (le `console.error` couvre déjà les cas connus).
- **Premier pas** : ajouter la recherche dans `CHECK`, vérifier avec une faute volontaire.

## 7. Idées pour d'autres projets

### S-009 · Générateur générique « Claude Doc → site à pages »
- **Statut** : faite en partie · **Date** : 2026-11-09 · **Origine** : création du cours HTML
- **Constat** : `tools/cours_html.py` résout des problèmes communs à tout doc publié en site :
  découpage par titres, images, liens internes, sommaire, navigation précédent/suivant.
  Il est écrit pour ce doc seulement (`PAGES`, `BLOBS`, `STAIRS`).
- **Proposition** : en tirer un outil réutilisable, avec la configuration propre à chaque doc
  dans un petit fichier.
- **Bénéfices** : publier d'autres tutoriels ou documentations sans repartir de zéro.
- **Coûts** : M. Généraliser sans alourdir ; maintenir un outil de plus.
- **Rapport** : faible pour ce projet.
- **Premier pas** : attendre un deuxième besoin réel avant de généraliser.
- **Décision** : 2026-11-09, réalisée en partie, à la demande. Tout ce qui est propre au doc est
  sorti dans `tools/cours_config.json` (pages, images, couverture, escaliers, auteur, sortie) ;
  `tools/cours_html.py` prend la configuration en second argument. Pas d'outil séparé ni de
  paquet : la recommandation d'attendre un deuxième besoin réel reste valable pour la suite.

## Archive

(vide)
