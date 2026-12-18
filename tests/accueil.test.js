import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

const liensCartes = html => [...html.matchAll(/class="categorie-carte"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="categorie-carte"/g)]
  .map(m => m[1] ?? m[2]);

test('accueil affiche nom et phrase de positionnement', () => {
  const html = lire('index.html');
  assert.match(html, /Prénom Nom \(exemple\)/);
  assert.match(html, /Illustration et design graphique : identité visuelle, édition jeunesse, supports de communication/);
});

test('la catégorie Communication est présentée en premier', () => {
  const html = lire('index.html');
  assert.deepEqual(liensCartes(html), ['/ColineLamy/communication/', '/ColineLamy/illustration/', '/ColineLamy/dessin/']);
  assert.match(html, /style="--teinte: var\(--couleur-accent\)" href="\/ColineLamy\/communication\/"/);
  assert.match(html, /style="--teinte: var\(--couleur-primaire\)" href="\/ColineLamy\/dessin\/"/);
  assert.match(html, /src="\/ColineLamy\/images\/exemples\/couverture-communication\.svg"/);
});

test('accueil propose de contacter, sans bouton CV si aucun CV n’est fourni', () => {
  const actions = lire('index.html').split('class="accueil__actions"')[1]?.split('</div>')[0] ?? '';
  assert.match(actions, /<a class="bouton" href="\/ColineLamy\/contact\/">Me contacter<\/a>/);
  assert.doesNotMatch(actions, /CV/);
});

test('accueil indique la disponibilité sous l’accroche', () => {
  const html = lire('index.html');
  assert.match(html, /<\/p>\s*<p class="accueil__disponibilite">En recherche d’alternance en communication \(exemple\)<\/p>\s*<div class="accueil__actions">/);
});

test('sans logo, l’en-tête affiche le nom sans image', () => {
  const entete = lire('index.html').split('<header class="entete">')[1].split('</header>')[0];
  assert.match(entete, /<a class="entete__nom" href="\/ColineLamy\/">\s*Prénom Nom \(exemple\)<\/a>/);
  assert.doesNotMatch(entete, /<img/);
});

test('accueil met en avant trois projets phares, dans l’ordre des catégories', () => {
  const section = lire('index.html').split('<section class="phares"')[1]?.split('</section>')[0] ?? '';
  assert.match(section, /<h2 class="phares__titre">Projets phares<\/h2>/);
  const liens = [...section.matchAll(/<a class="phare" href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(liens, [
    '/ColineLamy/communication/#exemple-etiquette',
    '/ColineLamy/illustration/#exemple-livre-jeunesse',
    '/ColineLamy/dessin/#exemple-tableau-1',
  ]);
  assert.match(section, /src="\/ColineLamy\/images\/exemples\/etiquette-1\.svg"/);
  assert.match(section, /<span class="travail__resume">Miellerie Exemple · Identité visuelle, packaging<\/span>/);
});
