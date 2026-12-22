import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { UI_DICTIONARY, UiDictionary } from '../data/i18n.data';
import { Language, LocalizedText } from '../models/portfolio.models';

const STORAGE_KEY = 'lp-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly titleService = inject(Title);

  private readonly languageSignal = signal<Language>(this.resolveInitialLanguage());

  readonly language = this.languageSignal.asReadonly();
  readonly t = computed<UiDictionary>(() => UI_DICTIONARY[this.languageSignal()]);

  constructor() {
    effect(() => {
      const lang = this.languageSignal();
      this.document.documentElement.lang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Storage may be unavailable in restricted contexts
      }
    });
  }

  setLanguage(lang: Language): void {
    this.languageSignal.set(lang);
  }

  toggle(): void {
    this.languageSignal.update((current) => (current === 'es' ? 'en' : 'es'));
  }

  pick(text: LocalizedText): string {
    return text[this.languageSignal()];
  }

  setPageTitle(title: string): void {
    this.titleService.setTitle(title);
  }

  private resolveInitialLanguage(): Language {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'es' || stored === 'en') {
        return stored;
      }
    } catch {
      // Ignore storage access errors
    }

    const browserLang = typeof navigator !== 'undefined' ? navigator.language?.toLowerCase() : 'es';
    return browserLang?.startsWith('en') ? 'en' : 'es';
  }
}
