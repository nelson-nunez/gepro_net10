import { ThemeService } from './theme.service';

const STORAGE_KEY = 'gepro-theme';

function simulateSystemMode(mode: 'light' | 'dark'): void {
  spyOn(window, 'matchMedia').and.callFake(
    (query: string) => ({ matches: query.includes('dark') && mode === 'dark', media: query }) as MediaQueryList,
  );
}

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    document.documentElement.removeAttribute('data-theme');
  });

  afterEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    document.documentElement.removeAttribute('data-theme');
  });

  it('sin preferencia guardada y con el sistema en oscuro, el modo es oscuro', () => {
    simulateSystemMode('dark');

    const service = new ThemeService();

    expect(service.mode()).toBe('dark');
  });

  it('sin preferencia guardada y con el sistema en claro, el modo es claro', () => {
    simulateSystemMode('light');

    const service = new ThemeService();

    expect(service.mode()).toBe('light');
  });

  it('sin preferencia guardada no fuerza data-theme: sigue al sistema', () => {
    simulateSystemMode('dark');

    new ThemeService();

    expect(document.documentElement.hasAttribute('data-theme')).toBeFalse();
  });

  it('alternar desde el modo del sistema cambia al modo contrario y lo aplica', () => {
    simulateSystemMode('dark');
    const service = new ThemeService();

    service.toggle();

    expect(service.mode()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('alternar guarda la elección y un servicio nuevo la recupera (recarga)', () => {
    simulateSystemMode('light');
    new ThemeService().toggle();

    const reloadedService = new ThemeService();

    expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
    expect(reloadedService.mode()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('la preferencia guardada gana sobre el modo del sistema', () => {
    simulateSystemMode('dark');
    localStorage.setItem(STORAGE_KEY, 'light');

    const service = new ThemeService();

    expect(service.mode()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('ignora un valor guardado inválido y usa el modo del sistema', () => {
    simulateSystemMode('dark');
    localStorage.setItem(STORAGE_KEY, 'azul');

    const service = new ThemeService();

    expect(service.mode()).toBe('dark');
  });
});
