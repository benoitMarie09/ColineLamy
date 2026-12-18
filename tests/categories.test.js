import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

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

test('pas de compteur ni infos vides pour un travail minimal', () => {
  const bloc = lire('dessin/index.html').split('data-slug="exemple-tableau-sans-ordre"')[1].split('</article>')[0];
  assert.doesNotMatch(bloc, /travail__compteur/);
  assert.doesNotMatch(bloc, /travail__meta/);
  assert.doesNotMatch(bloc, /travail__description/);
});

test('ligne méta composée des seuls champs présents', () => {
  const bloc = lire('dessin/index.html').split('data-slug="exemple-tableau-1"')[1].split('</article>')[0];
  assert.match(bloc, /class="travail__meta">2024 · Huile sur toile · 60 × 80 cm · Galerie Exemple</);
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
