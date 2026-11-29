import { readToken } from "./theme-test-helpers";

type ThemeMode = 'light' | 'dark';

const expectedTokens: Record<ThemeMode, Record<string, string>> = {
  light: {
    '--bg-app': '#f2f3f4',
    '--bg-surface': '#ffffff',
    '--bg-surface-raised': '#f2f3f4',
    '--bg-sidebar': '#2b2f33',
    '--text-primary': '#2b2f33',
    '--text-secondary': '#50565c',
    '--text-muted': '#8a9197',
    '--text-on-sidebar': '#f2f3f4',
    '--text-on-sidebar-muted': '#c9cdd1',
    '--border-subtle': '#c9cdd1',
    '--border-strong': '#8a9197',
    '--accent': '#ff6a2a',
    '--accent-hover': '#ff8650',
    '--accent-pressed': '#e85a1c',
    '--text-on-accent': '#16181b',
    '--accent-text': '#c2410c',
    '--focus-ring': '#c2410c',
    '--status-success': '#1e7f4f',
    '--status-warning': '#8a5a00',
    '--status-error': '#b42318',
    '--status-info': '#1f5fa8',
  },
  dark: {
    '--bg-app': '#16181b',
    '--bg-surface': '#1f2327',
    '--bg-surface-raised': '#2b2f33',
    '--bg-sidebar': '#1f2327',
    '--text-primary': '#e6e8ea',
    '--text-secondary': '#a7adb3',
    '--text-muted': '#8a9197',
    '--text-on-sidebar': '#e6e8ea',
    '--text-on-sidebar-muted': '#a7adb3',
    '--border-subtle': '#2b2f33',
    '--border-strong': '#6b7279',
    '--accent': '#ff7a3d',
    '--accent-hover': '#ff9361',
    '--accent-pressed': '#ff6a2a',
    '--text-on-accent': '#16181b',
    '--accent-text': '#ff8a55',
    '--focus-ring': '#ff8a55',
    '--status-success': '#4cc38a',
    '--status-warning': '#f5b83d',
    '--status-error': '#f97066',
    '--status-info': '#6aa7f0',
  },
};

const MIN_TEXT_CONTRAST = 4.5;
const MIN_UI_CONTRAST = 3;

interface ContrastPair {
  foreground: string;
  background: string;
  minimum: number;
}

// Pares de la sección 7 de la spec. text-muted (RN-04) no entra: es de uso no esencial.
const contrastPairs: ContrastPair[] = [
  { foreground: '--text-primary', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-primary', background: '--bg-app', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-secondary', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-secondary', background: '--bg-app', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-on-sidebar', background: '--bg-sidebar', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-on-sidebar-muted', background: '--bg-sidebar', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-on-accent', background: '--accent', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-on-accent', background: '--accent-hover', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--text-on-accent', background: '--accent-pressed', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--accent-text', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--accent-text', background: '--bg-app', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--border-strong', background: '--bg-surface', minimum: MIN_UI_CONTRAST },
  { foreground: '--status-success', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--status-warning', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--status-error', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
  { foreground: '--status-info', background: '--bg-surface', minimum: MIN_TEXT_CONTRAST },
];


function setMode(mode: ThemeMode): void {
  document.documentElement.setAttribute('data-theme', mode);
}

function relativeLuminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const linear = channels.map((value) =>
    value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(firstHex: string, secondHex: string): number {
  const first = relativeLuminance(firstHex);
  const second = relativeLuminance(secondHex);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('Tokens de diseño', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-theme');
  });

  (['light', 'dark'] as ThemeMode[]).forEach((mode) => {
    describe(`modo ${mode}`, () => {
      beforeEach(() => setMode(mode));

      Object.entries(expectedTokens[mode]).forEach(([name, value]) => {
        it(`define ${name} con el valor de la spec`, () => {
          expect(readToken(name)).toBe(value);
        });
      });

      contrastPairs.forEach((pair) => {
        it(`${pair.foreground} sobre ${pair.background} cumple ${pair.minimum}:1`, () => {
          const foreground = readToken(pair.foreground);
          const background = readToken(pair.background);

          const ratio = contrastRatio(foreground, background);

          expect(ratio).toBeGreaterThanOrEqual(pair.minimum);
        });
      });
    });
  });
});

describe('Modo oscuro del sistema (prefers-color-scheme)', () => {
  function findSystemDarkRule(): CSSStyleRule | null {
    for (const sheet of Array.from(document.styleSheets)) {
      for (const rule of Array.from(sheet.cssRules)) {
        if (rule instanceof CSSMediaRule && rule.conditionText.includes('prefers-color-scheme: dark')) {
          for (const innerRule of Array.from(rule.cssRules)) {
            if (innerRule instanceof CSSStyleRule && innerRule.selectorText.includes('data-theme')) {
              return innerRule;
            }
          }
        }
      }
    }
    return null;
  }

  it('existe una regla que aplica los tokens oscuros salvo que el usuario fuerce el claro', () => {
    const rule = findSystemDarkRule();

    expect(rule).not.toBeNull();
    expect(rule!.selectorText).toContain(':not([data-theme="light"])');
  });

  Object.entries(expectedTokens.dark).forEach(([name, value]) => {
    it(`la regla del sistema define ${name} igual que el modo oscuro`, () => {
      const rule = findSystemDarkRule();

      expect(rule!.style.getPropertyValue(name).trim()).toBe(value);
    });
  });
});
