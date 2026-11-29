import { hexToRgb, readToken } from "./theme-test-helpers";

function findRuleDeclaration(selector: string, property: string): string | null {
  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of Array.from(sheet.cssRules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText.split(',').map((s) => s.trim()).includes(selector)) {
        const value = rule.style.getPropertyValue(property);
        if (value) {
          return value.trim();
        }
      }
    }
  }
  return null;
}

describe('Estilos base con tokens', () => {
  let host: HTMLElement;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
  });

  afterEach(() => {
    host.remove();
    document.documentElement.removeAttribute('data-theme');
  });

  [
    { mode: 'light' },
    { mode: 'dark' },
  ].forEach(({ mode }) => {
    it(`botón primario en reposo usa accent y text-on-accent (${mode})`, () => {
      document.documentElement.setAttribute('data-theme', mode);
      host.innerHTML = '<button class="btn-primary">Guardar</button>';
      const button = host.querySelector('button') as HTMLElement;

      const style = getComputedStyle(button);

      expect(style.backgroundColor).toBe(hexToRgb(readToken('--accent')));
      expect(style.color).toBe(hexToRgb(readToken('--text-on-accent')));
    });
  });

  it('botón primario en hover usa accent-hover', () => {
    expect(findRuleDeclaration('.btn-primary:hover', 'background-color')).toBe('var(--accent-hover)');
  });

  it('botón primario presionado usa accent-pressed', () => {
    expect(findRuleDeclaration('.btn-primary:active', 'background-color')).toBe('var(--accent-pressed)');
  });

  it('el texto del botón primario nunca es blanco en ningún estado', () => {
    expect(findRuleDeclaration('.btn-primary', 'color')).toBe('var(--text-on-accent)');
    expect(findRuleDeclaration('.btn-primary:hover', 'color') ?? 'var(--text-on-accent)').toBe('var(--text-on-accent)');
  });

  it('botón secundario usa borde border-strong y texto text-primary', () => {
    host.innerHTML = '<button class="btn-secondary">Cancelar</button>';
    const button = host.querySelector('button') as HTMLElement;

    const style = getComputedStyle(button);

    expect(style.borderTopColor).toBe(hexToRgb(readToken('--border-strong')));
    expect(style.color).toBe(hexToRgb(readToken('--text-primary')));
  });

  it('todo elemento enfocable muestra contorno con focus-ring', () => {
    expect(findRuleDeclaration(':focus-visible', 'outline')).toContain('var(--focus-ring)');
  });

  it('el fondo y el texto de la página usan bg-app y text-primary', () => {
    const style = getComputedStyle(document.body);

    expect(style.backgroundColor).toBe(hexToRgb(readToken('--bg-app')));
    expect(style.color).toBe(hexToRgb(readToken('--text-primary')));
  });
});
