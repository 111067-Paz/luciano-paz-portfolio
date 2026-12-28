import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE_DATA } from '../../../core/data/profile.data';
import { Language } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md"
    >
      <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          routerLink="/"
          class="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)] transition-opacity hover:opacity-80"
          (click)="closeMenu()"
        >
          <span
            class="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] font-mono text-xs font-medium text-[var(--fg)]"
            aria-hidden="true"
          >
            {{ profile.monogram }}
          </span>
          <span>{{ profile.name }}</span>
        </a>

        <nav class="hidden items-center gap-6 md:flex" aria-label="Primary">
          <a
            routerLink="/"
            fragment="projects"
            class="text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {{ i18n.t().nav.projects }}
          </a>
          <a
            routerLink="/"
            fragment="workflow"
            class="text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {{ i18n.t().nav.workflow }}
          </a>
          <a
            routerLink="/"
            fragment="stack"
            class="text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {{ i18n.t().nav.stack }}
          </a>
          <a
            routerLink="/"
            fragment="about"
            class="text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {{ i18n.t().nav.about }}
          </a>
          <a
            routerLink="/"
            fragment="contact"
            class="text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {{ i18n.t().nav.contact }}
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <!-- Language switcher ES | EN -->
          <div
            class="inline-flex h-9 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-xs md:h-8"
            role="group"
            [attr.aria-label]="i18n.t().nav.switchLanguage"
          >
            <button
              type="button"
              class="btn-tactile inline-flex h-full items-center justify-center rounded-full px-2.5 leading-none transition-colors"
              [class.bg-[var(--btn-primary-bg)]]="i18n.language() === 'es'"
              [class.text-[var(--btn-primary-fg)]]="i18n.language() === 'es'"
              [class.text-[var(--fg-muted)]]="i18n.language() !== 'es'"
              [attr.aria-pressed]="i18n.language() === 'es'"
              (click)="setLang('es')"
            >
              ES
            </button>
            <button
              type="button"
              class="btn-tactile inline-flex h-full items-center justify-center rounded-full px-2.5 leading-none transition-colors"
              [class.bg-[var(--btn-primary-bg)]]="i18n.language() === 'en'"
              [class.text-[var(--btn-primary-fg)]]="i18n.language() === 'en'"
              [class.text-[var(--fg-muted)]]="i18n.language() !== 'en'"
              [attr.aria-pressed]="i18n.language() === 'en'"
              (click)="setLang('en')"
            >
              EN
            </button>
          </div>

          <!-- Theme switcher Sun / Moon -->
          <button
            type="button"
            class="btn-tactile flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] md:h-8 md:w-8"
            [attr.aria-label]="
              theme.isDark() ? i18n.t().nav.toggleThemeToLight : i18n.t().nav.toggleThemeToDark
            "
            (click)="theme.toggle()"
          >
            @if (theme.isDark()) {
              <!-- Sun icon -->
              <svg
                aria-hidden="true"
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            } @else {
              <!-- Moon icon -->
              <svg
                aria-hidden="true"
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            }
          </button>

          <!-- Mobile menu toggle -->
          <button
            type="button"
            class="btn-tactile flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] md:hidden"
            [attr.aria-expanded]="mobileMenuOpen()"
            [attr.aria-label]="
              mobileMenuOpen() ? i18n.t().nav.closeMenu : i18n.t().nav.openMenu
            "
            (click)="toggleMenu()"
          >
            @if (mobileMenuOpen()) {
              <svg
                aria-hidden="true"
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            } @else {
              <svg
                aria-hidden="true"
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            }
          </button>
        </div>
      </div>

      @if (mobileMenuOpen()) {
        <nav
          class="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <ul class="flex flex-col gap-1">
            <li>
              <a
                routerLink="/"
                fragment="projects"
                class="block rounded-md px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                (click)="closeMenu()"
              >
                {{ i18n.t().nav.projects }}
              </a>
            </li>
            <li>
              <a
                routerLink="/"
                fragment="workflow"
                class="block rounded-md px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                (click)="closeMenu()"
              >
                {{ i18n.t().nav.workflow }}
              </a>
            </li>
            <li>
              <a
                routerLink="/"
                fragment="stack"
                class="block rounded-md px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                (click)="closeMenu()"
              >
                {{ i18n.t().nav.stack }}
              </a>
            </li>
            <li>
              <a
                routerLink="/"
                fragment="about"
                class="block rounded-md px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                (click)="closeMenu()"
              >
                {{ i18n.t().nav.about }}
              </a>
            </li>
            <li>
              <a
                routerLink="/"
                fragment="contact"
                class="block rounded-md px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                (click)="closeMenu()"
              >
                {{ i18n.t().nav.contact }}
              </a>
            </li>
          </ul>
        </nav>
      }
    </header>
  `,
})
export class HeaderComponent {
  protected readonly profile = PROFILE_DATA;
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(LanguageService);
  protected readonly mobileMenuOpen = signal(false);

  protected setLang(lang: Language): void {
    this.i18n.setLanguage(lang);
  }

  protected toggleMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
