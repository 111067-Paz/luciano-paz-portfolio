import { ProfileData } from '../models/portfolio.models';

export const PROFILE_DATA: ProfileData = {
  name: 'Luciano Paz',
  monogram: 'LP',
  role: {
    es: 'Desarrollador Full-Stack · Java / Spring Boot & Angular',
    en: 'Full-Stack Developer · Java / Spring Boot & Angular',
  },
  location: {
    es: 'Córdoba Capital, Argentina',
    en: 'Córdoba, Argentina',
  },
  availability: {
    es: 'Disponible para nuevos desafíos',
    en: 'Open to new opportunities',
  },
  heroDescription: {
    es: 'Finalicé el cursado de la Tecnicatura Universitaria en Programación (UTN FRC) y preparo mi tesis. Construyo aplicaciones web y microservicios en Java y Angular, cuidando la arquitectura, la accesibilidad y los detalles que hacen que el software funcione bien en equipo, integrando agentes de IA bajo estándares propios.',
    en: 'Completed all coursework for the University Technician in Programming (UTN FRC) and currently preparing my thesis. I build web applications and microservices in Java and Angular, focusing on architecture, accessibility, and the details that keep software dependable in team environments, integrating AI agents under explicit standards.',
  },
  about: {
    es: 'Finalicé el cursado de la Tecnicatura Universitaria en Programación en la UTN Facultad Regional Córdoba y actualmente me encuentro preparando la tesis para recibirme. Me motiva resolver problemas complejos en equipo, aprender de cada revisión de código y construir software confiable de punta a punta.',
    en: 'I completed all coursework for the University Technician in Programming at UTN Facultad Regional Córdoba and am currently preparing my final thesis. I enjoy solving complex problems in team environments, learning from code reviews, and building dependable end-to-end software.',
  },
  email: 'pazluciano817@gmail.com',
  githubUrl: 'https://github.com/111067-Paz',
  githubHandle: '111067-Paz',
  linkedinUrl: 'https://www.linkedin.com/in/luciano-paz-7b6234249/',
  cvUrl: null,
  photoUrl: null,
  education: {
    degree: {
      es: 'Tecnicatura Universitaria en Programación',
      en: 'University Technician in Programming',
    },
    institution: 'UTN — Facultad Regional Córdoba',
    status: {
      es: 'Cursado finalizado · Tesis en curso',
      en: 'Coursework completed · Thesis in progress',
    },
  },
  languages: [
    {
      name: { es: 'Español', en: 'Spanish' },
      level: { es: 'Nativo', en: 'Native' },
    },
    {
      name: { es: 'Inglés', en: 'English' },
      level: {
        es: 'Técnico básico (lectura de documentación, código y commits)',
        en: 'Basic technical (documentation, code, and commits)',
      },
    },
  ],
  workPillars: [
    {
      id: 'architecture',
      title: {
        es: 'Ingeniería y Arquitectura',
        en: 'Engineering & Architecture',
      },
      description: {
        es: 'Priorizo fundamentos sobre atajos: POO, principios SOLID, Clean Code, Clean Architecture, patrones de diseño (GoF) y arquitecturas distribuidas pensadas para mantenerse en equipo.',
        en: 'Fundamentals over shortcuts: OOP, SOLID principles, Clean Code, Clean Architecture, GoF design patterns, and distributed architectures built to stay maintainable.',
      },
    },
    {
      id: 'ai-workflows',
      title: {
        es: 'Agentes de IA bajo Estándares',
        en: 'Standards-Driven AI Workflows',
      },
      description: {
        es: 'Integro agentes de IA (Antigravity, Claude Code, OpenCode) guiados por reglas, especificaciones y skills propias para automatizar procesos y acelerar entregas, manteniendo siempre la dirección arquitectónica y la validación humana.',
        en: 'I integrate AI agents (Antigravity, Claude Code, OpenCode) guided by explicit rules, specs, and custom skills to automate repetitive workflows while keeping architectural ownership and human verification.',
      },
    },
    {
      id: 'teamwork',
      title: {
        es: 'Trabajo en Equipo y Calidad',
        en: 'Teamwork & Quality',
      },
      description: {
        es: 'Experiencia trabajando bajo metodología Scrum, revisión cruzada de Pull Requests, contratos entre microservicios, pipelines CI/CD y pruebas automatizadas (unitarias, integración y E2E).',
        en: 'Hands-on experience with Scrum, peer Pull Request reviews, cross-service contracts, CI/CD pipelines, and automated testing across unit, integration, and E2E layers.',
      },
    },
  ],
};
