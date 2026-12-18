# Portfolio

Site portfolio en trois catégories (Dessin, Illustration, Communication),
publié avec GitHub Pages et modifiable avec Pages CMS.

## 1. Publier le site sur GitHub Pages

1. Sur GitHub, créer un dépôt **public** nommé `portfolio`. Un dépôt privé
   ne peut pas être publié gratuitement.
2. Pousser ce dossier dans le dépôt :

   ```bash
   git remote add origin git@github.com:<compte>/portfolio.git
   git push -u origin main
   ```

3. Dans le dépôt GitHub, ouvrir **Settings → Pages** :
   - Source : *Deploy from a branch* ;
   - Branche : `main`, dossier `/ (root)`.
4. Dans `_config.yml`, remplacer `COMPTE` par le nom du compte GitHub :

   ```yaml
   url: "https://<compte>.github.io"
   ```

Le site est en ligne quelques minutes plus tard, à l'adresse
`https://<compte>.github.io/portfolio/`. Chaque modification poussée sur
`main` est publiée automatiquement.

### Aperçu des liens (LinkedIn, e-mail, messageries)

Quand un lien vers le site est partagé, LinkedIn et les messageries
affichent un aperçu : image, titre et description.

- **Titre** : le nom (et le nom de la page, par exemple « Dessin · … »).
- **Description** : la phrase d'accroche, ou la phrase courte de la
  catégorie.
- **Image** : `images/partage.png` par défaut. Elle se remplace dans
  *Réglages du site → Image d'aperçu des liens* (PNG ou JPEG de
  1200 × 630 px).

L'aperçu ne fonctionne qu'une fois `COMPTE` remplacé dans
`_config.yml` (étape 4 ci-dessus) : l'adresse de l'image doit être
complète. LinkedIn garde les aperçus en mémoire quelques jours ; après
une modification, l'outil <https://www.linkedin.com/post-inspector/>
permet de forcer la mise à jour.

### Icône d'onglet

L'icône affichée dans l'onglet du navigateur est `favicon.svg` (et
`favicon-32.png` pour les navigateurs qui ne lisent pas le SVG), à la
racine du projet. `apple-touch-icon.png` (180 × 180 px) sert quand le
site est ajouté à l'écran d'accueil d'un téléphone. Pour les changer,
remplacer ces trois fichiers sur GitHub en gardant les mêmes noms.
Si vous avez un logo, déclinez-le pour ces icônes : le site sera
reconnaissable jusque dans l'onglet.

### Logo et disponibilité

- **Logo** : *Réglages du site → Logo*. Il s'affiche à gauche du nom
  dans l'en-tête. Préférer un SVG ou un PNG à fond transparent, carré.
  Laisser vide pour n'afficher que le nom.
- **Disponibilité** : *Réglages du site → Disponibilité*. Une phrase
  affichée sous l'accroche, précédée d'une pastille verte, par exemple
  « En recherche d'alternance en communication dès septembre 2027 ».
  Laisser vide pour ne rien afficher.

## 2. Connecter Pages CMS

1. Aller sur <https://app.pagescms.org> et se connecter avec GitHub.
2. Autoriser l'accès au dépôt `portfolio`, puis le sélectionner.
3. Le menu affiche deux entrées :
   - **Travaux** : la liste des œuvres ;
   - **Réglages du site** : nom, logo, phrase de positionnement
     (accroche), disponibilité, catégories de l'accueil, présentation, photo, CV, formation,
     compétences, logiciels, e-mail, réseaux.

Chaque enregistrement dans Pages CMS crée un commit sur GitHub. Le site
est republié automatiquement.

## 3. Gérer les travaux

### Ajouter un travail

Dans **Travaux**, créer une nouvelle entrée et remplir les champs :

| Champ | Obligatoire | Remarque |
|---|---|---|
| Titre | oui | Sert aussi à créer le lien direct vers le travail. Donner un titre différent à chaque travail |
| Catégorie | oui | Dessin, Illustration ou Communication |
| Images | oui | Une ou plusieurs. La première sert de vignette |
| Description | non | Les retours à la ligne sont conservés |
| Année, Technique, Format, Client | non | Affichés sous le titre, séparés par « · » |
| Ordre d'affichage | non | Voir ci-dessous |
| Contexte, Cible, Rôle, Outils, Livrables | non | Étude de cas, affichée dans la visionneuse (voir ci-dessous) |

### Présenter un projet de communication

Pour les recruteurs, un projet de communication se lit mieux comme une
courte étude de cas. Les champs facultatifs suivants s'affichent sous la
description, uniquement s'ils sont remplis :

