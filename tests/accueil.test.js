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
  assert.deepEqual(liensCartes(html), ['/portfolio/communication/', '/portfolio/illustration/', '/portfolio/dessin/']);
  assert.match(html, /style="--teinte: var\(--couleur-accent\)" href="\/portfolio\/communication\/"/);
  assert.match(html, /style="--teinte: var\(--couleur-primaire\)" href="\/portfolio\/dessin\/"/);
  assert.match(html, /src="\/portfolio\/images\/exemples\/couverture-communication\.svg"/);
});

test('accueil propose de contacter, sans bouton CV si aucun CV n’est fourni', () => {
  const actions = lire('index.html').split('class="accueil__actions"')[1]?.split('</div>')[0] ?? '';
  assert.match(actions, /<a class="bouton" href="\/portfolio\/contact\/">Me contacter<\/a>/);
  assert.doesNotMatch(actions, /CV/);
});

test('accueil indique la disponibilité sous l’accroche', () => {
  const html = lire('index.html');
  assert.match(html, /<\/p>\s*<p class="accueil__disponibilite">En recherche d’alternance en communication \(exemple\)<\/p>\s*<div class="accueil__actions">/);
});

test('sans logo, l’en-tête affiche le nom sans image', () => {
  const entete = lire('index.html').split('<header class="entete">')[1].split('</header>')[0];
  assert.match(entete, /<a class="entete__nom" href="\/portfolio\/">\s*Prénom Nom \(exemple\)<\/a>/);
  assert.doesNotMatch(entete, /<img/);
});
