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
