import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-video-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="card-surface overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div class="relative aspect-video w-full overflow-hidden border-b border-[var(--border)] bg-black">
        @if (playing()) {
          <video
            [src]="src()"
            [poster]="poster()"
            controls
            autoplay
            playsinline
            preload="metadata"
            class="h-full w-full bg-black object-contain"
          ></video>
        } @else {
          <button
            type="button"
            class="group relative flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            [attr.aria-label]="playLabel() + ': ' + title()"
            (click)="play()"
          >
            <img
              [src]="poster()"
              [alt]="title()"
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
              class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span
              class="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20"
              aria-hidden="true"
            ></span>
            <span
              class="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--btn-primary-bg)]/95 text-[var(--btn-primary-fg)] shadow-lg transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <svg class="ml-0.5 h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        }
      </div>

      <div class="flex flex-col gap-1.5 p-4 sm:p-5">
        <p class="text-sm font-semibold text-[var(--fg)]">{{ title() }}</p>
        <p class="text-xs leading-relaxed text-[var(--fg-muted)]">{{ caption() }}</p>
      </div>
    </article>
  `,
})
export class VideoShowcaseComponent {
  readonly src = input.required<string>();
  readonly poster = input.required<string>();
  readonly title = input.required<string>();
  readonly caption = input.required<string>();
  readonly playLabel = input.required<string>();

  protected readonly playing = signal(false);

  protected play(): void {
    this.playing.set(true);
  }
}
