import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { PROJECTS_DATA } from '../../core/data/projects.data';
import { STACK_DATA } from '../../core/data/stack.data';
import { ClipboardService } from '../../core/services/clipboard.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-5xl px-4 sm:px-6">
      <!-- HERO -->
      <section class="py-16 sm:py-24" aria-labelledby="hero-heading">
        <div class="grid items-center gap-12 lg:grid-cols-[1fr_240px]">
          <div>
            <p
              class="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]"
            >
              <span
                class="h-2 w-2 rounded-full bg-[var(--accent)]"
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

            <p class="mt-3 text-lg font-medium text-[var(--fg-muted)] sm:text-xl">
              {{ i18n.pick(profile.role) }}
            </p>

            <p class="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)]">
              {{ i18n.pick(profile.heroDescription) }}
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              @if (profile.cvUrl) {
                <a
                  [href]="profile.cvUrl"
                  download
                  class="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
                >
                  {{ i18n.t().hero.downloadCv }}
                </a>
              }

              <a
                [href]="profile.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>

              <a
                [href]="profile.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-tactile inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>

              <a
                [href]="'mailto:' + profile.email"
                class="btn-tactile inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                Email
              </a>
            </div>
          </div>

          <!-- Portrait frame (monogram LP until photo is added) -->
          <div class="hidden justify-self-end lg:block">
            @if (profile.photoUrl) {
              <img
                [src]="profile.photoUrl"
                [alt]="profile.name"
                width="240"
                height="240"
                class="h-60 w-60 rounded-2xl border border-[var(--border)] object-cover"
              />
            } @else {
              <div
                class="flex h-56 w-56 flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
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
              class="card-interactive flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div>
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

              <div
                class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4"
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
            <article class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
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

      <!-- TECH STACK -->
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
            <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 class="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg)]">
                {{ i18n.pick(group.title) }}
              </h3>
              <ul class="mt-4 flex flex-wrap gap-2">
                @for (item of group.items; track item) {
                  <li
                    class="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--fg-muted)]"
                  >
                    {{ item }}
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </section>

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
            <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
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

            <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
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
        <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 id="contact-heading" class="text-2xl font-semibold tracking-tight text-[var(--fg)]">
            {{ i18n.t().contact.title }}
          </h2>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            {{ i18n.t().contact.subtitle }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a
              [href]="'mailto:' + profile.email"
              class="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
            >
              {{ profile.email }}
            </a>

            <button
              type="button"
              class="btn-tactile inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--border-strong)]"
              (click)="copyEmail()"
            >
              @if (clipboard.copied()) {
                <span class="text-[var(--accent)]">{{ i18n.t().contact.copied }} ✓</span>
              } @else {
                <span>{{ i18n.t().contact.copyEmail }}</span>
              }
            </button>

            <a
              [href]="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-tactile inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--border-strong)]"
            >
              LinkedIn ↗
            </a>

            <a
              [href]="profile.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-tactile inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--border-strong)]"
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
  protected readonly stackGroups = STACK_DATA;
  protected readonly i18n = inject(LanguageService);
  protected readonly clipboard = inject(ClipboardService);

  constructor() {
    effect(() => {
      this.i18n.setPageTitle(this.i18n.t().seo.homeTitle);
    });
  }

  protected copyEmail(): void {
    void this.clipboard.copy(this.profile.email);
  }
}
