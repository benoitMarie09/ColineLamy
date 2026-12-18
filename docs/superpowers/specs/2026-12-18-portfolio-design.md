# Portfolio artistique — Document de conception

Date : 2026-12-18

## Intention

Site portfolio personnel présentant trois pratiques artistiques :

- **Dessin** : tableaux ;
- **Illustration** : livres jeunesse, illustrations d'affiches ;
- **Communication et création digitale** : affiches et étiquettes pour
  l'instant, cette section s'étoffera avec une formation à venir.

Public visé : **éditeurs, recruteurs et entreprises**. Ces visiteurs doivent
pouvoir juger rapidement le travail, comprendre le profil, puis prendre
contact.

La personne qui gère le site ne développe pas au quotidien : l'ajout et
la suppression de travaux doivent se faire sans toucher au code, via
**Pages CMS** (https://pagescms.org), qui modifie directement les fichiers du
dépôt GitHub.

## Objectifs

- Accueil avec trois grandes vignettes, une par catégorie, sélectionnables
  rapidement.
- Ajout, modification et suppression des travaux depuis Pages CMS (titre,
  description, images…).
- Textes du site (nom, accroche, présentation, contacts) modifiables depuis
  Pages CMS.
- Thème modifiable facilement dans un fichier `theme.css` unique et court.
- Style épuré, doux, agréable, arrondi ; palette violet, vert, orange.
- Navigation simple, site rapide, lisible sur mobile comme sur ordinateur.

## Non-objectifs

- Formulaire de contact (nécessiterait un service tiers) : un lien `mailto:`
  suffit.
- Version multilingue : site en français uniquement.
- Redimensionnement automatique des images, et pas de champ « vignette »
  séparé : une seule image à préparer par visuel. La légèreté repose sur le
  chargement différé et la consigne d'export du README.
- Blog, boutique, commentaires, statistiques.
- Modification du thème depuis Pages CMS.
- Catégories configurables : les trois catégories sont fixes (leurs textes et
  images de couverture restent modifiables).

## Anti-objectifs (échec même si « ça marche »)

- Devoir modifier du HTML ou du code pour ajouter un travail.
- Site lent ou lourd à charger.
- Style chargé, criard ou « template générique » qui prend le pas sur les
  œuvres.
- Dépendance à un service payant ou à une étape de build hors GitHub Pages.

## Contraintes

- Hébergement **GitHub Pages**, build **Jekyll natif** de GitHub Pages (pas de
  GitHub Actions, donc uniquement les plugins Jekyll autorisés par GitHub
  Pages).
- HTML, CSS et JavaScript « vanilla » : pas de framework front, pas de
  bibliothèque JS externe sauf nécessité avérée.
- Contenu éditable par Pages CMS : configuration dans `.pages.yml` à la racine.
- Emplacement du projet : `/home/ben/Perso/portfolio`, dépôt git dédié.
- Publication en **site de projet** : `https://<compte>.github.io/portfolio/`
  (`baseurl: /portfolio`). Le nom du compte GitHub reste à renseigner dans
  `_config.yml`. Tous les liens et chemins d'images (y compris ceux enregistrés
  par Pages CMS) passent par `relative_url` pour fonctionner sous `/portfolio`.
- Dépôt GitHub **public** (GitHub Pages sur dépôt privé est payant).

## Approches envisagées

| Approche | Principe | Avantages | Inconvénients |
|---|---|---|---|
| **A. Jekyll (retenue)** | Un fichier par travail dans une collection Jekyll ; GitHub Pages génère le HTML | Pages servies prêtes, bon référencement, zéro config de déploiement, intégration directe avec Pages CMS | Prévisualisation locale nécessite Ruby/Jekyll |
| B. HTML/JS lisant le YAML | Le navigateur charge un YAML et construit la galerie | Aucun générateur | Contenu affiché en différé, mal indexé, gros fichier unique peu pratique dans Pages CMS |
| C. Eleventy/Hugo + Actions | Générateur moderne déployé par GitHub Actions | Redimensionnement d'images possible | Config et maintenance disproportionnées |

**Choix : A**, retenu par la personne. Le référencement compte (un éditeur peut
rechercher son nom) et c'est l'intégration la plus directe avec GitHub Pages
et Pages CMS.

## Conception décidée

### Pages

1. **Accueil** (`/`)
   - Nom et phrase d'accroche (ex. « Dessin · Illustration · Graphisme »).
   - Trois grandes vignettes cliquables : Dessin, Illustration,
     Communication. Chacune a une image de couverture et un titre, éventuellement
     une courte phrase.
   - En-tête avec liens « À propos » et « Contact ».
