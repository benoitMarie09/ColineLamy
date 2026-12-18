# Portfolio Jekyll — Plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site portfolio Jekyll en trois catégories, dont les contenus sont éditables dans Pages CMS, publié sur `https://<compte>.github.io/portfolio/`.

**Architecture:** Un travail correspond à un fichier Markdown dans la collection `_travaux` (sans page de sortie). Les textes du site sont dans `_data/site.yml`. Trois pages de catégorie partagent un layout qui affiche une grille en colonnes et une visionneuse `<dialog>` pilotée par l'ancre de l'URL. Toute l'apparence passe par les variables de `assets/css/theme.css`.

**Tech Stack:** Jekyll via la gem `github-pages`, avec le Ruby 3.3 local et Bundler, les gems étant installées dans `vendor/bundle` du projet. HTML, CSS et JS sans framework. Tests avec `node --test` (Node 24, aucune dépendance) sur le HTML généré dans `_site/`. Contrôles visuels dans le navigateur intégré.

**Spec:** `docs/superpowers/specs/2026-12-18-portfolio-design.md`

## Global Constraints

- Répertoire : `/home/ben/Perso/portfolio`. Dépôt git local initialisé sur la branche `main`. **Jamais de `git push`** : la personne pousse elle-même.
- Messages de commit : en anglais, au format Conventional Commits en minuscules (`feat(ui): …`), titre de 50 caractères au plus, **sans trailer `Co-Authored-By`**.
- Pas de commentaires dans le code. Textes visibles en français.
- `baseurl: /portfolio`. Tout lien ou chemin d'image en Liquid passe par `| relative_url`. Pages CMS enregistre des chemins `/images/...`.
- Aucun plugin hors liste GitHub Pages, aucune dépendance JS ou CSS externe, aucun appel à un service tiers (polices comprises).
- Catégories fixes : `dessin`, `illustration`, `communication`.
- Couleurs, arrondis, ombres et polices : uniquement via des variables de `theme.css`. Les autres feuilles CSS n'utilisent que des `var(--…)`.
- Images en `loading="lazy"` (sauf la visionneuse) et jamais recadrées dans les grilles (pas de `object-fit: cover` sur les travaux).
- Le contenu d'exemple est explicitement marqué « Exemple » dans les titres.

## Review Focus

1. Un travail qui n'a que les champs obligatoires (titre, catégorie, une image) n'affiche ni ligne d'informations vide ni séparateur orphelin. Testé en tâche 3.
2. Un travail sans `ordre` apparaît après ceux qui en ont un. Testé en tâche 3.
3. Une catégorie sans aucun travail affiche le message « Travaux à venir. » au lieu d'une grille vide. Testé en tâche 3.
4. Une ancre qui ne correspond à aucun travail (lien ancien ou faute de frappe) n'ouvre rien et ne provoque aucune erreur en console. Vérifié en tâche 4.
5. Une photo, un CV ou un réseau non renseigné dans `site.yml` fait disparaître l'élément correspondant, sans lien cassé. Testé en tâche 5.

---

## Structure des fichiers

```
_config.yml              configuration Jekyll (baseurl, collection travaux)
Gemfile                  gem github-pages + webrick
.gitignore               _site, vendor, .bundle, .jekyll-cache, node_modules
package.json             script "test"
scripts/build.sh         installation des gems + build Jekyll
scripts/serve.sh         serveur local sur le port 4000
_layouts/defaut.html     squelette HTML commun (head, en-tête, pied)
_layouts/categorie.html  grille + visionneuse d'une catégorie
_includes/entete.html    nom + navigation
_includes/travail.html   une vignette de travail et son <template>
index.html               accueil
dessin.html, illustration.html, communication.html   pages de catégorie (front matter seul)
a-propos.html, contact.html
_data/site.yml           textes du site (éditable Pages CMS)
_travaux/*.md            un travail par fichier (éditable Pages CMS)
images/                  médias Pages CMS ; images/exemples/ pour le contenu factice
assets/css/theme.css     variables du thème
assets/css/style.css     mise en page, n'utilise que les variables
assets/js/visionneuse.js visionneuse
.pages.yml               configuration Pages CMS
tests/*.test.js          tests node sur _site/
README.md                guide utilisateur en français
```

---

### Task 1 : socle Jekyll, build local, thème

