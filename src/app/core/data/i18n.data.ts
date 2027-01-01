import { Language } from '../models/portfolio.models';

export interface UiDictionary {
  readonly skipToContent: string;
  readonly nav: {
    readonly projects: string;
    readonly workflow: string;
    readonly stack: string;
    readonly about: string;
    readonly contact: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly toggleThemeToLight: string;
    readonly toggleThemeToDark: string;
    readonly switchLanguage: string;
  };
  readonly hero: {
    readonly downloadCv: string;
    readonly photoCaption: string;
  };
  readonly projects: {
    readonly title: string;
    readonly subtitle: string;
    readonly additionalTitle: string;
    readonly additionalSubtitle: string;
    readonly viewCaseStudy: string;
    readonly backToProjects: string;
    readonly sections: {
      readonly overview: string;
      readonly teamRole: string;
      readonly highlights: string;
      readonly architecture: string;
      readonly demoVideo: string;
      readonly gallery: string;
      readonly presentations: string;
      readonly links: string;
    };
    readonly playDemoVideo: string;
    readonly galleryControls: {
      readonly openImage: string;
      readonly closeLightbox: string;
      readonly previousImage: string;
      readonly nextImage: string;
    };
    readonly playPresentation: string;
    readonly watchOnYoutube: string;
  };
  readonly workflow: {
    readonly title: string;
    readonly subtitle: string;
  };
  readonly stack: {
    readonly title: string;
    readonly subtitle: string;
  };
  readonly about: {
    readonly title: string;
    readonly educationTitle: string;
    readonly languagesTitle: string;
  };
  readonly contact: {
    readonly title: string;
    readonly subtitle: string;
    readonly copyEmail: string;
    readonly copied: string;
    readonly sendEmail: string;
  };
  readonly footer: {
    readonly builtWith: string;
    readonly colophonLabel: string;
    readonly authorshipTitle: string;
    readonly authorshipBody: string;
    readonly privacyTitle: string;
    readonly privacyBody: string;
    readonly creditsTitle: string;
    readonly creditsLead: string;
    readonly creditsMusicLabel: string;
    readonly creditsSfx: string;
  };
  readonly notFound: {
    readonly code: string;
    readonly title: string;
    readonly description: string;
    readonly backHome: string;
  };
  readonly seo: {
    readonly homeTitle: string;
    readonly notFoundTitle: string;
  };
}

