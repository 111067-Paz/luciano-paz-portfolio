import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE_DATA } from '../../../core/data/profile.data';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-[var(--border)]">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <dl
          class="grid gap-6 py-8 md:grid-cols-3 md:gap-8"
          [attr.aria-label]="i18n.t().footer.colophonLabel"
        >
          <div>
            <dt class="text-xs font-semibold tracking-tight text-[var(--fg)]">
              {{ i18n.t().footer.authorshipTitle }}
            </dt>
            <dd class="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.t().footer.authorshipBody }}
            </dd>
          </div>

          <div>
            <dt class="text-xs font-semibold tracking-tight text-[var(--fg)]">
              {{ i18n.t().footer.privacyTitle }}
            </dt>
            <dd class="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.t().footer.privacyBody }}
            </dd>
          </div>

          <div>
            <dt class="text-xs font-semibold tracking-tight text-[var(--fg)]">
              {{ i18n.t().footer.creditsTitle }}
            </dt>
            <dd class="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.t().footer.creditsLead }}
              {{ i18n.t().footer.creditsMusicLabel }}
              <a
                href="https://ende.app/en"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-[var(--border-strong)] underline-offset-2 transition-colors hover:text-[var(--fg)] hover:decoration-[var(--accent)]"
                >ende.app</a
              >
              (<a
                href="https://ende.app/en/standard-license"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-[var(--border-strong)] underline-offset-2 transition-colors hover:text-[var(--fg)] hover:decoration-[var(--accent)]"
                >CC BY 4.0</a
              >).
              {{ i18n.t().footer.creditsSfx }}
            </dd>
          </div>
        </dl>

        <div
          class="flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] py-5 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center"
        >
          <p>
            © {{ year }} {{ profile.name }} · {{ i18n.pick(profile.location) }}
          </p>
          <p class="font-mono">{{ i18n.t().footer.builtWith }}</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly profile = PROFILE_DATA;
  protected readonly i18n = inject(LanguageService);
  protected readonly year = new Date().getFullYear();
}
