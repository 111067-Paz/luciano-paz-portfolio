import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center"
      aria-labelledby="not-found-heading"
    >
      <p class="font-mono text-sm text-[var(--fg-subtle)]">{{ i18n.t().notFound.code }}</p>
      <h1 id="not-found-heading" class="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)]">
        {{ i18n.t().notFound.title }}
      </h1>
      <p class="mt-3 text-sm text-[var(--fg-muted)]">
        {{ i18n.t().notFound.description }}
      </p>
      <a
        routerLink="/"
        class="btn-tactile mt-8 inline-flex h-10 items-center justify-center rounded-lg border border-transparent bg-[var(--btn-primary-bg)] px-4 text-sm font-medium leading-none text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
      >
        {{ i18n.t().notFound.backHome }}
      </a>
    </section>
  `,
})
export class NotFoundComponent {
  protected readonly i18n = inject(LanguageService);

  constructor() {
    effect(() => {
      this.i18n.setPageTitle(this.i18n.t().seo.notFoundTitle);
    });
  }
}
