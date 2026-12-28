import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PROJECTS_DATA } from '../../core/data/projects.data';
import { LanguageService } from '../../core/services/language.service';
import { ProjectGalleryComponent } from '../../shared/components/project-gallery/project-gallery.component';
import { VideoShowcaseComponent } from '../../shared/components/video-showcase/video-showcase.component';
import { YoutubeFacadeComponent } from '../../shared/components/youtube-facade/youtube-facade.component';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, YoutubeFacadeComponent, ProjectGalleryComponent, VideoShowcaseComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <a
        routerLink="/"
        fragment="projects"
        class="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
      >
        <span aria-hidden="true">←</span>
        {{ i18n.t().projects.backToProjects }}
      </a>

      @if (project(); as item) {
        <article class="mt-8">
          <header class="border-b border-[var(--border)] pb-8">
            <p class="font-mono text-xs text-[var(--fg-subtle)]">
              {{ i18n.pick(item.badge) }} · {{ item.period }}
            </p>
            <h1 class="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
              {{ i18n.pick(item.title) }}
            </h1>
            <p class="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.pick(item.summary) }}
            </p>

            @if (item.coverImage) {
              <div
                class="mt-6 aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
              >
                <img
                  [src]="item.coverImage"
                  [alt]="i18n.pick(item.title)"
                  width="960"
                  height="540"
                  fetchpriority="high"
                  decoding="async"
                  class="h-full w-full object-cover"
                />
              </div>
            }

            <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              @for (tech of item.stack; track tech) {
                <li
                  class="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)]"
                >
                  {{ tech }}
                </li>
              }
            </ul>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              @for (link of item.links; track link.url) {
                <a
                  [href]="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-tactile inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium leading-none text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  {{ i18n.pick(link.label) }}
                  <span aria-hidden="true">↗</span>
                </a>
              }
            </div>
          </header>

          <div class="mt-10 space-y-10">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" class="text-lg font-semibold text-[var(--fg)]">
                {{ i18n.t().projects.sections.overview }}
              </h2>
              <p class="mt-3 text-base leading-relaxed text-[var(--fg-muted)]">
                {{ i18n.pick(item.overview) }}
              </p>
            </section>

            <section aria-labelledby="role-heading">
              <h2 id="role-heading" class="text-lg font-semibold text-[var(--fg)]">
                {{ i18n.t().projects.sections.teamRole }}
              </h2>
              <p class="mt-3 text-base leading-relaxed text-[var(--fg-muted)]">
                {{ i18n.pick(item.teamRole) }}
              </p>

              @if (item.leadershipPoints?.length) {
                <ul class="mt-4 space-y-3">
                  @for (point of item.leadershipPoints; track point.es) {
                    @let parts = splitLead(i18n.pick(point));
                    <li
                      class="card-surface rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--fg-muted)]"
                    >
                      @if (parts.lead) {
                        <span class="font-medium text-[var(--fg)]">{{ parts.lead }}:</span>
                        {{ parts.body }}
                      } @else {
                        {{ parts.body }}
                      }
                    </li>
                  }
                </ul>
              }
            </section>

            <section aria-labelledby="highlights-heading">
              <h2 id="highlights-heading" class="text-lg font-semibold text-[var(--fg)]">
                {{ i18n.t().projects.sections.highlights }}
              </h2>
              <ul class="mt-4 space-y-3">
                @for (point of item.highlights; track point.es) {
                  <li class="flex items-start gap-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                    <span
                      class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    ></span>
                    <span>{{ i18n.pick(point) }}</span>
                  </li>
                }
              </ul>
            </section>

            <section aria-labelledby="arch-heading">
              <h2 id="arch-heading" class="text-lg font-semibold text-[var(--fg)]">
                {{ i18n.t().projects.sections.architecture }}
              </h2>
              <ul class="mt-4 space-y-3">
                @for (point of item.architecture; track point.es) {
                  <li
                    class="card-surface rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--fg-muted)]"
                  >
                    {{ i18n.pick(point) }}
                  </li>
                }
              </ul>
            </section>

            @if (item.demoVideo; as demo) {
              <section aria-labelledby="demo-video-heading">
                <h2 id="demo-video-heading" class="text-lg font-semibold text-[var(--fg)]">
                  {{ i18n.t().projects.sections.demoVideo }}
                </h2>
                <div class="mt-4">
                  <app-video-showcase
                    [src]="demo.src"
                    [poster]="demo.poster"
                    [title]="i18n.pick(demo.title)"
                    [caption]="i18n.pick(demo.caption)"
                    [playLabel]="i18n.t().projects.playDemoVideo"
                  />
                </div>
              </section>
            }

            @if (item.gallery?.length) {
              <section aria-labelledby="gallery-heading">
                <h2 id="gallery-heading" class="text-lg font-semibold text-[var(--fg)]">
                  {{ i18n.t().projects.sections.gallery }}
                </h2>
                <div class="mt-4">
                  <app-project-gallery [images]="item.gallery!" />
                </div>
              </section>
            }

            @if (item.presentations?.length) {
              <section aria-labelledby="presentations-heading">
                <h2 id="presentations-heading" class="text-lg font-semibold text-[var(--fg)]">
                  {{ i18n.t().projects.sections.presentations }}
                </h2>
                <div class="mt-4 grid gap-4 sm:grid-cols-2">
                  @for (video of item.presentations; track video.url) {
                    <app-youtube-facade
                      [url]="video.url"
                      [title]="i18n.pick(video.title)"
                      [channel]="video.channel"
                      [playLabel]="i18n.t().projects.playPresentation"
                      [externalLinkLabel]="i18n.t().projects.watchOnYoutube"
                    />
                  }
                </div>
              </section>
            }
          </div>
        </article>
      } @else {
        <section class="py-20 text-center">
          <p class="font-mono text-sm text-[var(--fg-subtle)]">{{ i18n.t().notFound.code }}</p>
          <h1 class="mt-2 text-2xl font-semibold text-[var(--fg)]">
            {{ i18n.t().notFound.title }}
          </h1>
          <p class="mt-2 text-sm text-[var(--fg-muted)]">
            {{ i18n.t().notFound.description }}
          </p>
          <a
            routerLink="/"
            class="btn-tactile mt-6 inline-flex h-10 items-center justify-center rounded-lg border border-transparent bg-[var(--btn-primary-bg)] px-4 text-sm font-medium leading-none text-[var(--btn-primary-fg)]"
          >
            {{ i18n.t().notFound.backHome }}
          </a>
        </section>
      }
    </div>
  `,
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly i18n = inject(LanguageService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  protected readonly project = computed(() =>
    PROJECTS_DATA.find((item) => item.slug === this.slug()) ?? null,
  );

  constructor() {
    effect(() => {
      const current = this.project();
      if (current) {
        this.i18n.setPageTitle(`${this.i18n.pick(current.title)} - Luciano Paz`);
      } else {
        this.i18n.setPageTitle(this.i18n.t().seo.notFoundTitle);
      }
    });
  }

  protected splitLead(text: string): { lead: string | null; body: string } {
    const idx = text.indexOf(': ');
    return idx > 0
      ? { lead: text.slice(0, idx), body: text.slice(idx + 2) }
      : { lead: null, body: text };
  }
}