- **Contexte ou demande** : pourquoi ce projet (« Lancement d'une gamme… ») ;
- **Cible** : à qui il s'adresse ;
- **Rôle** : ce que vous avez réalisé vous-même ;
- **Outils** : un logiciel par ligne ;
- **Livrables** : ce qui a été produit (étiquette, affiche, visuel réseaux…).

Conseil : en plus du visuel à plat, ajouter une image du projet **en
situation** (étiquette sur le produit, affiche dans la rue). Une maquette
(« mockup ») réalisée dans Photoshop convient.

### Mettre des projets en avant

Cocher **Projet phare** sur un travail l'affiche sur l'accueil, dans la
section « Projets phares », sous les catégories. Trois projets au
maximum sont montrés, dans l'ordre Communication, Illustration, Dessin,
puis selon l'ordre d'affichage. Choisir de préférence un projet par
catégorie, ou trois projets de communication si c'est le poste visé.

Sous chaque vignette, une ligne reprend le **client** et la **technique
ou type de projet** (par exemple « Miellerie Exemple · Identité
visuelle, packaging »). Elle n'apparaît que si l'un des deux est rempli.

### Réordonner

Dans chaque catégorie, les travaux sont triés par **Ordre d'affichage**,
du plus petit nombre au plus grand. Les travaux sans ordre apparaissent
en dernier.

Conseil : numéroter de 10 en 10 (10, 20, 30…). On peut ainsi insérer un
travail entre deux autres sans tout renuméroter.

### Modifier ou supprimer un travail

Ouvrir le travail dans **Travaux** pour le modifier. La suppression se fait
depuis la liste des travaux.

Les images envoyées restent dans le dossier `images/` après la
suppression d'un travail. On peut les supprimer depuis la bibliothèque
de médias de Pages CMS.

## 4. Retirer le contenu d'exemple

Le site est livré avec du contenu factice, pour voir le rendu.

1. Dans **Travaux**, supprimer les travaux dont le titre commence par
   « Exemple — ».
2. Dans **Réglages du site**, remplacer :
   - le nom, l'accroche, la disponibilité, la présentation, l'e-mail
     et les réseaux ;
   - la formation, les compétences et les logiciels ;
   - les images de couverture des trois catégories.
3. Supprimer les images du dossier `images/exemples/`, depuis la
   bibliothèque de médias de Pages CMS ou directement sur GitHub. Faire
   cette étape **après** avoir remplacé les couvertures, sinon l'accueil
   n'aurait plus d'images.

## 5. Préparer les images

GitHub Pages ne redimensionne pas les images. Pour un site rapide :

- largeur : **2000 px au maximum** (1600 px suffisent en général) ;
- format : **JPEG qualité 80 %** ou **WebP** ;
- poids : **500 Ko au maximum** par image ;
- nom de fichier : sans espace ni accent (`affiche-festival-2025.jpg`).

Les images ne sont jamais recadrées sur le site : chaque œuvre garde ses
proportions.

## 6. Partager un travail

Ouvrir un travail sur le site, puis copier l'adresse affichée dans le
navigateur. Elle se termine par le nom du travail, par exemple
`…/portfolio/illustration/#le-petit-renard`. Cette adresse ouvre
directement le travail dans la visionneuse.

Si le titre d'un travail est modifié dans Pages CMS, le nom du fichier ne
change pas. Le lien partagé reste donc valide.

## 7. Modifier le thème

Toute l'apparence (couleurs, arrondis, ombres, polices) est réglée dans
un seul fichier : `assets/css/theme.css`.

| Variable | Rôle |
|---|---|
| `--couleur-fond` | Fond des pages (anthracite) |
| `--couleur-surface` | Fond des cartes, de la visionneuse |
| `--couleur-texte` | Texte principal (clair) |
| `--couleur-texte-doux` | Texte secondaire (phrases, informations) |
| `--couleur-primaire` | Violet : boutons, liens, carte Dessin |
| `--couleur-secondaire` | Vert : carte Illustration |
| `--couleur-accent` | Orange : carte Communication, pastille « N images » |
| `--couleur-sur-couleur` | Texte posé sur le violet, le vert ou l'orange |
| `--rayon` | Arrondi des grandes cartes |
| `--rayon-petit` | Arrondi des images |
| `--rayon-pilule` | Arrondi des boutons et pastilles (`999px` = bords entièrement ronds) |
| `--ombre` | Contour léger des cartes |
| `--couleur-trait` | Contour au survol, bordure des liens réseaux |
| `--police-titres` | Police des titres |
| `--police-texte` | Police du texte |
| `--largeur-max` | Largeur maximale du contenu |
| `--espace` | Espacement de base |

Une couleur s'écrit au format hexadécimal, par exemple `#b69cf0`.

Les couleurs doivent rester assez contrastées pour que le texte soit
lisible : `--couleur-texte` sur `--couleur-fond`, et
`--couleur-sur-couleur` sur le violet, le vert et l'orange. Un
vérificateur en ligne comme <https://webaim.org/resources/contrastchecker/>
permet de contrôler un couple de couleurs. Viser au moins 4,5. La
commande `npm test` le vérifie aussi.

Pour revenir à un fond clair, inverser la logique : fond et surfaces
clairs, texte foncé, et retirer la ligne `color-scheme: dark;`.

Le fichier se modifie directement sur GitHub : ouvrir le fichier, cliquer
sur le crayon, puis **Commit changes**.

### Changer de police

Le site utilise la police **Outfit**, hébergée dans `assets/fonts/`
(licence libre, voir `assets/fonts/OFL.txt`). Pour en utiliser une autre,
téléchargée au format `.woff2` (par exemple depuis <https://fontsource.org>) :

1. Placer le fichier dans `assets/fonts/`, par exemple
   `assets/fonts/manrope.woff2`.
2. Dans `assets/css/theme.css`, adapter le bloc `@font-face` :

   ```css
   @font-face {
     font-family: "Manrope";
     src: url("../fonts/manrope.woff2") format("woff2");
     font-weight: 200 800;
     font-display: swap;
   }
   ```

3. Remplacer `"Outfit"` par `"Manrope"` dans `--police-titres` et
   `--police-texte`.

Le test `npm test` vérifie la présence de la police Outfit : l'adapter
en cas de changement.

## 8. Prévisualiser en local (facultatif)

Il faut Ruby et Bundler :

```bash
sudo apt install ruby-full ruby-bundler build-essential
```

Lancer le serveur depuis ce dossier :

```bash
scripts/serve.sh
```

Le site s'affiche à l'adresse <http://localhost:4000/portfolio/> et se met à
jour à chaque modification.

Pour lancer les tests (Node.js requis) :

```bash
npm test
```
