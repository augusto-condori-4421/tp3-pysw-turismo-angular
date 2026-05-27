import { Injectable, signal, computed } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

/**
 * Servicio para manejar el tema claro/oscuro (dark mode)
 * Persiste la preferencia en localStorage
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly KEY = 'vm-dark';
  private readonly doc = inject(DOCUMENT);

  // Signal que indica si el modo oscuro está activo
  isDark = signal<boolean>(this._loadPreference());

  constructor() {
    // Aplica el tema guardado al inicializar
    this._apply(this.isDark());
  }

  /** Alterna entre claro y oscuro */
  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this._apply(next);
    localStorage.setItem(this.KEY, String(next));
  }

  private _loadPreference(): boolean {
    const saved = localStorage.getItem(this.KEY);
    if (saved !== null) return saved === 'true';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }

  private _apply(dark: boolean): void {
    this.doc.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
  }
}