export const UI_DICTIONARY: Readonly<Record<Language, UiDictionary>> = {
  es: {
    skipToContent: 'Saltar al contenido principal',
    nav: {
      projects: 'Proyectos',
      workflow: 'Cómo trabajo',
      stack: 'Stack',
      about: 'Sobre mí',
      contact: 'Contacto',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      toggleThemeToLight: 'Cambiar a modo claro',
      toggleThemeToDark: 'Cambiar a modo oscuro',
      switchLanguage: 'Cambiar idioma',
    },
    hero: {
      downloadCv: 'Descargar CV',
      photoCaption: 'Espacio reservado para foto de perfil',
    },
    projects: {
      title: 'Proyectos Destacados',
      subtitle: 'Proyectos desarrollados en equipo con código público e historial verificable.',
      additionalTitle: 'Otros proyectos y trayectoria académica',
      additionalSubtitle:
        'Repositorios públicos sanitizados que muestran la evolución de mi formación en la UTN FRC (2024 a 2025).',
      viewCaseStudy: 'Ver caso de estudio',
      backToProjects: 'Volver a proyectos',
      sections: {
        overview: 'Sobre el proyecto',
        teamRole: 'Mi rol en el equipo',
        highlights: 'Funcionalidades principales',
        architecture: 'Arquitectura y calidad',
        demoVideo: 'Video de presentación',
        gallery: 'Vistas del producto',
        presentations: 'Presentaciones oficiales',
        links: 'Repositorios y documentación',
      },
      playDemoVideo: 'Reproducir video de presentación',
      galleryControls: {
        openImage: 'Ampliar captura',
        closeLightbox: 'Cerrar vista ampliada',
        previousImage: 'Captura anterior',
        nextImage: 'Siguiente captura',
      },
      playPresentation: 'Reproducir presentación',
      watchOnYoutube: 'Abrir en YouTube',
    },
    workflow: {
      title: 'Cómo trabajo',
      subtitle: 'Fundamentos de ingeniería, trabajo en equipo y automatización con criterio.',
    },
    stack: {
      title: 'Stack & Habilidades',
      subtitle: 'Tecnologías, prácticas y habilidades aplicadas en proyectos reales y formación universitaria.',
    },
    about: {
      title: 'Sobre mí',
      educationTitle: 'Formación',
      languagesTitle: 'Idiomas',
    },
    contact: {
      title: 'Contacto',
      subtitle: '¿Buscas un desarrollador Full-Stack Java + Angular para sumarse a tu equipo? Escríbeme por correo o conecta en LinkedIn.',
      copyEmail: 'Copiar correo',
      copied: 'Copiado',
      sendEmail: 'Enviar correo',
    },
    footer: {
      builtWith: 'Construido con Angular 22',
      colophonLabel: 'Autoría, privacidad y créditos',
      authorshipTitle: 'Autoría y marcas',
      authorshipBody:
        'AulaQuest, Pokémon TCG, TEG y El Estanciero fueron hechos en equipo en la UTN FRC y pertenecen a todos sus integrantes. Pokémon y sus cartas son propiedad de Nintendo, Creatures Inc. y GAME FREAK inc. Son proyectos académicos sin fines comerciales ni relación con esas empresas.',
      privacyTitle: 'Privacidad y seguridad',
      privacyBody:
        'Esta página es estática, sin formularios, cookies, analítica ni servidor propio. No recopila datos personales y solo guarda idioma y tema en tu navegador (localStorage). Los videos de YouTube usan youtube-nocookie.com y se cargan recién cuando haces clic, bajo una política CSP estricta.',
      creditsTitle: 'Créditos y licencias',
      creditsLead: 'El código del portafolio está bajo licencia MIT.',
      creditsMusicLabel: 'Música del video demo de Pokémon TCG: Sascha Ende,',
      creditsSfx: 'Efectos de sonido: Kenney (CC0).',
    },
    notFound: {
      code: '404',
      title: 'Página no encontrada',
      description: 'La ruta que buscas no existe o fue movida.',
      backHome: 'Volver al inicio',
    },
    seo: {
      homeTitle: 'Luciano Paz - Desarrollador Full-Stack · Java / Spring Boot & Angular',
      notFoundTitle: '404 - Luciano Paz',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      projects: 'Projects',
      workflow: 'How I Work',
      stack: 'Stack',
      about: 'About',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      toggleThemeToLight: 'Switch to light mode',
      toggleThemeToDark: 'Switch to dark mode',
      switchLanguage: 'Switch language',
    },
    hero: {
      downloadCv: 'Download Resume',
      photoCaption: 'Profile photo placeholder',
    },
    projects: {
      title: 'Featured Projects',
      subtitle: 'Team projects with public source code and verifiable commit history.',
      additionalTitle: 'More Projects & Coursework',
      additionalSubtitle:
        'Sanitized public repositories tracing my coursework progression at UTN FRC (2024 to 2025).',
      viewCaseStudy: 'Read case study',
      backToProjects: 'Back to projects',
      sections: {
        overview: 'Project overview',
        teamRole: 'My role in the team',
        highlights: 'Key capabilities',
        architecture: 'Architecture & quality',
        demoVideo: 'Product demo video',
        gallery: 'Product views',
        presentations: 'Official presentations',
        links: 'Repositories & docs',
      },
      playDemoVideo: 'Play product demo video',
      galleryControls: {
        openImage: 'Enlarge screenshot',
        closeLightbox: 'Close lightbox',
        previousImage: 'Previous screenshot',
        nextImage: 'Next screenshot',
      },
      playPresentation: 'Play presentation',
      watchOnYoutube: 'Open on YouTube',
    },
    workflow: {
      title: 'How I Work',
      subtitle: 'Engineering fundamentals, collaborative delivery, and disciplined automation.',
    },
    stack: {
      title: 'Stack & Skills',
      subtitle: 'Technologies, practices, and skills applied across real team projects and university coursework.',
    },
    about: {
      title: 'About',
      educationTitle: 'Education',
      languagesTitle: 'Languages',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Looking for a Full-Stack Java + Angular developer to join your team? Reach out by email or connect on LinkedIn.',
      copyEmail: 'Copy email',
      copied: 'Copied',
      sendEmail: 'Send email',
    },
    footer: {
      builtWith: 'Built with Angular 22',
      colophonLabel: 'Authorship, privacy, and credits',
      authorshipTitle: 'Authorship and trademarks',
      authorshipBody:
        'AulaQuest, Pokémon TCG, TEG, and El Estanciero were built as team projects at UTN FRC and belong to everyone who worked on them. Pokémon and its cards belong to Nintendo, Creatures Inc., and GAME FREAK inc. These are academic projects with no commercial use or affiliation.',
      privacyTitle: 'Privacy and security',
      privacyBody:
        'This site is static, with no forms, cookies, analytics, or backend. It collects no personal data and only stores your language and theme locally in localStorage. YouTube embeds use youtube-nocookie.com and only load when you click play, under a strict CSP.',
      creditsTitle: 'Credits and licenses',
      creditsLead: 'Portfolio source code is under the MIT license.',
      creditsMusicLabel: 'Pokémon TCG demo video music: Sascha Ende,',
      creditsSfx: 'Sound effects: Kenney (CC0).',
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      description: 'The route you are looking for does not exist or has moved.',
      backHome: 'Back to home',
    },
    seo: {
      homeTitle: 'Luciano Paz - Full-Stack Developer · Java / Spring Boot & Angular',
      notFoundTitle: '404 - Luciano Paz',
    },
  },
};
