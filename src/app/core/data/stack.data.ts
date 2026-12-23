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
      { es: 'Microservicios', en: 'Microservices' },
      { es: 'SOLID & Patrones GoF', en: 'SOLID & GoF Patterns' },
      { es: 'Algoritmos', en: 'Algorithms' },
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
      { es: 'HTML5 Semántico', en: 'Semantic HTML5' },
      'CSS3 & Tailwind CSS',
      'JavaScript',
      { es: 'Accesibilidad WCAG AA', en: 'WCAG AA Accessibility' },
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
      {
        es: 'Observabilidad (Logs, Métricas, Trazas, Actuator)',
        en: 'Observability (Logs, Metrics, Traces, Actuator)',
      },
      'JUnit 5, Mockito & Testcontainers',
      'JaCoCo',
      'Vitest & Playwright',
      'Git, GitHub & Postman',
    ],
  },
  {
    id: 'ai-workflows',
    title: {
      es: 'IA & Flujos Agénticos',
      en: 'AI & Agentic Workflows',
    },
    items: [
      'Prompt Engineering',
      'Spec-Driven Development (SDD)',
      {
        es: 'Agentes IA (Antigravity, Claude Code, OpenCode)',
        en: 'AI Agents (Antigravity, Claude Code, OpenCode)',
      },
      'AGENTS.md, Rules & Skills',
      'MCP (Model Context Protocol)',
      {
        es: 'Control Humano y Revisión de Código',
        en: 'Human-in-the-Loop & Code Review',
      },
    ],
  },
  {
    id: 'soft-skills',
    title: {
      es: 'Liderazgo, Scrum & Habilidades Blandas',
      en: 'Leadership, Scrum & Soft Skills',
    },
    items: [
      { es: 'Comunicación inter-equipos', en: 'Cross-Team Communication' },
      {
        es: 'Liderazgo técnico y coordinación diaria',
        en: 'Technical Leadership & Daily Coordination',
      },
      {
        es: 'Scrum (Dailies, Sprints, Retrospectivas)',
        en: 'Scrum (Dailies, Sprints, Retrospectives)',
      },
      {
        es: 'Gestión de User Stories y delegación',
        en: 'User Stories & Task Delegation',
      },
      {
        es: 'Revisión de código y feedback constructivo',
        en: 'Code Reviews & Constructive Feedback',
      },
      {
        es: 'Resolución de problemas y trabajo en equipo',
        en: 'Problem Solving & Teamwork',
      },
    ],
  },
];
