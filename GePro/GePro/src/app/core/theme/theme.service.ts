import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'gepro-theme';

/**
 * Modo de color de la aplicación (spec 004).
 * Sin elección guardada sigue al sistema operativo; al alternar, la elección se guarda
 * y se aplica con el atributo data-theme del documento.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly mode = signal<ThemeMode>(this.readInitialMode());

  constructor() {
    const savedMode = this.readSavedMode();
    if (savedMode !== null) {
      this.applyToDocument(savedMode);
    }
  }

  toggle(): void {
    const nextMode: ThemeMode = this.mode() === 'dark' ? 'light' : 'dark';
    this.mode.set(nextMode);
    localStorage.setItem(STORAGE_KEY, nextMode);
    this.applyToDocument(nextMode);
  }

  private readInitialMode(): ThemeMode {
    const savedMode = this.readSavedMode();
    if (savedMode !== null) {
      return savedMode;
    }
    return this.readSystemMode();
  }

  private readSavedMode(): ThemeMode | null {
    const savedValue = localStorage.getItem(STORAGE_KEY);
    if (savedValue === 'light' || savedValue === 'dark') {
      return savedValue;
    }
    return null;
  }

  private readSystemMode(): ThemeMode {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (systemPrefersDark) {
      return 'dark';
    }
    return 'light';
  }

  private applyToDocument(mode: ThemeMode): void {
    document.documentElement.setAttribute('data-theme', mode);
  }
}
