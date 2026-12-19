/**
 * Portfolio content: experience, projects and skills.
 * Edit this file to change what the page shows.
 */

const EXPERIENCE = [
  {
    title: "Software Engineer",
    company: "Wuzzals",
    period: "February 2026 - August 2026",
    description: "Built backend services and learner analytics for a literacy platform.",
    responsibilities: [
      "Built FastAPI and PostgreSQL services for writing and sentence activities with result tracking, plus a React analytics dashboard for learner progress.",
      "Built a word-knowledge scoring engine that rates each word across six dimensions, exposed through per-word APIs with configurable score ranges and student dashboards.",
      "Designed an append-only data model for word exposures, with transactional event capture, historical backfills, and per-student analytics.",
      "Hardened security and delivery: JWT cookie auth, CSRF protection, rate limiting, database migrations, automated tests, and a staging CI/CD.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "JWT", "Pytest", "CI/CD"],
  },
  {
    title: "Full-Stack Developer Intern",
    company: "AI Financial Company",
    period: "September 2025 - January 2026",
    description: "Developed full-stack features for Azure-hosted financial services.",
    responsibilities: [
      "Developed full-stack features using Node.js, Express, JavaScript, and Docker.",
      "Built containerized CI/CD pipelines and Jest/Supertest test suites, improving release consistency.",
    ],
    technologies: ["Node.js", "Express", "JavaScript", "Docker", "Azure", "Jest", "Supertest"],
  },
];

const PROJECTS = [
  {
    title: "Daemon Harness",
    description:
      "A multi-agent AI research and coding harness. A long-lived TypeScript daemon runs a lead agent and workers on boards and isolated Git worktrees, controlled by a CLI over JSON-RPC and streamed to clients over WebSockets. Every fact lives in an event-sourced SQLite log, so runs survive a crash. In my research runs it cut wrong answers by 30% against a standard LLM session, with no fabricated citations.",
    image: "assets/daemon-harness.jpg",
    category: "backend",
    technologies: [
      "TypeScript", "Node.js", "SQLite (WAL)", "JSON-RPC", "WebSockets", "Zod",
      "QuickJS (WebAssembly)", "Tauri", "Rust", "Vitest",
    ],
    liveLink: "",
    sourceLink: "https://github.com/Chzhqv/daemon-harness",
  },
  {
    title: "PipeLens",
    description:
      "A local web app that shows how a codebase is built and lets you watch a call travel through it. Point it at a Python, TypeScript, JavaScript or Rust project and see its parts, files and functions, and who calls whom: as a 3D map, a diagram and a table. Trace a call by reading the code, or record a real run and replay it on the map.",
    image: "assets/pipelens.jpg",
    category: "web",
    technologies: [
      "Python", "FastAPI", "Tree-sitter", "React", "TypeScript", "Three.js",
      "React Flow", "Zustand", "Vite",
    ],
    liveLink: "",
    sourceLink: "https://github.com/Chzhqv/pipelens",
  },
  {
    title: "Landfield",
    description:
      "A language-learning platform connecting tutor scheduling, live lessons, learning tasks, and homework. Developed tutor-reviewed AI lesson summaries and task workflows, with evidence-based progress, privacy controls, and localization across 43 languages.",
    image: "assets/landfield.jpg",
    category: "web",
    technologies: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "AI"],
    liveLink: "https://landfield.eu/",
    sourceLink: "",
  },
];

const SKILLS = [
  { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { name: "Frameworks", items: ["FastAPI", "React", "Next.js", "Express"] },
  { name: "Data & AI", items: ["PostgreSQL", "Prisma", "SQLAlchemy", "MongoDB", "OpenAI APIs", "Embeddings", "Vector Search"] },
  { name: "Testing & Cloud", items: ["Pytest", "Vitest", "Docker", "AWS", "Azure", "Vercel", "GitHub Actions"] },
];
