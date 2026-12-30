export type Language = 'es' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  readonly es: string;
  readonly en: string;
}

export interface ProjectLink {
  readonly label: LocalizedText;
  readonly url: string;
  readonly kind: 'repo' | 'docs' | 'video' | 'demo';
}

export interface ProjectDemoVideo {
  readonly src: string;
  readonly poster: string;
  readonly title: LocalizedText;
  readonly caption: LocalizedText;
}

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: LocalizedText;
  readonly caption: LocalizedText;
}

export interface ProjectCaseStudy {
  readonly slug: string;
  readonly title: LocalizedText;
  readonly badge: LocalizedText;
  readonly period: string;
  readonly coverImage?: string;
  readonly demoVideo?: ProjectDemoVideo;
  readonly gallery?: readonly ProjectScreenshot[];
  readonly summary: LocalizedText;
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly overview: LocalizedText;
  readonly teamRole: LocalizedText;
  readonly leadershipPoints?: readonly LocalizedText[];
  readonly highlights: readonly LocalizedText[];
  readonly architecture: readonly LocalizedText[];
  readonly presentations?: readonly {
    readonly title: LocalizedText;
    readonly url: string;
    readonly channel: string;
  }[];
}

export interface AdditionalProject {
  readonly id: string;
  readonly title: LocalizedText;
  readonly badge: LocalizedText;
  readonly summary: LocalizedText;
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
}

export interface WorkPillar {
  readonly id: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
}

export interface StackGroup {
  readonly id: string;
  readonly title: LocalizedText;
  readonly items: readonly (string | LocalizedText)[];
}

export interface ProfileData {
  readonly name: string;
  readonly monogram: string;
  readonly role: LocalizedText;
  readonly location: LocalizedText;
  readonly availability: LocalizedText;
  readonly heroDescription: LocalizedText;
  readonly about: LocalizedText;
  readonly email: string;
  readonly githubUrl: string;
  readonly githubHandle: string;
  readonly linkedinUrl: string;
  /** Set to localized PDF paths under '/cv/' when resumes are available. */
  readonly cvUrl: LocalizedText | null;
  /** Set to '/assets/photo.webp' once you add your portrait photo. */
  readonly photoUrl: string | null;
  readonly education: {
    readonly degree: LocalizedText;
    readonly institution: string;
    readonly status: LocalizedText;
  };
  readonly languages: readonly {
    readonly name: LocalizedText;
    readonly level: LocalizedText;
  }[];
  readonly workPillars: readonly WorkPillar[];
}
