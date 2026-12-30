import { AdditionalProject, ProjectCaseStudy } from '../models/portfolio.models';

export const PROJECTS_DATA: readonly ProjectCaseStudy[] = [
  {
    slug: 'aulaquest-backoffice',
    title: {
      es: 'AulaQuest: Plataforma Educativa Gamificada',
      en: 'AulaQuest: Gamified Learning Platform',
    },
    badge: {
      es: 'UTN FRC · 13 Equipos · ~100 Estudiantes',
      en: 'UTN FRC · 13 Teams · ~100 Students',
    },
    period: '2026',
    coverImage: '/aulaquest-portada.webp',
    summary: {
      es: 'Plataforma educativa gamificada y multiorganizacional pensada para combatir la deserción, centralizar la gestión docente y dar visibilidad al uso de IA en clase. En el equipo de Backoffice (9 integrantes) me desempeñé como Desarrollador Full-Stack, Scrum Master y Líder Técnico: coordinación diaria del equipo, armado de User Stories y tareas, comunicación constante con el Product Owner y los demás microservicios al ser un servicio consumidor transversal de toda la plataforma, control QA y desarrollo end-to-end.',
      en: 'Gamified, multi-organization learning platform built to cut student dropout and unify faculty tools while making classroom AI usage visible. On the 9-person Backoffice team, I worked as Full-Stack Developer, Scrum Master, and Technical Lead: coordinating daily work, authoring User Stories and tasks, staying aligned with the Product Owner and sibling teams as a cross-cutting consumer of the platform\'s microservices, running QA reviews, and building features end to end.',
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
      es: 'Dentro del equipo de Backoffice (9 personas), asumí el rol de Desarrollador Full-Stack (Java 21 / Spring Boot 4 + Angular 22), Scrum Master y Líder Técnico (esquema asignado a 1 o 2 referentes por equipo para coordinar entregas con el Product Owner y los demás microservicios). Estuve a cargo de liderar y organizar el trabajo del día a día del equipo, combinarlo con el desarrollo end-to-end de módulos críticos, acordar contratos entre servicios, asegurar la calidad de las entregas y mantener levantado el microservicio en local con Docker.',
      en: 'Within the 9-person Backoffice team, I served as Full-Stack Developer (Java 21 / Spring Boot 4 + Angular 22), Scrum Master, and Technical Lead (a role assigned to 1 to 2 leads per team to coordinate delivery with the Product Owner and sibling microservices). I led and coordinated the team\'s day-to-day work alongside end-to-end development of core modules, cross-service contract alignment, quality assurance, and local Docker deployment of the microservice.',
    },
    leadershipPoints: [
      {
        es: 'Liderazgo diario, Scrum Master y planificación: conducción y coordinación del trabajo del día a día del equipo de 9 personas, facilitación de dailies diarias, sprints de 2 semanas y retrospectivas de cierre; armado del plan de trabajo, redacción de User Stories y tareas técnicas, delegación según prioridades y comunicación directa con el Product Owner.',
        en: 'Day-to-day leadership, Scrum Master & planning: led and coordinated daily execution for the 9-person team, facilitating daily stand-ups, 2-week sprints, and end-of-sprint retrospectives; structured the work plan, authored User Stories and technical tasks, delegated by priority, and aligned directly with the Product Owner.',
      },
      {
        es: 'Comunicación inter-equipos y contratos entre microservicios: al ser Backoffice un microservicio consumidor transversal de los demás servicios de la plataforma (reportes, auditoría, alertas y catálogo de parámetros), la coordinación constante con el resto de los equipos fue clave. Actué como punto de contacto técnico con Usuarios/Gateway, Cursos, Desafíos, Motor LLM, Banco, Roadmap y Notificaciones para alinear dependencias, anticipar cambios y diseñar/firmar contratos HTTP y eventos Kafka (estandarización snake_case, catálogo dinámico de parámetros y fachada M2M sobre el servicio LLM).',
        en: 'Cross-team communication & microservice contracts: because Backoffice acts as a cross-cutting consumer of the platform\'s sibling microservices (reporting, auditing, risk alerts, and parameter catalog), continuous alignment across teams was essential. I served as technical liaison with Users/Gateway, Courses, Challenges, LLM Engine, Bank, Roadmap, and Notifications to manage dependencies, anticipate breaking changes, and design/sign off HTTP and Kafka event contracts (snake_case standardization, dynamic parameter catalog, and M2M facade over the LLM service).',
      },
      {
        es: 'Control de calidad, QA y auditoría: principal revisor de Pull Requests del equipo (backend y frontend), control de entregables y gates automáticos (Checkstyle, PMD y JaCoCo ≥ 90 %) y conducción de una auditoría funcional en 5 fases que resolvió defectos críticos en multi-tenancy, RLS, SQL y Kafka.',
        en: 'Quality control, QA & auditing: primary Pull Request reviewer across backend and frontend, enforcing automated quality gates (Checkstyle, PMD, and JaCoCo ≥ 90%) and leading a 5-phase functional audit that resolved critical defects in multi-tenancy, RLS, SQL, and Kafka.',
      },
      {
        es: 'Versionado, redeploy local con Docker y documentación técnica: preparación, estabilización y publicación de versiones del microservicio (v2.0.0 a v3.2.0), mantenimiento y redeploy del servicio levantado en local desde Docker Compose integrado al entorno compartido vía VPN (Tailscale), y documentación de arquitectura y contratos.',
        en: 'Versioning, local Docker redeploys & documentation: prepared, stabilized, and published microservice releases (v2.0.0 through v3.2.0), operated and redeployed the locally hosted service via Docker Compose connected to the shared platform over VPN (Tailscale), and maintained architecture and contract documentation.',
      },
    ],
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
        es: 'Pruebas automatizadas con JUnit 5, Mockito, Testcontainers, WireMock y JaCoCo (≥ 90 %), más empaquetado con Docker.',
        en: 'Automated testing with JUnit 5, Mockito, Testcontainers, WireMock, and JaCoCo (≥ 90%), packaged with Docker.',
      },
    ],
    presentations: [
      {
        title: {
          es: 'Presentación oficial de AulaQuest - Parte 1',
          en: 'AulaQuest Official Presentation - Part 1',
        },
        url: 'https://youtu.be/gnN83pAGz1g',
        channel: 'TUP-FRC-UTN',
      },
      {
        title: {
          es: 'Presentación oficial de AulaQuest - Parte 2',
          en: 'AulaQuest Official Presentation - Part 2',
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
    coverImage: '/pokemon-tcg-portada.webp',
    demoVideo: {
      src: '/videos/pokemon-tcg-demo.mp4',
      poster: '/videos/pokemon-tcg-demo.jpg',
      title: {
        es: 'Recorrido de Pokémon TCG Fullstack',
        en: 'Pokémon TCG Fullstack Walkthrough',
      },
      caption: {
        es: 'Presentación narrada con capturas reales: Pokédex XY1, Deck Builder, multijugador WebSockets STOMP y motor de batalla con registro inmutable.',
        en: 'Narrated walkthrough using real screens: XY1 Pokédex, Deck Builder, STOMP WebSocket multiplayer, and battle engine with immutable match logs.',
      },
    },
    gallery: [
      {
        src: '/gallery/pokemon-tcg/battle-arena-logs.webp',
        alt: {
          es: 'Arena de batalla de Pokémon TCG con panel de Match Logs en tiempo real',
          en: 'Pokémon TCG Battle Arena with real-time Match Logs panel',
        },
        caption: {
          es: 'Arena de batalla con fases de turno (DRAW, MAIN, ATTACK, BETWEEN) y registro inmutable de eventos en vivo.',
          en: 'Battle Arena showing turn phases (DRAW, MAIN, ATTACK, BETWEEN) and the live immutable match event log.',
        },
      },
      {
        src: '/gallery/pokemon-tcg/multiplayer-sync.webp',
        alt: {
          es: 'Dos clientes sincronizados en una misma partida multijugador de Pokémon TCG',
          en: 'Two browser clients synchronized in the same Pokémon TCG multiplayer match',
        },
        caption: {
          es: 'Sincronización multijugador en tiempo real por WebSockets STOMP respetando la información oculta de cada jugador (RNF-05).',
          en: 'Real-time multiplayer sync over STOMP WebSockets enforcing per-player hidden information boundaries (RNF-05).',
        },
      },
      {
        src: '/gallery/pokemon-tcg/live-chat.webp',
        alt: {
          es: 'Chat en vivo integrado dentro de la partida entre ambos jugadores',
          en: 'In-match live chat running between both players',
        },
        caption: {
          es: 'Chat en partida sincronizado sobre el canal de juego mientras avanzan las acciones y cambios de turno.',
          en: 'In-match chat synced over the game channel alongside live turn transitions and card actions.',
        },
      },
      {
        src: '/gallery/pokemon-tcg/pokedex-catalog.webp',
        alt: {
          es: 'Catálogo interactivo de la Pokédex con 146 cartas del set XY1 y filtros',
          en: 'Interactive Pokédex catalog displaying 146 XY1 set cards with filters',
        },
        caption: {
          es: 'Pokédex interactiva con 146 cartas del set XY1 y filtros combinables desde caché local en PostgreSQL.',
          en: 'Interactive Pokédex featuring 146 XY1 cards and composable filters served from the local PostgreSQL cache.',
        },
      },
      {
        src: '/gallery/pokemon-tcg/deck-builder.webp',
        alt: {
          es: 'Vista de Decks para administrar mazos de 60 cartas con validación oficial',
          en: 'Decks view for managing 60-card decks with official rule validation',
        },
        caption: {
          es: 'Administrador de mazos de 60 cartas con validación oficial de reglas antes de entrar a partida.',
          en: '60-card Deck Builder with official ruleset validation enforced before entering a match.',
        },
      },
      {
        src: '/gallery/pokemon-tcg/online-lobby.webp',
        alt: {
          es: 'Lobby online con creación de salas, partidas activas y reconexión',
          en: 'Online lobby with room creation, active matches, and reconnection controls',
        },
        caption: {
          es: 'Lobby en línea con salas disponibles, partidas activas y reconexión directa al estado persistido.',
          en: 'Online lobby with open rooms, active matches, and one-click reconnection to persisted game state.',
        },
      },
    ],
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
      'JUnit 5 / JaCoCo',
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
        es: 'Gates automáticos de cobertura JaCoCo (≥ 80 % global, ≥ 90 % en motor/reglas) y suite de pruebas automatizadas sobre el backend y frontend.',
        en: 'Automated JaCoCo coverage gates (≥ 80% global, ≥ 90% core rule engine) and automated test suite across backend and frontend.',
      },
    ],
  },
];

