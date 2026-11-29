import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { findLiteralColorsInText, findLiteralColorsInProject } from './check-colors.mjs';

function createProject(files) {
  const root = mkdtempSync(path.join(tmpdir(), 'gepro-colors-'));
  for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(root, relativePath);
    mkdirSync(path.dirname(fullPath), { recursive: true });
    writeFileSync(fullPath, content);
  }
  return root;
}

test('detecta colores HEX de 3, 4, 6 y 8 dígitos', () => {
  for (const color of ['#fff', '#ffff', '#ff6a2a', '#ff6a2a80']) {
    const matches = findLiteralColorsInText(`a { color: ${color}; }`);
    assert.equal(matches.length, 1, color);
  }
});

test('detecta rgb, rgba, hsl, hsla y oklch', () => {
  for (const color of ['rgb(0, 0, 0)', 'rgba(0,0,0,.5)', 'hsl(10 20% 30%)', 'hsla(1,2%,3%,.4)', 'oklch(51% 0.2 263)']) {
    const matches = findLiteralColorsInText(`a { color: ${color}; }`);
    assert.equal(matches.length, 1, color);
  }
});

test('no marca variables, enlaces vacíos ni identificadores', () => {
  const text = 'a { color: var(--accent); } <a href="#">x</a> <a href="#contenido">y</a>';
  assert.equal(findLiteralColorsInText(text).length, 0);
});

test('en el proyecto, un color literal fuera de tokens.css se informa con archivo y línea', () => {
  const root = createProject({
    'src/styles/tokens.css': ':root { --accent: #ff6a2a; }',
    'src/app/boton.component.css': '.b {\n  color: #123456;\n}',
  });

  const findings = findLiteralColorsInProject(root);

  assert.equal(findings.length, 1);
  assert.match(findings[0].file, /boton\.component\.css$/);
  assert.equal(findings[0].line, 2);
});

test('en el proyecto, tokens.css y los specs pueden tener colores literales', () => {
  const root = createProject({
    'src/styles/tokens.css': ':root { --accent: #ff6a2a; }',
    'src/app/algo.spec.ts': "const color = '#ff6a2a';",
    'src/app/ok.component.html': '<p style="color: var(--text-primary)">ok</p>',
  });

  assert.equal(findLiteralColorsInProject(root).length, 0);
});

test('en el proyecto, revisa plantillas HTML y estilos en línea de TypeScript', () => {
  const root = createProject({
    'src/app/a.component.html': '<p style="color: rgb(1, 2, 3)">x</p>',
    'src/app/b.component.ts': "styles: ['a { color: #abcdef }']",
  });

  assert.equal(findLiteralColorsInProject(root).length, 2);
});

test('en el proyecto, los helpers de test pueden construir colores', () => {
  const root = createProject({
    'src/app/core/theme/theme-test-helpers.ts': 'return `rgb(${channels})`;',
  });

  assert.equal(findLiteralColorsInProject(root).length, 0);
});
