import { ProjectCaseStudy } from '../models/portfolio.models';

export const PROJECTS_DATA: readonly ProjectCaseStudy[] = [
  {
    slug: 'aulaquest-backoffice',
    title: {
      es: 'AulaQuest — Plataforma Educativa Gamificada',
      en: 'AulaQuest — Gamified Learning Platform',
    },
    badge: {
      es: 'UTN FRC · 13 Equipos · ~100 Estudiantes',
      en: 'UTN FRC · 13 Teams · ~100 Students',
    },
    period: '2026',
    summary: {
      es: 'Plataforma educativa gamificada y multiorganizacional pensada para combatir la deserción, centralizar la gestión docente y dar visibilidad al uso de IA en clase. Dentro de este ecosistema de 13 equipos coordinados, formé parte del equipo de Backoffice: administración multiorganización, alertas de riesgo académico, auditoría unificada y tableros conectados por eventos.',
      en: 'Gamified, multi-organization learning platform built to address student dropout, unify faculty tools, and bring visibility to AI usage in class. Within this 13-team ecosystem, I was part of the Backoffice team: tenant-isolated administration, academic risk alerts, unified auditing, and event-driven monitoring dashboards.',
    },
    stack: [
      'Java 21',
      'Spring Boot 4',
      'Angular 22',
      'PostgreSQL RLS',
      'Apache Kafka',
      'Docker',
    ],
    links: [
      {
        label: { es: 'Backend', en: 'Backend' },
        url: 'https://github.com/111067-Paz/gamified-learning-backoffice',
        kind: 'repo',
      },
      {
        label: { es: 'Frontend', en: 'Frontend' },
        url: 'https://github.com/111067-Paz/gamified-learning-backoffice-fe',
        kind: 'repo',
      },
      {
        label: { es: 'Contribuciones', en: 'Contributions' },
        url: 'https://github.com/111067-Paz/gamified-learning-backoffice/blob/main/MY_CONTRIBUTIONS.md',
        kind: 'docs',
      },
    ],
    overview: {
      es: 'AulaQuest nació como proyecto integrador de Programación IV en la UTN FRC, desarrollado entre cerca de 100 estudiantes organizados en 13 equipos coordinados (12 equipos de microservicios y 1 equipo de UI/UX). La plataforma aborda tres problemas cotidianos en la educación: la deserción durante el cuatrimestre, la dispersión de herramientas docentes y el uso invisible de la IA por parte de los alumnos. Convierte cada materia en un mapa de islas con desafíos en modo clásico y arcade, asistencia por QR, cuaderno y editor asistido por IA con telemetría, y un panel institucional centralizado.',
      en: 'AulaQuest was built as the Programación IV capstone project at UTN FRC by roughly 100 students organized into 13 coordinated teams (12 microservice teams and 1 UI/UX team). The platform tackles three everyday challenges in education: student dropout across the term, fragmented teaching tools, and invisible AI usage. It turns each course into an island map with classic and arcade challenges, QR attendance, AI-assisted study notebooks and editors with telemetry, and a unified institutional dashboard.',
    },
    teamRole: {
      es: 'Dentro del ecosistema, integré el equipo de Backoffice trabajando tanto en backend (Java 21 y Spring Boot 4) como en frontend (Angular 22). Nos enfocamos en darle soporte a cada institución y a los docentes, coordinando contratos de eventos y aislamiento por organización con el resto de los microservicios.',
      en: 'Within the ecosystem, I joined the Backoffice team working across both backend (Java 21 and Spring Boot 4) and frontend (Angular 22). Our team focused on supporting each institution and its faculty while coordinating event contracts and tenant isolation with the rest of the microservices.',
    },
    highlights: [
      {
        es: 'Panel docente con alertas y seguimiento de riesgo académico para detectar a tiempo a estudiantes que necesitan acompañamiento.',
        en: 'Faculty dashboard with academic risk alerts and monitoring to identify students who need early support.',
      },
      {
        es: 'Configuración dinámica de parámetros y personalización por institución, garantizando el aislamiento de datos entre organizaciones.',
        en: 'Dynamic parameter configuration and per-institution customization ensuring strict tenant data isolation.',
      },
      {
        es: 'Auditoría unificada inmutable (append-only), reportes exportables y tableros de KPIs y consumo de IA conectados al resto de los servicios.',
        en: 'Unified append-only audit trail, exportable reports, and KPI / AI-usage dashboards connected to sibling microservices.',
      },
      {
        es: 'Interfaz en Angular 22 (Standalone, Signals, Vertical Slices) diseñada bajo criterios de accesibilidad WCAG AA.',
        en: 'Angular 22 interface (Standalone, Signals, Vertical Slices) crafted with WCAG AA accessibility standards.',
      },
    ],
    architecture: [
      {
        es: 'Multi-tenancy a nivel de base de datos con PostgreSQL Multi-Schema y Row-Level Security (RLS) + migraciones versionadas con Flyway.',
        en: 'Database-level multi-tenancy using PostgreSQL Multi-Schema and Row-Level Security (RLS) with versioned Flyway migrations.',
      },
      {
        es: 'Integración asíncrona con Apache Kafka aplicando Transactional Outbox Pattern para garantizar consistencia entre base de datos y eventos.',
        en: 'Asynchronous integration over Apache Kafka using the Transactional Outbox Pattern to ensure consistency between DB writes and published events.',
      },
      {
        es: 'Pruebas automatizadas con JUnit 5, Mockito, Testcontainers, WireMock, JaCoCo (≥ 90 %), Vitest y Playwright, más empaquetado con Docker Distroless.',
        en: 'Automated testing with JUnit 5, Mockito, Testcontainers, WireMock, JaCoCo (≥ 90%), Vitest, and Playwright, packaged with Docker Distroless.',
      },
    ],
    presentations: [
      {
        title: {
          es: 'Presentación oficial de AulaQuest — Parte 1',
          en: 'AulaQuest Official Presentation — Part 1',
        },
        url: 'https://youtu.be/gnN83pAGz1g',
        channel: 'TUP-FRC-UTN',
      },
      {
        title: {
          es: 'Presentación oficial de AulaQuest — Parte 2',
          en: 'AulaQuest Official Presentation — Part 2',
        },
        url: 'https://youtu.be/KdUW7zKKMUc',
        channel: 'TUP-FRC-UTN',
      },
    ],
  },
  {
    slug: 'pokemon-tcg',
    title: {
      es: 'Pokémon TCG Fullstack',
      en: 'Pokémon TCG Fullstack',
    },
    badge: {
      es: 'UTN FRC · Equipo de 6 · Tiempo Real',
      en: 'UTN FRC · 6-Person Team · Real-Time',
    },
    period: '2026',
    summary: {
      es: 'Versión web multijugador en tiempo real del Pokémon Trading Card Game (set XY1) desarrollada en equipo bajo Scrum. Motor de reglas autoritativo en backend aislado con patrones GoF, sincronización por WebSockets (STOMP), Deck Builder con validación oficial, ranking e historial de partidas.',
      en: 'Real-time multiplayer web edition of the Pokémon Trading Card Game (XY1 set) built by a 6-person Scrum team. Backend-authoritative rule engine isolated with GoF patterns, WebSocket (STOMP) sync, official Deck Builder validation, global rankings, and match history.',
    },
    stack: [
      'Java 21',
      'Spring Boot 4',
      'WebSockets STOMP',
      'Angular 20',
      'PostgreSQL',
      'Playwright',
    ],
    links: [
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/111067-Paz/pokemon-tcg-fullstack',
        kind: 'repo',
      },
    ],
    overview: {
      es: 'Trabajo Práctico Integrador de Programación III en la UTN FRC desarrollado por un equipo de 6 integrantes bajo metodología Scrum. El objetivo fue llevar el reglamento completo del set XY1 de Pokémon TCG a una plataforma web multijugador donde el servidor es la única fuente de verdad.',
      en: 'Programación III capstone project at UTN FRC built by a 6-member Scrum team. The goal was to bring the full XY1 Pokémon TCG ruleset to a real-time multiplayer web platform where the server acts as the single source of truth.',
    },
    teamRole: {
      es: 'Participé en la integración técnica del equipo, el modelado del catálogo y migraciones en PostgreSQL/Flyway, la evolución del motor de reglas en tiempo real, módulos de interfaz en Angular (Pokédex accesible, dashboard, ranking e historial) y el endurecimiento de seguridad, concurrencia y testing.',
      en: 'I contributed to technical integration across the team, catalog data modeling and PostgreSQL/Flyway migrations, real-time rule engine evolution, Angular UI modules (accessible Pokédex, dashboard, rankings, and match history), and security, concurrency, and testing hardening.',
    },
    highlights: [
      {
        es: 'Partidas multijugador en tiempo real sobre WebSockets (STOMP / SockJS) con reconexión basada en snapshots JSON y logs inmutables.',
        en: 'Real-time multiplayer matches over WebSockets (STOMP / SockJS) with reconnection backed by JSON snapshots and immutable event logs.',
      },
      {
        es: 'Pokédex interactiva accesible (WCAG AA) con búsqueda combinable mediante Spring Data JPA Specifications y caché local del catálogo.',
        en: 'Accessible interactive Pokédex (WCAG AA) with composable search via Spring Data JPA Specifications and local catalog caching.',
      },
      {
        es: 'Deck Builder con validación oficial de reglas (60 cartas, límites de copias, energía básica, Ace Spec y Pokémon básico obligatorio).',
        en: 'Deck Builder with official ruleset validation (60 cards, copy limits, basic energy rules, Ace Spec cap, and required Basic Pokémon).',
      },
      {
        es: 'Vistas seguras por jugador (PlayerViewDTO / OpponentViewDTO) para evitar fuga de información oculta (mano, mazo y premios).',
        en: 'Player-scoped state projections (PlayerViewDTO / OpponentViewDTO) preventing hidden-information leaks (hand, deck order, and prize cards).',
      },
    ],
    architecture: [
      {
        es: 'Motor de juego aislado de controllers, JPA y WebSockets, modelado con patrones GoF: Facade (GameEngine), State (fases de turno), Chain of Responsibility (resolución de ataque en 10 pasos) y Strategy (efectos y habilidades).',
        en: 'Game engine isolated from controllers, JPA, and WebSockets, built with GoF patterns: Facade (GameEngine), State (turn phases), Chain of Responsibility (10-step attack resolution), and Strategy (card effects and abilities).',
      },
      {
        es: 'Control de concurrencia con Optimistic Locking (@Version) en Match y GameSnapshot para prevenir condiciones de carrera en acciones simultáneas.',
        en: 'Concurrency protection via JPA Optimistic Locking (@Version) on Match and GameSnapshot to prevent race conditions on simultaneous actions.',
      },
      {
        es: 'Gates automáticos de cobertura JaCoCo (≥ 80 % global, ≥ 90 % en motor/reglas) y suite E2E con Playwright ejecutada contra backend y frontend reales.',
        en: 'Automated JaCoCo coverage gates (≥ 80% global, ≥ 90% core rule engine) and end-to-end Playwright suite running against live backend and frontend servers.',
      },
    ],
  },
];