export const ADDITIONAL_PROJECTS_DATA: readonly AdditionalProject[] = [
  {
    id: 'teg-strategy',
    badge: {
      es: '2025 · UTN FRC · Equipo de 6',
      en: '2025 · UTN FRC · 6-Person Team',
    },
    title: {
      es: 'TEG: Táctica y Estrategia de la Guerra',
      en: 'TEG: Strategy Board Game',
    },
    summary: {
      es: 'Versión web del clásico juego de estrategia sobre un mapa de 50 países: turnos, combates, reagrupamiento de ejércitos, objetivos secretos y bots. Fui el principal contribuidor tanto en la API REST en Spring Boot como en el cliente en Angular.',
      en: 'Web adaptation of the classic 50-country strategy board game with turns, combat, troop regrouping, secret objectives, and AI bots. Top contributor across both the Spring Boot REST API and the Angular client.',
    },
    stack: ['Java 17', 'Spring Boot 3', 'Angular 19', 'Tailwind CSS', 'SQL Server', 'JUnit 5'],
    links: [
      {
        label: { es: 'Backend', en: 'Backend' },
        url: 'https://github.com/111067-Paz/teg-strategy-backend',
        kind: 'repo',
      },
      {
        label: { es: 'Frontend', en: 'Frontend' },
        url: 'https://github.com/111067-Paz/teg-strategy-frontend',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'estanciero-java',
    badge: {
      es: '2024 · UTN FRC · Java & Hibernate',
      en: '2024 · UTN FRC · Java & Hibernate',
    },
    title: {
      es: 'El Estanciero (Motor en Java)',
      en: 'El Estanciero (Java Game Engine)',
    },
    summary: {
      es: 'Adaptación en Java 17 del clásico juego argentino de propiedades y finanzas: tablero, compras, mejoras, banco, cartas de eventos, persistencia con Hibernate/PostgreSQL y 43 archivos de pruebas unitarias. Principal contribuidor del equipo.',
      en: 'Java 17 adaptation of the classic Argentine property and finance board game: board mechanics, property upgrades, banking, event cards, Hibernate/PostgreSQL persistence, and 43 unit test files. Top team contributor.',
    },
    stack: ['Java 17', 'Maven', 'Hibernate', 'PostgreSQL', 'JUnit 5'],
    links: [
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/111067-Paz/estanciero-java-game',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'utn-prog3-practice',
    badge: {
      es: '2025 · UTN FRC · 5 Ejercicios Curados',
      en: '2025 · UTN FRC · 5 Curated Exercises',
    },
    title: {
      es: 'Colección de Prácticas (Prog. III)',
      en: 'Programming III Practice Collection',
    },
    summary: {
      es: 'Monorepo con 5 ejercicios completos de Programación III: motor de Póker en Java con pruebas automatizadas, API REST + cliente Angular de verdulería, gestor full-stack de turnos médicos y Batalla Naval en JavaScript.',
      en: 'Curated monorepo with 5 completed Programming III exercises: Java Poker engine with automated tests, Spring Boot + Angular produce store pair, full-stack clinic appointment manager, and JavaScript Naval Battle.',
    },
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'JavaScript', 'JUnit 5'],
    links: [
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/111067-Paz/utn-prog3-practice',
        kind: 'repo',
      },
    ],
  },
];
