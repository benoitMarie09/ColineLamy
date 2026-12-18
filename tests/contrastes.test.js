import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const theme = Object.fromEntries(
  [...readFileSync('assets/css/theme.css', 'utf8').matchAll(/(--couleur-[\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]])
);
const css = readFileSync('assets/css/site.css', 'utf8');

const luminance = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const regle = selecteur => {
  const bloc = css.split(`\n${selecteur} {`)[1];
  assert.ok(bloc, selecteur);
  return bloc.split('}')[0];
};
const variable = (bloc, propriete) => bloc.match(new RegExp(`(?:^|\\s)${propriete}:\\s*var\\((--[\\w-]+)\\)`))?.[1];

const cas = [
  ['.travail__compteur', 'background', 4.5],
  ['.bouton', 'background', 4.5],
  ['.bouton:hover', 'background', 4.5],
  ['.reseau:hover', 'background', 4.5],
];

for (const [selecteur, fond, minimum] of cas) {
  test(`contraste suffisant : ${selecteur}`, () => {
    const bloc = regle(selecteur);
    const c = contraste(theme[variable(bloc, 'color')], theme[variable(bloc, fond)]);
    assert.ok(c >= minimum, `${c.toFixed(2)} < ${minimum}`);
  });
}

test('contraste suffisant : titres des cartes de catégorie', () => {
  const c = contraste(theme[variable(regle('.categorie-carte__titre'), 'color')], theme['--couleur-surface']);
  assert.ok(c >= 3, c.toFixed(2));
});

test('contraste suffisant : liens sur le fond', () => {
  const c = contraste(theme[variable(regle('a'), 'color')], theme['--couleur-fond']);
  assert.ok(c >= 4.5, c.toFixed(2));
});
