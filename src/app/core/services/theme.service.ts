import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Theme } from '../models/portfolio.models';

const STORAGE_KEY = 'lp-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  private readonly themeSignal = signal<Theme>(this.resolveInitialTheme());

  readonly theme = this.themeSignal.asReadonly();
  readonly isDark = computed(() => this.themeSignal() === 'dark');

  constructor() {
    effect(() => {
      const current = this.themeSignal();
      this.document.documentElement.classList.toggle('dark', current === 'dark');
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Storage may be unavailable in restricted contexts
      }
    });
  }

  toggle(): void {
    this.themeSignal.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  setTheme(theme: Theme): void {
    this.themeSignal.set(theme);
  }

  private resolveInitialTheme(): Theme {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Ignore storage access errors
    }

    if (this.document.documentElement.classList.contains('dark')) {
      return 'dark';
    }

    return 'dark';
  }
}
