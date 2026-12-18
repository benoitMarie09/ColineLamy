import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

const slugs = html => [...html.matchAll(/data-slug="([^"]+)"/g)].map(m => m[1]);

test('tri par ordre, travaux sans ordre en dernier', () => {
  assert.deepEqual(slugs(lire('dessin/index.html')),
    ['exemple-tableau-1', 'exemple-tableau-2', 'exemple-caracteres-speciaux', 'exemple-tableau-sans-ordre']);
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
  assert.match(html, /<img src="\/ColineLamy\/images\/[^"]+" alt="[^"]+" loading="lazy">/);
});


test('pas de page générée par travail', () => {
  assert.throws(() => lire('travaux/exemple-tableau-1.html'));
});

const bloc = slug => lire('dessin/index.html').split(`data-slug="${slug}"`)[1].split('</article>')[0];

test('les textes saisis sont échappés', () => {
  const html = bloc('exemple-caracteres-speciaux');
  assert.match(html, /alt="Exemple — &quot;Guillemets&quot; &lt;et&gt; &amp; co"/);
  assert.match(html, /class="travail__titre">Exemple — &quot;Guillemets&quot; &lt;et&gt; &amp; co</);
  assert.match(html, /class="travail__description">&lt;b&gt;pas du gras&lt;\/b&gt;</);
});

test('une image unique saisie en texte est acceptée', () => {
  const html = bloc('exemple-caracteres-speciaux');
  assert.match(html, /<img src="\/ColineLamy\/images\/exemples\/tableau-3\.svg"/);
  assert.doesNotMatch(html, /travail__compteur/);
  assert.equal((html.match(/<img /g) ?? []).length, 2);
});

test('un « | » saisi dans un champ reste du texte', () => {
  assert.match(bloc('exemple-caracteres-speciaux'), /class="travail__meta">A4 \| recto</);
});

test('le titre d’onglet d’une catégorie vient des réglages du site', async () => {
  const { readFileSync } = await import('node:fs');
  for (const cle of ['dessin', 'illustration', 'communication']) {
    assert.doesNotMatch(readFileSync(`${cle}.html`, 'utf8'), /^title:/m);
  }
  assert.match(lire('dessin/index.html'), /<title>Dessin · Prénom Nom \(exemple\)<\/title>/);
});

test('étude de cas affichée pour un projet de communication', () => {
  const html = lire('communication/index.html').split('data-slug="exemple-etiquette"')[1].split('</article>')[0];
  const etude = html.split('<dl class="travail__etude">')[1]?.split('</dl>')[0] ?? '';
  const lignes = [...etude.matchAll(/<dt>([^<]+)<\/dt>\s*<dd>([^<]+)<\/dd>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(lignes, [
    ['Contexte', 'Lancement d&#39;une gamme de miels locaux'],
    ['Cible', 'Clientèle d&#39;épiceries fines et de marchés'],
    ['Rôle', 'Conception de l&#39;étiquette et déclinaison en trois parfums'],
    ['Outils', 'Illustrator · Photoshop'],
    ['Livrables', 'Étiquettes, affiche A3, visuel pour les réseaux sociaux'],
  ]);
});

test('pas d’étude de cas pour un travail sans ces champs', () => {
  assert.doesNotMatch(bloc('exemple-tableau-sans-ordre'), /travail__etude/);
  assert.doesNotMatch(bloc('exemple-caracteres-speciaux'), /travail__etude/);
});

test('la vignette indique client et type de projet', () => {
  const lien = html => html.split('class="travail__lien"')[1].split('</a>')[0];
  assert.match(lien(lire('communication/index.html')), /<span class="travail__resume">Miellerie Exemple · Identité visuelle, packaging<\/span>/);
  assert.match(lien(lire('dessin/index.html')), /<span class="travail__resume">Galerie Exemple · Huile sur toile<\/span>/);
  const minimal = lire('dessin/index.html').split('data-slug="exemple-tableau-sans-ordre"')[1].split('</a>')[0];
  assert.doesNotMatch(minimal, /travail__resume/);
});