**Files:**
- Create: `.gitignore`, `Gemfile`, `_config.yml`, `package.json`, `scripts/build.sh`, `scripts/serve.sh`, `_layouts/defaut.html`, `_includes/entete.html`, `index.html` (provisoire), `_data/site.yml` (champ `nom` seul pour l'instant), `assets/css/theme.css`, `assets/css/style.css`
- Test: `tests/socle.test.js`, `tests/outils.js`

**Interfaces:**
- Produces:
  - `tests/outils.js` exporte `lire(chemin: string): string`, qui renvoie le contenu de `_site/<chemin>` (par exemple `lire('index.html')`).
  - Layout `defaut`, avec `page.title` facultatif. Le `<title>` vaut `{{ page.title }} · {{ site.data.site.nom }}`, ou seulement le nom si `page.title` est absent.
  - `site.data.site.nom`.
  - Les variables CSS listées à l'étape 4.

- [ ] **Step 1 : initialiser le dépôt et committer la spec**

```bash
cd /home/ben/Perso/portfolio && git init -b main && git add docs && git commit -m "docs: add portfolio design and plan"
```

- [ ] **Step 2 : écrire le test en échec `tests/socle.test.js`**

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

test('accueil lie le thème sous le baseurl', () => {
  const html = lire('index.html');
  assert.match(html, /href="\/portfolio\/assets\/css\/theme\.css"/);
  assert.match(html, /href="\/portfolio\/assets\/css\/style\.css"/);
  assert.match(html, /<html lang="fr">/);
});

test('en-tête affiche le nom et la navigation', () => {
  const html = lire('index.html');
  assert.match(html, /href="\/portfolio\/a-propos\/"/);
  assert.match(html, /href="\/portfolio\/contact\/"/);
});
```

`package.json` : `{"type": "module", "private": true, "scripts": {"test": "scripts/build.sh && node --test tests/"}}`.

- [ ] **Step 3 : lancer le test et vérifier qu'il échoue**

Run: `node --test tests/`
Expected: FAIL (`ENOENT … _site/index.html`)

- [ ] **Step 4 : implémenter le socle**

- `Gemfile` : `source "https://rubygems.org"`, `gem "github-pages", group: :jekyll_plugins`, `gem "webrick"`.
- `scripts/build.sh` (exécutable) :

```bash
#!/bin/sh
set -e
cd "$(dirname "$0")/.."
export BUNDLE_PATH=vendor/bundle
bundle install --quiet
bundle exec jekyll build
```

- `scripts/serve.sh` : même début, puis `bundle exec jekyll serve --livereload`.
- Prérequis : la commande `bundle` (paquet Debian `ruby-bundler`), `ruby-dev`, `gcc` et `make` pour les extensions natives.
- `_config.yml` : `title`, `lang: fr`, `baseurl: /portfolio`, `url: "https://COMPTE.github.io"`, `collections: { travaux: { output: false } }`, `exclude: [docs, tests, scripts, package.json, package-lock.json, README.md, node_modules, vendor]`.
- `defaut.html` : `<html lang="fr">`, meta viewport, liens vers `theme.css` puis `style.css`, `{% include entete.html %}`, `<main>{{ content }}</main>` et un pied de page minimal.
- `entete.html` : nom lié à l'accueil, liens « À propos » (`/a-propos/`) et « Contact » (`/contact/`).
- `theme.css` contient uniquement `:root { … }` avec ces variables et valeurs de départ :

| Variable | Valeur |
|---|---|
| `--couleur-fond` | `#fbf7f2` |
| `--couleur-surface` | `#ffffff` |
| `--couleur-texte` | `#3a3346` |
| `--couleur-texte-doux` | `#6f6880` |
| `--couleur-primaire` | `#8b6fc6` |
| `--couleur-secondaire` | `#8fb996` |
| `--couleur-accent` | `#f2a65a` |
| `--rayon` | `22px` |
| `--rayon-petit` | `12px` |
| `--ombre` | `0 6px 24px rgb(58 51 70 / 0.08)` |
| `--police-titres` | `ui-rounded, "SF Pro Rounded", "Nunito", system-ui, sans-serif` |
| `--police-texte` | `ui-rounded, "Nunito", system-ui, sans-serif` |
| `--largeur-max` | `1200px` |
| `--espace` | `1.5rem` |

  La police reste celle du système (pas de téléchargement ni d'appel externe). Le README expliquera comment en ajouter une.
- `style.css` : base typographique, conteneur centré (`--largeur-max`), en-tête. N'utilise que les variables du thème.

- [ ] **Step 5 : construire et lancer les tests**

Run: `npm test`
Expected: le build Jekyll se termine sans erreur et les 2 tests passent. Le premier lancement installe les gems dans `vendor/bundle`.

- [ ] **Step 6 : commit**

```bash
git add -A && git commit -m "feat: add jekyll skeleton and theme"
```

---

### Task 2 : données du site et accueil

**Files:**
- Modify: `_data/site.yml`, `index.html`, `assets/css/style.css`
- Create: `images/exemples/couverture-dessin.svg`, `couverture-illustration.svg`, `couverture-communication.svg`
- Test: `tests/accueil.test.js`

**Interfaces:**
- Produces, dans `_data/site.yml` (même schéma que `.pages.yml` en tâche 6) :

```yaml
nom: "Prénom Nom (exemple)"
accroche: "Dessin · Illustration · Graphisme"
categories:
  dessin:        { titre: "Dessin", phrase: "Tableaux", couverture: "/images/exemples/couverture-dessin.svg" }
  illustration:  { titre: "Illustration", phrase: "Livres jeunesse, affiches", couverture: "/images/exemples/couverture-illustration.svg" }
  communication: { titre: "Communication", phrase: "Affiches, étiquettes, création digitale", couverture: "/images/exemples/couverture-communication.svg" }
presentation: "Texte de présentation d'exemple."
photo: ""
cv: ""
email: "exemple@example.com"
reseaux:
  - { libelle: "Instagram", url: "https://instagram.com/exemple" }
```

- [ ] **Step 1 : écrire le test en échec `tests/accueil.test.js`**

```js
test('accueil affiche nom, accroche et trois vignettes dans l’ordre', () => {
  const html = lire('index.html');
  assert.match(html, /Prénom Nom \(exemple\)/);
  assert.match(html, /Dessin · Illustration · Graphisme/);
  const liens = [...html.matchAll(/class="categorie-carte"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="categorie-carte"/g)]
    .map(m => m[1] ?? m[2]);
  assert.deepEqual(liens, ['/portfolio/dessin/', '/portfolio/illustration/', '/portfolio/communication/']);
  assert.match(html, /src="\/portfolio\/images\/exemples\/couverture-dessin\.svg"/);
});
```

- [ ] **Step 2 : lancer le test et vérifier qu'il échoue**

Run: `npm test`
Expected: FAIL sur `accueil affiche…`

- [ ] **Step 3 : implémenter l'accueil**

`index.html` utilise le layout `defaut`. Il affiche le nom et l'accroche, puis une boucle sur `['dessin','illustration','communication']` (ordre fixe) qui produit pour chaque catégorie un `<a class="categorie-carte" href="{{ '/' | append: cle | append: '/' | relative_url }}">` contenant l'image de couverture (`relative_url`) ainsi que le titre et la phrase. Les cartes sont grandes et arrondies (`--rayon`), avec une ombre douce. Elles s'affichent sur 3 colonnes sur ordinateur et sur 1 colonne sous 700px, avec une légère élévation au survol. Chaque carte a une couleur de liseré différente : primaire, secondaire et accent. Les SVG de couverture sont des aplats aux couleurs du thème, avec le libellé « Exemple ».

- [ ] **Step 4 : lancer les tests et vérifier qu'ils passent**

Run: `npm test`
Expected: PASS

- [ ] **Step 5 : commit**

```bash
git add -A && git commit -m "feat(ui): add home page with category cards"
```

---

### Task 3 : collection des travaux et pages de catégorie

**Files:**
- Create: `_layouts/categorie.html`, `_includes/travail.html`, `dessin.html`, `illustration.html`, `communication.html`, des fichiers `_travaux/*.md` d'exemple, des SVG `images/exemples/*.svg` de proportions variées (portrait, paysage, carré)
- Modify: `assets/css/style.css`
- Test: `tests/categories.test.js`

**Interfaces:**
- Consumes: le layout `defaut` et `site.data.site.categories[cle]`.
- Produces:
  - Le front matter d'un travail : `titre` (string), `categorie` (`dessin|illustration|communication`), `images` (liste de chemins), et en facultatif `description`, `annee`, `technique`, `format`, `client`, `ordre` (number).
  - L'ancre d'un travail = `travail.slug` (le nom du fichier sans extension).
  - Le markup de `_includes/travail.html`, que la tâche 4 consomme :

```html
<article class="travail" data-slug="{{ slug }}">
  <a class="travail__lien" href="#{{ slug }}">
    <img src="{{ premiere | relative_url }}" alt="{{ titre }}" loading="lazy">
    <span class="travail__titre">{{ titre }}</span>
    <!-- si N > 1 : --><span class="travail__compteur">N images</span>
  </a>
  <template class="travail__contenu">
    <!-- pour chaque image i : -->
    <img src="…relative_url…" alt="{{ titre }} — image i/N">
    <div class="travail__infos">
      <h2>{{ titre }}</h2>
      <!-- si au moins un champ méta : --><p class="travail__meta">annee · technique · format · client (champs présents seulement)</p>
      <!-- si description : --><p class="travail__description">description | newline_to_br</p>
    </div>
  </template>
</article>
```

  - Une page de catégorie se résume à son front matter : `layout: categorie`, `categorie: dessin`, `title: Dessin`, `permalink: /dessin/`.

Contenu d'exemple à créer, avec des titres tous préfixés « Exemple — » :
- `dessin` : `exemple-tableau-1.md` (`ordre: 1`, tous les champs), `exemple-tableau-2.md` (`ordre: 2`, portrait), `exemple-tableau-sans-ordre.md` (sans `ordre`, champs obligatoires seuls).
- `illustration` : `exemple-livre-jeunesse.md` (4 images, `client`), `exemple-affiche.md`.
- `communication` : **aucun travail**, pour vérifier l'état vide.

- [ ] **Step 1 : écrire les tests en échec `tests/categories.test.js`**

```js
const slugs = html => [...html.matchAll(/data-slug="([^"]+)"/g)].map(m => m[1]);

test('tri par ordre, travaux sans ordre en dernier', () => {
  assert.deepEqual(slugs(lire('dessin/index.html')),
    ['exemple-tableau-1', 'exemple-tableau-2', 'exemple-tableau-sans-ordre']);
});

test('lien direct et compteur pour un travail multi-images', () => {
  const html = lire('illustration/index.html');
  assert.match(html, /href="#exemple-livre-jeunesse"/);
  assert.match(html, /class="travail__compteur">4 images</);
});

test('pas de compteur pour une image unique', () => {
  const bloc = lire('dessin/index.html').split('data-slug="exemple-tableau-sans-ordre"')[1].split('</article>')[0];
  assert.doesNotMatch(bloc, /travail__compteur/);
  assert.doesNotMatch(bloc, /travail__meta/);
  assert.doesNotMatch(bloc, /travail__description/);
});

test('images sous le baseurl, chargement différé', () => {
  const html = lire('dessin/index.html');
  assert.match(html, /<img src="\/portfolio\/images\/[^"]+" alt="[^"]+" loading="lazy">/);
});

test('catégorie vide affiche un message', () => {
  const html = lire('communication/index.html');
  assert.match(html, /Travaux à venir\./);
  assert.doesNotMatch(html, /data-slug=/);
});

test('pas de page générée par travail', () => {
  assert.throws(() => lire('travaux/exemple-tableau-1.html'));
});
```

- [ ] **Step 2 : lancer les tests et vérifier qu'ils échouent**

Run: `npm test`
Expected: FAIL sur les 6 tests de `categories.test.js`

- [ ] **Step 3 : implémenter**

- `categorie.html` (layout parent `defaut`) affiche le titre et la phrase de la catégorie. La liste des travaux s'obtient avec `site.travaux | where: "categorie", page.categorie | sort: "ordre", "last"`. Si la liste est vide, on affiche `<p class="vide">Travaux à venir.</p>`. Sinon, on affiche une `<div class="grille">` qui inclut `travail.html` pour chaque travail.
- `travail.html` produit exactement le markup défini dans Interfaces. La ligne méta est construite à partir des champs présents, joints par « · ».
- CSS de la grille : `columns: 3 260px; column-gap: var(--espace)`. Chaque `.travail` a `break-inside: avoid` et une marge basse. Les images ont `width: 100%; height: auto` et des coins `--rayon-petit`. Le compteur est une pastille couleur `--couleur-accent`.

- [ ] **Step 4 : lancer les tests et vérifier qu'ils passent**

Run: `npm test`
Expected: PASS (tous)

- [ ] **Step 5 : commit**

```bash
git add -A && git commit -m "feat(ui): add category pages with works grid"
```

---

### Task 4 : visionneuse pilotée par l'ancre

**Files:**
- Create: `assets/js/visionneuse.js`
- Modify: `_layouts/categorie.html` (ajout du `<dialog>` et du `<script defer>`), `assets/css/style.css`
- Test: `tests/visionneuse.test.js` (présence du markup) et contrôle dans le navigateur

**Interfaces:**
- Consumes: le markup `.travail[data-slug]` et `template.travail__contenu` de la tâche 3.
- Produces: rien qui soit consommé par d'autres tâches.

Markup du dialog dans `categorie.html` :

```html
<dialog class="visionneuse" aria-label="Visionneuse">
  <button class="visionneuse__fermer" aria-label="Fermer">×</button>
  <button class="visionneuse__prec" aria-label="Image précédente">‹</button>
  <div class="visionneuse__scene"></div>
  <button class="visionneuse__suiv" aria-label="Image suivante">›</button>
  <div class="visionneuse__infos"></div>
</dialog>
```

Comportement de `visionneuse.js`, entièrement dérivé de `location.hash` :
- Au `DOMContentLoaded` et à chaque `hashchange` : si l'ancre correspond à un `.travail[data-slug]`, cloner son template, afficher la 1re image dans `.scene` et les infos dans `.infos`, puis appeler `showModal()`. Sinon, fermer le dialog s'il est ouvert. Une ancre inconnue ne déclenche aucune erreur.
- Fermeture (bouton, clic sur le fond du dialog, `Échap` via l'événement `cancel`) : retirer l'ancre avec `history.replaceState(null, '', location.pathname + location.search)`, puis `close()`.
- Avec plusieurs images : boutons précédent/suivant, flèches ← → du clavier et balayage tactile (`touchstart`/`touchend`, seuil de 50px). La navigation boucle de la dernière image à la première. Avec une seule image, les boutons sont masqués (`hidden`).
- Le bouton Retour du navigateur ferme la visionneuse, puisque l'ancre change.
- Les images de la visionneuse s'adaptent à l'écran sans recadrage : `max-height: 80vh; max-width: 100%; object-fit: contain`.

- [ ] **Step 1 : écrire le test en échec `tests/visionneuse.test.js`**

```js
test('la page de catégorie embarque la visionneuse', () => {
  const html = lire('dessin/index.html');
  assert.match(html, /<dialog class="visionneuse"/);
  assert.match(html, /src="\/portfolio\/assets\/js\/visionneuse\.js" defer/);
});
```

- [ ] **Step 2 : lancer le test et vérifier qu'il échoue**

Run: `npm test`
Expected: FAIL

- [ ] **Step 3 : implémenter le dialog, le JS et le CSS** selon le comportement décrit ci-dessus.

- [ ] **Step 4 : lancer les tests**

Run: `npm test`
Expected: PASS

- [ ] **Step 5 : vérifier dans le navigateur intégré**

Lancer `scripts/serve.sh` en arrière-plan, puis ouvrir `http://localhost:4000/portfolio/illustration/`. Vérifier que :
1. Un clic sur « Exemple — Livre jeunesse » ouvre la visionneuse et l'URL se termine par `#exemple-livre-jeunesse`.
2. Les flèches ← → et les boutons parcourent les 4 images, avec un bouclage de la 4e à la 1re.
3. `Échap` ferme la visionneuse et l'URL n'a plus d'ancre.
4. Ouvrir directement `…/illustration/#exemple-affiche` ouvre ce travail, sans boutons de navigation.
5. Le bouton Retour du navigateur ferme la visionneuse.
6. `…/illustration/#inexistant` n'ouvre rien et la console ne montre aucune erreur.
7. En vue mobile (375px), le balayage n'est pas testable à la souris, mais les boutons fonctionnent et l'image tient dans l'écran.

- [ ] **Step 6 : commit**

```bash
git add -A && git commit -m "feat(ui): add hash-driven lightbox"
```

---

### Task 5 : pages À propos et Contact

**Files:**
- Create: `a-propos.html`, `contact.html`
- Modify: `assets/css/style.css`
- Test: `tests/pages.test.js`

**Interfaces:**
- Consumes: `site.data.site.presentation`, `photo`, `cv`, `email`, `reseaux[] { libelle, url }`.

- [ ] **Step 1 : écrire les tests en échec**

```js
test('à propos sans photo ni CV n’affiche ni image ni lien cassé', () => {
  const html = lire('a-propos/index.html');
  assert.match(html, /Texte de présentation d'exemple\./);
  assert.doesNotMatch(html, /class="a-propos__photo"/);
  assert.doesNotMatch(html, /class="a-propos__cv"/);
});

test('contact affiche e-mail et réseaux renseignés', () => {
  const html = lire('contact/index.html');
  assert.match(html, /href="mailto:exemple@example\.com"/);
  assert.match(html, /href="https:\/\/instagram\.com\/exemple"[^>]*>Instagram</);
  assert.equal((html.match(/class="reseau"/g) ?? []).length, 1);
});
```

- [ ] **Step 2 : lancer les tests et vérifier qu'ils échouent**

Run: `npm test`
Expected: FAIL

- [ ] **Step 3 : implémenter**

- `a-propos.html` (`permalink: /a-propos/`, `title: À propos`) affiche la présentation via `newline_to_br`, puis `<img class="a-propos__photo">` si `photo` est renseignée et `<a class="a-propos__cv" href="…" download>Télécharger mon CV</a>` si `cv` est renseigné.
- `contact.html` (`permalink: /contact/`, `title: Contact`) affiche un bouton `mailto:` arrondi couleur `--couleur-primaire`, puis une liste de `<a class="reseau" href rel="noopener">libelle</a>`. Les liens réseaux s'ouvrent dans le même onglet.

- [ ] **Step 4 : lancer les tests**

Run: `npm test`
Expected: PASS

- [ ] **Step 5 : commit**

```bash
git add -A && git commit -m "feat(ui): add about and contact pages"
```

---

### Task 6 : configuration Pages CMS

**Files:**
- Create: `.pages.yml`
- Test: `tests/pages-cms.test.js`

**Interfaces:**
- Consumes: le front matter des travaux (tâche 3) et le schéma de `_data/site.yml` (tâche 2).

**Avant d'écrire**, lire la documentation officielle : https://pagescms.org/docs/configuration/ (sections `media`, `content`, types de champs, `list`, `filename`, `view`). Les noms de clés ci-dessous sont à confirmer avec cette documentation. En cas d'écart, c'est la documentation qui fait foi.

Contenu attendu :
- `media`: `input: images`, `output: /images`.
- `content` :
  - Une collection `travaux` (libellé « Travaux »), avec `path: _travaux` et un nom de fichier dérivé du titre en slug (pour que l'ancre soit lisible). La vue liste `titre`, `categorie` et `ordre`. Ses champs :
    - `titre` : string, obligatoire ;
    - `categorie` : select `dessin|illustration|communication`, obligatoire ;
    - `images` : image, `list: true`, obligatoire ;
    - `description` : text ;
    - `annee` : number ;
    - `technique`, `format`, `client` : string ;
    - `ordre` : number.
  - Un fichier `site` (libellé « Réglages du site »), avec `path: _data/site.yml`, qui reprend exactement le schéma de la tâche 2. `categories` est un objet à 3 sous-objets fixes (`titre`, `phrase`, `couverture` de type image). `photo` est une image, `cv` un file, `reseaux` un objet en liste (`libelle`, `url`).
  - Les libellés des champs sont en français.

- [ ] **Step 1 : écrire le test en échec**

Ce test vérifie la cohérence des noms de champs entre `.pages.yml` et les contenus, sans dépendance YAML.

```js
import { readFileSync, readdirSync } from 'node:fs';
const conf = readFileSync('.pages.yml', 'utf8');
const champs = new Set([...conf.matchAll(/^\s*-?\s*name:\s*(\S+)/gm)].map(m => m[1]));

test('chaque clé de front matter des travaux est déclarée dans Pages CMS', () => {
  for (const f of readdirSync('_travaux')) {
    const fm = readFileSync(`_travaux/${f}`, 'utf8').split('---')[1];
    for (const [, cle] of fm.matchAll(/^(\w+):/gm)) assert.ok(champs.has(cle), `${f}: ${cle}`);
  }
});

test('chaque clé de premier niveau de site.yml est déclarée', () => {
  const site = readFileSync('_data/site.yml', 'utf8');
  for (const [, cle] of site.matchAll(/^(\w+):/gm)) assert.ok(champs.has(cle), cle);
});
```

- [ ] **Step 2 : lancer les tests et vérifier qu'ils échouent**

Run: `node --test tests/pages-cms.test.js`
Expected: FAIL (`ENOENT .pages.yml`)

- [ ] **Step 3 : écrire `.pages.yml`** conformément à la documentation.

- [ ] **Step 4 : lancer les tests**

Run: `npm test`
Expected: PASS

- [ ] **Step 5 : commit**

```bash
git add -A && git commit -m "feat: add pages cms configuration"
```

La vérification réelle dans Pages CMS demande que le dépôt soit poussé sur GitHub. C'est une action de la personne, décrite dans le README.

---

### Task 7 : finitions responsive et contrôle visuel

**Files:**
- Modify: `assets/css/style.css`

- [ ] **Step 1 : contrôle dans le navigateur intégré** (serveur `scripts/serve.sh`), en vue desktop puis en vue mobile (`resize_window` preset mobile), sur l'accueil, `dessin`, `illustration`, `communication`, `a-propos` et `contact`. Points à vérifier :
  - aucun débordement horizontal ;
  - cartes d'accueil sur 1 colonne en mobile ;
  - grille sur 1 colonne en mobile et 3 sur desktop ;
  - focus clavier visible (`outline` en `--couleur-primaire`) ;
  - en-tête lisible ;
  - contrastes texte/fond corrects.
- [ ] **Step 2 : changer temporairement `--couleur-primaire` dans `theme.css`** et vérifier que tous les éléments primaires changent, ce qui confirme qu'aucune couleur n'est codée en dur. Puis rétablir la valeur.

Run: `grep -nE '#[0-9a-fA-F]{3,6}|rgb\(' assets/css/style.css`
Expected: aucune ligne

- [ ] **Step 3 : corriger les écarts constatés, puis lancer `npm test`**
Expected: PASS

- [ ] **Step 4 : commit**

```bash
git add -A && git commit -m "fix(ui): polish responsive layout"
```

(Si aucun écart n'est constaté, pas de commit.)

---

### Task 8 : README utilisateur

**Files:**
- Create: `README.md` (en français, à destination d'une personne non développeuse)

Sections attendues :
1. **Publier sur GitHub Pages** : créer un dépôt **public** nommé `portfolio`, pousser, activer Pages (Settings → Pages → branche `main`, dossier `/`), remplacer `COMPTE` dans `_config.yml`. L'adresse obtenue est `https://<compte>.github.io/portfolio/`.
2. **Connecter Pages CMS** : se connecter sur app.pagescms.org avec GitHub et choisir le dépôt.
3. **Ajouter, modifier, réordonner et supprimer un travail** : champ `ordre` ; les travaux sans ordre passent en dernier.
4. **Retirer le contenu d'exemple** : supprimer les travaux « Exemple — … » et `images/exemples/`, puis remplacer les textes de « Réglages du site ».
5. **Préparer les images** : 2000 px de large au maximum, JPEG qualité 80 % ou WebP, environ 500 Ko maximum.
6. **Partager un travail** : copier l'URL affichée quand la visionneuse est ouverte.
7. **Modifier le thème** : présenter chaque variable de `theme.css` et expliquer comment ajouter une police hébergée dans `assets/fonts/` avec `@font-face`.
8. **Prévisualiser en local (facultatif)** : `scripts/serve.sh`, qui nécessite Ruby et Bundler (`sudo apt install ruby-full ruby-bundler build-essential`).

- [ ] **Step 1 : rédiger le README**
- [ ] **Step 2 : relire chaque commande et chaque chemin cités** en les comparant aux fichiers réels (`ls`, `cat _config.yml`).
- [ ] **Step 3 : commit**

```bash
git add README.md && git commit -m "docs: add user guide"
```
