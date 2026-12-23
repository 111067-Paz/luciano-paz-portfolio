import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ProjectScreenshot } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-project-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown)': 'onKeydown($event)',
  },
  template: `
    <div class="grid gap-4 sm:grid-cols-2">
      @for (shot of images(); track shot.src; let idx = $index) {
        <figure class="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <button
            type="button"
            class="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            [attr.aria-label]="i18n.t().projects.galleryControls.openImage + ': ' + i18n.pick(shot.caption)"
            (click)="open(idx)"
          >
            <div class="aspect-video w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
              <img
                [src]="shot.src"
                [alt]="i18n.pick(shot.alt)"
                width="960"
                height="540"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <figcaption class="px-4 py-3 text-xs leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.pick(shot.caption) }}
            </figcaption>
          </button>
        </figure>
      }
    </div>

    @if (activeImage(); as current) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="i18n.pick(current.caption)"
        (click)="close()"
      >
        <div
          class="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center gap-4"
          (click)="$event.stopPropagation()"
        >
          <div class="flex w-full items-center justify-between gap-4">
            <p class="font-mono text-xs text-white/80">
              {{ activeIndex()! + 1 }} / {{ images().length }}
            </p>
            <button
              type="button"
              class="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              [attr.aria-label]="i18n.t().projects.galleryControls.closeLightbox"
              (click)="close()"
            >
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <img
            [src]="current.src"
            [alt]="i18n.pick(current.alt)"
            class="max-h-[72vh] w-auto max-w-full rounded-xl border border-white/15 bg-black/40 object-contain shadow-2xl"
          />

          <div class="flex w-full flex-wrap items-center justify-between gap-4">
            <p class="max-w-2xl text-sm text-white/90">
              {{ i18n.pick(current.caption) }}
            </p>

            @if (images().length > 1) {
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  [attr.aria-label]="i18n.t().projects.galleryControls.previousImage"
                  (click)="previous()"
                >
                  <svg
                    class="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button
                  type="button"
                  class="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  [attr.aria-label]="i18n.t().projects.galleryControls.nextImage"
                  (click)="next()"
                >
                  <svg
                    class="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class ProjectGalleryComponent {
  readonly images = input.required<readonly ProjectScreenshot[]>();
  protected readonly i18n = inject(LanguageService);

  protected readonly activeIndex = signal<number | null>(null);

  protected readonly activeImage = computed(() => {
    const idx = this.activeIndex();
    const list = this.images();
    return idx !== null && idx >= 0 && idx < list.length ? list[idx] : null;
  });

  protected open(index: number): void {
    this.activeIndex.set(index);
  }

  protected close(): void {
    this.activeIndex.set(null);
  }

  protected previous(): void {
    const len = this.images().length;
    const current = this.activeIndex();
    if (current === null || len <= 1) {
      return;
    }
    this.activeIndex.set((current - 1 + len) % len);
  }

  protected next(): void {
    const len = this.images().length;
    const current = this.activeIndex();
    if (current === null || len <= 1) {
      return;
    }
    this.activeIndex.set((current + 1) % len);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.activeIndex() === null) {
      return;
    }
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowLeft') {
      this.previous();
    } else if (event.key === 'ArrowRight') {
      this.next();
    }
  }
}
