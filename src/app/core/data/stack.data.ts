import { StackGroup } from '../models/portfolio.models';

export const STACK_DATA: readonly StackGroup[] = [
  {
    id: 'backend',
    title: {
      es: 'Backend & Arquitectura',
      en: 'Backend & Architecture',
    },
    items: [
      'Java 21',
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security (JWT)',
      'APIs RESTful / OpenAPI',
      'WebSockets (STOMP)',
      'Microservicios',
      'SOLID & Patrones GoF',
      'Algoritmos',
    ],
  },
  {
    id: 'frontend',
    title: {
      es: 'Frontend Moderno',
      en: 'Modern Frontend',
    },
    items: [
      'Angular (Signals, Standalone, Zoneless)',
      'httpResource & @defer',
      'TypeScript',
      'HTML5 Semántico',
      'CSS3 & Tailwind CSS',
      'JavaScript',
      'Accesibilidad WCAG AA',
    ],
  },
  {
    id: 'data',
    title: {
      es: 'Datos & Sistemas Distribuidos',
      en: 'Data & Distributed Systems',
    },
    items: [
      'PostgreSQL (RLS, Flyway)',
      'MySQL',
      'SQL',
      'Apache Kafka (Outbox)',
      'API Gateway / BFF',
      'Circuit Breaker, Retry & Rate Limit',
    ],
  },
  {
    id: 'devops',
    title: {
      es: 'DevOps, Observabilidad & Calidad',
      en: 'DevOps, Observability & Quality',
    },
    items: [
      'Docker & Distroless',
      'CI/CD (GitHub Actions, Blue-Green, Canary)',
      'Observabilidad (Logs, Métricas, Trazas, Actuator)',
      'JUnit 5, Mockito & Testcontainers',
      'JaCoCo',
      'Vitest & Playwright',
      'Git, GitHub & Postman',
    ],
  },
];