2. **Page de catégorie** (`/dessin/`, `/illustration/`, `/communication/`)
   - Grille des travaux de la catégorie, triés par le champ `ordre`.
   - **Proportions des œuvres respectées** : disposition en colonnes de type
     « masonry », aucun recadrage des images.
   - Images chargées en différé (`loading="lazy"`).
   - Chaque vignette affiche la première image et le titre ; si le travail a
     plusieurs images, un indicateur montre leur nombre.
3. **Visionneuse** (en surimpression sur la page de catégorie)
   - Clic sur un travail : image en grand, titre, description et
     informations facultatives.
   - Plusieurs images : navigation précédent/suivant (flèches, clavier,
     balayage sur mobile).
   - Fermeture par bouton, touche Échap ou clic en dehors.
   - **Lien direct** : chaque travail a une ancre dérivée de son nom de
     fichier (ex. `/portfolio/illustration/#le-petit-renard`). Ouvrir ce lien
     ouvre la visionneuse sur ce travail ; ouvrir/fermer la visionneuse met à
     jour l'ancre dans l'URL. Pas de page dédiée par travail.
4. **À propos** : présentation, photo facultative, lien de téléchargement du CV
   (PDF).
5. **Contact** : e-mail (lien `mailto:`) et liens vers les réseaux
   (Instagram, LinkedIn, Behance…, uniquement ceux renseignés).

Esquisse de l'accueil :

```
┌──────────────────────────────────────────┐
│  Prénom Nom            À propos  Contact │
│  Dessin · Illustration · Graphisme       │
│ ╭──────────╮ ╭──────────╮ ╭──────────╮   │
│ │  Dessin  │ │Illustra- │ │  Commu-  │   │
│ │          │ │  tion    │ │nication  │   │
│ ╰──────────╯ ╰──────────╯ ╰──────────╯   │
└──────────────────────────────────────────┘
```

### Modèle de données des travaux

Collection Jekyll `_travaux/`, **un fichier Markdown par travail**, avec
front matter :

| Champ | Type | Obligatoire |
|---|---|---|
| `titre` | texte | oui |
| `categorie` | choix : `dessin`, `illustration`, `communication` | oui |
| `images` | liste d'images (au moins une) | oui |
| `description` | texte long | non |
| `annee` | nombre | non |
| `technique` | texte (huile, aquarelle, numérique…) | non |
| `format` | texte (dimensions ou format) | non |
| `client` | texte (client ou éditeur) | non |
| `ordre` | nombre, tri croissant dans la catégorie | non |

Un travail = une liste d'images. Pas de distinction de type entre travail à
image unique et projet à plusieurs images : le comportement s'adapte au
nombre d'images.

Le texte alternatif des images est dérivé du titre du travail.

### Données du site

Fichier `_data/site.yml`, éditable dans Pages CMS comme un fichier unique :

- nom, accroche ;
- pour chaque catégorie : titre affiché, phrase courte, image de couverture ;
- présentation (texte « À propos »), photo, fichier CV (PDF) ;
- e-mail ;
- liens réseaux (liste libellé + URL, ou champs dédiés).

### Pages CMS

Fichier `.pages.yml` à la racine décrivant :

- un dossier média (ex. `images/`) pour les images et le CV ;
- la collection `_travaux` avec les champs ci-dessus ;
- le fichier `_data/site.yml` avec ses champs.

### Thème

- Fichier unique `assets/css/theme.css`, environ quinze variables CSS
  (custom properties) nommées clairement : couleurs (fond, texte, primaire
  violet, secondaire vert, accent orange), rayon d'arrondi, polices, ombres.
- Le reste du CSS n'utilise **que** ces variables pour les couleurs, arrondis
  et polices : modifier `theme.css` suffit à changer l'apparence.
- Proposition de départ : fond crème clair, violet doux en couleur
  principale, vert sauge et orange doux en accents, coins bien arrondis,
  ombres légères. Police arrondie et lisible.

### Documentation utilisateur

`README.md` en français expliquant :

- comment connecter le dépôt à Pages CMS ;
- comment ajouter, modifier, réordonner et supprimer un travail ;
- comment modifier le thème (`theme.css`) ;
- recommandation d'export des images (environ 2000 px de large maximum,
  JPEG ou WebP compressé) ;
- comment prévisualiser en local (facultatif) et publier sur GitHub Pages.

## Laissé au constructeur

- Arborescence exacte des layouts et includes Jekyll.
- Implémentation de la visionneuse (sans bibliothèque externe de préférence).
- Mise en page responsive détaillée, animations discrètes.
- Valeurs exactes de la palette et choix de la police (hébergée localement de
  préférence, pour éviter un appel à un service tiers).
- Contenu d'exemple (quelques travaux factices) pour tester le rendu, à
  identifier clairement comme tel.
