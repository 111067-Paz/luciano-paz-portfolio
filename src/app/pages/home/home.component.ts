import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ADDITIONAL_PROJECTS_DATA, PROJECTS_DATA } from '../../core/data/projects.data';
import { ClipboardService } from '../../core/services/clipboard.service';
import { LanguageService } from '../../core/services/language.service';
import { StackSectionComponent } from './components/stack-section.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, StackSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-5xl px-4 sm:px-6">
      <!-- HERO -->
      <section class="pt-10 pb-14 sm:py-24" aria-labelledby="hero-heading">
        <div class="grid items-center gap-8 lg:grid-cols-[1fr_300px] lg:gap-12">
          <div>
            <p
              class="mb-4 inline-flex items-start gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)] sm:items-center"
            >
              <span
                class="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] sm:mt-0"
                aria-hidden="true"
              ></span>
              <span>
                {{ i18n.pick(profile.location) }} · {{ i18n.pick(profile.availability) }}
              </span>
            </p>

            <h1
              id="hero-heading"
              class="text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl"
            >
              {{ profile.name }}
            </h1>

            @let roleParts = splitRole(i18n.pick(profile.role));
            <p class="mt-3 text-lg font-medium text-[var(--fg-muted)] sm:text-xl">
              {{ roleParts.lead }}@if (roleParts.stack) {
                <span class="text-[var(--fg-subtle)]"> · </span>
                <span class="text-[var(--accent)]">{{ roleParts.stack }}</span>
              }
            </p>

            <p class="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.pick(profile.heroDescription) }}
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              @if (profile.cvUrl) {
                <a
                  [href]="i18n.pick(profile.cvUrl)"
                  download
                  class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-transparent bg-[var(--btn-primary-bg)] px-4 text-sm font-medium leading-none text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
                >
                  {{ i18n.t().hero.downloadCv }}
                </a>
              }

              <a
                [href]="profile.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium leading-none text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>

              <a
                [href]="profile.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium leading-none text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>

              <a
                [href]="'mailto:' + profile.email"
                class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium leading-none text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                Email
              </a>
            </div>
          </div>

          <!-- Blended cutout portrait -->
          <div
            class="relative mx-auto flex w-full max-w-[240px] items-end justify-center sm:max-w-[260px] lg:mx-0 lg:max-w-[300px] lg:justify-self-end"
          >
            @if (profile.photoUrl) {
              <div
                class="hero-portrait-glow pointer-events-none absolute -inset-6 rounded-full blur-2xl"
                aria-hidden="true"
              ></div>
              <img
                [src]="profile.photoUrl"
                [alt]="profile.name"
                width="500"
                height="640"
                fetchpriority="high"
                decoding="async"
                class="hero-portrait-fade relative z-10 h-auto w-full select-none object-contain"
              />
            } @else {
              <div
                class="hidden h-56 w-56 flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:flex"
                [attr.aria-label]="i18n.t().hero.photoCaption"
                role="img"
              >
                <span class="font-mono text-4xl font-semibold tracking-tight text-[var(--fg)]">
                  {{ profile.monogram }}
                </span>
                <span class="mt-2 font-mono text-[11px] text-[var(--fg-subtle)]">
                  Java · Angular
                </span>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- FEATURED PROJECTS -->
      <section
        id="projects"
        class="border-t border-[var(--border)] py-16"
        aria-labelledby="projects-heading"
      >
        <div class="mb-10">
          <h2 id="projects-heading" class="text-2xl font-semibold tracking-tight text-[var(--fg)]">
            {{ i18n.t().projects.title }}
          </h2>
          <p class="mt-2 text-sm text-[var(--fg-muted)]">
            {{ i18n.t().projects.subtitle }}
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          @for (project of projects; track project.slug) {
            <article
              class="card-interactive group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div>
                @if (project.coverImage) {
                  <a
                    [routerLink]="['/projects', project.slug]"
                    class="block aspect-video w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]"
                  >
                    <img
                      [src]="project.coverImage"
                      [alt]="i18n.pick(project.title)"
                      width="960"
                      height="540"
                      loading="lazy"
                      decoding="async"
                      class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                }

                <div class="p-6 pb-0">
                  <p class="font-mono text-xs text-[var(--fg-subtle)]">
                    {{ i18n.pick(project.badge) }}
                  </p>
                  <h3 class="mt-2 text-xl font-semibold tracking-tight text-[var(--fg)]">
                    <a
                      [routerLink]="['/projects', project.slug]"
                      class="transition-colors hover:text-[var(--accent)]"
                    >
                      {{ i18n.pick(project.title) }}
                    </a>
                  </h3>
                  <p class="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {{ i18n.pick(project.summary) }}
                  </p>

                  <ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                    @for (tech of project.stack; track tech) {
                      <li
                        class="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)]"
                      >
                        {{ tech }}
                      </li>
                    }
                  </ul>
                </div>
              </div>

              <div
                class="mx-6 mb-6 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4"
              >
                <a
                  [routerLink]="['/projects', project.slug]"
                  class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                >
                  {{ i18n.t().projects.viewCaseStudy }}
                  <span aria-hidden="true">→</span>
                </a>

                <div class="flex flex-wrap items-center gap-3">
                  @for (link of project.links; track link.url) {
                    @if (link.kind === 'repo') {
                      <a
                        [href]="link.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-xs font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                      >
                        {{ i18n.pick(link.label) }} ↗
                      </a>
                    }
                  }
                </div>
              </div>
            </article>
          }
        </div>

        <div class="mt-12" aria-labelledby="additional-projects-heading">
          <h3
            id="additional-projects-heading"
            class="text-lg font-semibold tracking-tight text-[var(--fg)]"
          >
            {{ i18n.t().projects.additionalTitle }}
          </h3>
          <p class="mt-1.5 text-sm text-[var(--fg-muted)]">
            {{ i18n.t().projects.additionalSubtitle }}
          </p>

          <div class="mt-6 grid gap-5 md:grid-cols-3">
            @for (project of additionalProjects; track project.id) {
              <article
                class="card-interactive flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div>
                  <p class="font-mono text-xs text-[var(--fg-subtle)]">
                    {{ i18n.pick(project.badge) }}
                  </p>
                  <h4 class="mt-2 text-base font-semibold tracking-tight text-[var(--fg)]">
                    {{ i18n.pick(project.title) }}
                  </h4>
                  <p class="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {{ i18n.pick(project.summary) }}
                  </p>

                  <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                    @for (tech of project.stack; track tech) {
                      <li
                        class="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-xs text-[var(--fg-muted)]"
                      >
                        {{ tech }}
                      </li>
                    }
                  </ul>
                </div>

                <div class="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-3.5">
                  @for (link of project.links; track link.url) {
                    <a
                      [href]="link.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-xs font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                    >
                      {{ i18n.pick(link.label) }} ↗
                    </a>
                  }
                </div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- HOW I WORK -->
      <section
        id="workflow"
        class="border-t border-[var(--border)] py-16"
        aria-labelledby="workflow-heading"
      >
        <div class="mb-10">
          <h2 id="workflow-heading" class="text-2xl font-semibold tracking-tight text-[var(--fg)]">
            {{ i18n.t().workflow.title }}
          </h2>
          <p class="mt-2 text-sm text-[var(--fg-muted)]">
            {{ i18n.t().workflow.subtitle }}
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          @for (pillar of profile.workPillars; track pillar.id) {
            <article class="card-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 class="text-base font-semibold text-[var(--fg)]">
                {{ i18n.pick(pillar.title) }}
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {{ i18n.pick(pillar.description) }}
              </p>
            </article>
          }
        </div>
      </section>

      <!-- TECH STACK (deferred chunk loaded on viewport) -->
      @defer (on viewport) {
        <app-stack-section />
      } @placeholder {
        <section
          id="stack"
          class="min-h-[420px] border-t border-[var(--border)] py-16"
          aria-hidden="true"
        ></section>
      }

      <!-- ABOUT, EDUCATION & LANGUAGES -->
      <section
        id="about"
        class="border-t border-[var(--border)] py-16"
        aria-labelledby="about-heading"
      >
        <div class="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="about-heading" class="text-2xl font-semibold tracking-tight text-[var(--fg)]">
              {{ i18n.t().about.title }}
            </h2>
            <p class="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.pick(profile.about) }}
            </p>
          </div>

          <div class="space-y-4">
            <div class="card-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 class="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg-subtle)]">
                {{ i18n.t().about.educationTitle }}
              </h3>
              <p class="mt-2 text-sm font-semibold text-[var(--fg)]">
                {{ i18n.pick(profile.education.degree) }}
              </p>
              <p class="mt-0.5 text-sm text-[var(--fg-muted)]">
                {{ profile.education.institution }}
              </p>
              <p class="mt-2 font-mono text-xs text-[var(--accent)]">
                {{ i18n.pick(profile.education.status) }}
              </p>
            </div>

            <div class="card-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 class="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg-subtle)]">
                {{ i18n.t().about.languagesTitle }}
              </h3>
              <ul class="mt-2 space-y-1.5 text-sm text-[var(--fg-muted)]">
                @for (lang of profile.languages; track lang.name.es) {
                  <li>
                    <span class="font-medium text-[var(--fg)]">{{ i18n.pick(lang.name) }}:</span>
                    {{ i18n.pick(lang.level) }}
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section
        id="contact"
        class="border-t border-[var(--border)] py-16"
        aria-labelledby="contact-heading"
      >
        <div class="card-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 id="contact-heading" class="text-2xl font-semibold tracking-tight text-[var(--fg)]">
            {{ i18n.t().contact.title }}
          </h2>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            {{ i18n.t().contact.subtitle }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a
              [href]="'mailto:' + profile.email"
              class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-transparent bg-[var(--btn-primary-bg)] px-4 text-sm font-medium leading-none text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
            >
              {{ profile.email }}
            </a>

            <button
              type="button"
              class="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--border-strong)]"
              [attr.aria-label]="
                clipboard.copied() ? i18n.t().contact.copied : i18n.t().contact.copyEmail
              "
              [attr.title]="
                clipboard.copied() ? i18n.t().contact.copied : i18n.t().contact.copyEmail
              "
              (click)="copyEmail()"
            >
              @if (clipboard.copied()) {
                <svg
                  class="h-4 w-4 text-[var(--accent)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              } @else {
                <svg
                  class="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                </svg>
              }
            </button>

            <a
              [href]="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium leading-none text-[var(--fg)] hover:border-[var(--border-strong)]"
            >
              LinkedIn ↗
            </a>

            <a
              [href]="profile.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-tactile inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium leading-none text-[var(--fg)] hover:border-[var(--border-strong)]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class HomeComponent {
  protected readonly profile = PROFILE_DATA;
  protected readonly projects = PROJECTS_DATA;
  protected readonly additionalProjects = ADDITIONAL_PROJECTS_DATA;
  protected readonly i18n = inject(LanguageService);
  protected readonly clipboard = inject(ClipboardService);

  constructor() {
    effect(() => {
      this.i18n.setPageTitle(this.i18n.t().seo.homeTitle);
    });
  }

  protected splitRole(role: string): { lead: string; stack: string | null } {
    const idx = role.indexOf(' · ');
    return idx > 0
      ? { lead: role.slice(0, idx), stack: role.slice(idx + 3) }
      : { lead: role, stack: null };
  }

  protected copyEmail(): void {
    void this.clipboard.copy(this.profile.email);
  }
}
