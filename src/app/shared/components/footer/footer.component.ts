import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE_DATA } from '../../../core/data/profile.data';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-[var(--border)]">
      <div
        class="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-4 py-8 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center sm:px-6"
      >
        <p>
          © {{ year }} {{ profile.name }} · {{ i18n.pick(profile.location) }}
        </p>
        <p class="font-mono">{{ i18n.t().footer.builtWith }}</p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly profile = PROFILE_DATA;
  protected readonly i18n = inject(LanguageService);
  protected readonly year = new Date().getFullYear();
}
