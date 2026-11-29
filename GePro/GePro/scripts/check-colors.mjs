// Falla si hay colores literales (HEX, rgb, hsl, oklch...) fuera de src/styles/tokens.css (spec 004, RN-07).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCANNED_EXTENSIONS = ['.css', '.html', '.ts'];
const TOKENS_FILE = path.join('src', 'styles', 'tokens.css');
const HEX_COLOR = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/;
const COLOR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\s*\(/i;

export function findLiteralColorsInText(text) {
  const matches = [];
  const lines = text.split(/\r?\n/);

  lines.forEach((lineText, index) => {
    if (HEX_COLOR.test(lineText) || COLOR_FUNCTION.test(lineText)) {
      matches.push({ line: index + 1, text: lineText.trim() });
    }
  });

  return matches;
}

function listFiles(directory) {
  const files = [];

  for (const entry of readdirSync(directory)) {
    const fullPath = path.join(directory, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...listFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

function shouldScan(relativePath) {
  const extension = path.extname(relativePath);
  const isScannedType = SCANNED_EXTENSIONS.includes(extension);
  const isTestFile = relativePath.endsWith('.spec.ts') || relativePath.endsWith('-test-helpers.ts');
  const isTokensFile = relativePath === TOKENS_FILE;
  return isScannedType && !isTestFile && !isTokensFile;
}

export function findLiteralColorsInProject(projectRoot) {
  const findings = [];
  const sourceRoot = path.join(projectRoot, 'src');

  for (const fullPath of listFiles(sourceRoot)) {
    const relativePath = path.relative(projectRoot, fullPath);
    if (!shouldScan(relativePath)) {
      continue;
    }
    const text = readFileSync(fullPath, 'utf8');
    for (const match of findLiteralColorsInText(text)) {
      findings.push({ file: relativePath, line: match.line, text: match.text });
    }
  }

  return findings;
}

function runFromCommandLine() {
  const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  const findings = findLiteralColorsInProject(projectRoot);

  if (findings.length === 0) {
    console.log('Sin colores literales fuera de src/styles/tokens.css.');
    return;
  }

  console.error('Colores literales fuera de src/styles/tokens.css (usar tokens):');
  for (const finding of findings) {
    console.error(`  ${finding.file}:${finding.line}  ${finding.text}`);
  }
  process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runFromCommandLine();
}
