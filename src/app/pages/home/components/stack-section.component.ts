import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { STACK_DATA } from '../../../core/data/stack.data';
import { LocalizedText } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-stack-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="stack"
      class="border-t border-[var(--border)] py-16"
      aria-labelledby="stack-heading"
    >
      <div class="mb-10">
        <h2 id="stack-heading" class="text-2xl font-semibold tracking-tight text-[var(--fg)]">
          {{ i18n.t().stack.title }}
        </h2>
        <p class="mt-2 text-sm text-[var(--fg-muted)]">
          {{ i18n.t().stack.subtitle }}
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2">
        @for (group of stackGroups; track group.id) {
          <div
            class="card-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            [class.sm:col-span-2]="$last && $even"
          >
            <h3 class="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg)]">
              {{ i18n.pick(group.title) }}
            </h3>
            <ul class="mt-4 flex flex-wrap gap-2">
              @for (item of group.items; track stackItemLabel(item)) {
                <li
                  class="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--fg-muted)]"
                >
                  {{ stackItemLabel(item) }}
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
})
export class StackSectionComponent {
  protected readonly stackGroups = STACK_DATA;
  protected readonly i18n = inject(LanguageService);

  protected stackItemLabel(item: string | LocalizedText): string {
    return typeof item === 'string' ? item : this.i18n.pick(item);
  }
}
