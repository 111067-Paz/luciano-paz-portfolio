import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function extractYoutubeId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const hostname = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let candidate: string | null = null;

    if (hostname === 'youtu.be') {
      candidate = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (hostname === 'youtube.com' || hostname === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/embed/')) {
        candidate = parsed.pathname.split('/')[2] ?? null;
      }
    }

    return candidate && YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
  } catch {
    return null;
  }
}

@Component({
  selector: 'app-youtube-facade',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div class="relative aspect-video w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
        @if (playing() && embedUrl(); as safeUrl) {
          <iframe
            [src]="safeUrl"
            [title]="title()"
            class="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        } @else {
          <button
            type="button"
            class="group relative flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            [attr.aria-label]="playLabel() + ': ' + title()"
            (click)="play()"
          >
            @if (thumbnailUrl(); as thumb) {
              <img
                [src]="thumb"
                [alt]="title()"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                (error)="onThumbnailError()"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            }
            <span
              class="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/25"
              aria-hidden="true"
            ></span>
            <span
              class="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--btn-primary-bg)]/95 text-[var(--btn-primary-fg)] shadow-md transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <svg class="ml-0.5 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        }
      </div>

      <div class="flex flex-col gap-2 p-4">
        <p class="font-mono text-xs text-[var(--fg-subtle)]">YouTube · {{ channel() }}</p>
        <p class="text-sm font-semibold text-[var(--fg)]">{{ title() }}</p>
        <a
          [href]="url()"
          target="_blank"
          rel="noopener noreferrer"
          class="self-start text-xs font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
        >
          {{ externalLinkLabel() }} ↗
        </a>
      </div>
    </article>
  `,
})
export class YoutubeFacadeComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly url = input.required<string>();
  readonly title = input.required<string>();
  readonly channel = input.required<string>();
  readonly playLabel = input.required<string>();
  readonly externalLinkLabel = input.required<string>();

  protected readonly playing = signal(false);
  private readonly fallbackThumb = signal(false);

  protected readonly videoId = computed(() => extractYoutubeId(this.url()));

  protected readonly thumbnailUrl = computed(() => {
    const id = this.videoId();
    if (!id) {
      return null;
    }
    const variant = this.fallbackThumb() ? 'hqdefault.jpg' : 'maxresdefault.jpg';
    return `https://i.ytimg.com/vi/${id}/${variant}`;
  });

  protected onThumbnailError(): void {
    if (!this.fallbackThumb()) {
      this.fallbackThumb.set(true);
    }
  }

  protected readonly embedUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.videoId();
    if (!id) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
    );
  });

  protected play(): void {
    if (!this.videoId()) {
      return;
    }
    this.playing.set(true);
  }
}
