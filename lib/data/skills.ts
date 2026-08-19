export interface TechItem {
  name: string;
  category: "languages" | "frontend" | "backend" | "databases" | "ai_ml" | "devops";
  categoryLabel: string;
  role: string;
  tier: "Core" | "Advanced" | "Production";
  highlight?: boolean;
}

export interface DomainOfInterest {
  title: string;
  description: string;
  iconName: string;
  focusAreas: string[];
}

export const techStack: TechItem[] = [
  // 1. Programming Languages
  {
    name: "TypeScript",
    category: "languages",
    categoryLabel: "Programming Languages",
    role: "Type-safe interfaces, full-stack application logic, strict schema validation",
    tier: "Core",
    highlight: true,
  },
  {
    name: "JavaScript (ESNext)",
    category: "languages",
    categoryLabel: "Programming Languages",
    role: "Modern asynchronous workflows, DOM orchestration, reactive event handling",
    tier: "Core",
    highlight: true,
  },
  {
    name: "Python",
    category: "languages",
    categoryLabel: "Programming Languages",
    role: "FastAPI backends, asynchronous data processing, multi-model AI orchestration",
    tier: "Core",
    highlight: true,
  },
  {
    name: "SQL",
    category: "languages",
    categoryLabel: "Programming Languages",
    role: "Complex relational queries, indexing, joins, and schema normalization",
    tier: "Advanced",
    highlight: true,
  },
  {
    name: "C / C++",
    category: "languages",
    categoryLabel: "Programming Languages",
    role: "Fundamental data structures, memory management, and algorithmic problem solving",
    tier: "Advanced",
  },
  {
    name: "HTML5 & CSS3",
    category: "languages",
    categoryLabel: "Programming Languages",
    role: "Semantic layouts, responsive flex/grid architectures, and modern web standards",
    tier: "Core",
  },

  // 2. Frontend Frameworks & UI
  {
    name: "Next.js 15",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    role: "App Router, Server Components (RSC), dynamic routing, and edge optimization",
    tier: "Core",
    highlight: true,
  },
  {
    name: "React 19",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    role: "Component composition, custom hooks, concurrent transitions, and state architecture",
    tier: "Core",
    highlight: true,
  },
  {
    name: "Tailwind CSS v4",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    role: "Design token systems, fluid typography, dark modes, and micro-layouts",
    tier: "Core",
    highlight: true,
  },
  {
    name: "Framer Motion & GSAP",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    role: "Scroll-triggered timelines, physics-based springs, and layout animations",
    tier: "Advanced",
  },
  {
    name: "React Three Fiber / Three.js",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    role: "Interactive 3D geometry rendering, WebGL lighting, and interactive canvas",
    tier: "Advanced",
  },

  // 3. Backend & Architecture
  {
    name: "FastAPI",
    category: "backend",
    categoryLabel: "Backend & Systems",
    role: "Asynchronous Python web services, Pydantic validation, and OpenAPI documentation",
    tier: "Core",
    highlight: true,
  },
  {
    name: "Node.js & Express",
    category: "backend",
    categoryLabel: "Backend & Systems",
    role: "Event-driven REST APIs, middleware routing, and microservice backends",
    tier: "Core",
    highlight: true,
  },
  {
    name: "REST & WebSockets",
    category: "backend",
    categoryLabel: "Backend & Systems",
    role: "Contract-driven REST endpoints, bidirectional streaming, and live state sync",
    tier: "Advanced",
  },
  {
    name: "Redis Caching",
    category: "backend",
    categoryLabel: "Backend & Systems",
    role: "In-memory state, rate-limiting, session tokens, and pub/sub message brokering",
    tier: "Advanced",
  },

  // 4. Databases & Storage
  {
    name: "PostgreSQL",
    category: "databases",
    categoryLabel: "Databases & Storage",
    role: "Relational persistence, ACID compliance, constraints, and query optimization",
    tier: "Core",
    highlight: true,
  },
  {
    name: "MongoDB",
    category: "databases",
    categoryLabel: "Databases & Storage",
    role: "Document datastores, Mongoose aggregation pipelines, and flexible indexing",
    tier: "Core",
    highlight: true,
  },
  {
    name: "SQLite",
    category: "databases",
    categoryLabel: "Databases & Storage",
    role: "Embedded zero-config database engines, local persistence, and testing stores",
    tier: "Production",
  },

  // 5. Applied AI & Vision
  {
    name: "LLM Pipeline Integration",
    category: "ai_ml",
    categoryLabel: "Applied AI & Vision",
    role: "Multi-model arbitration (Gemini + Grok), prompt engineering, and structured output",
    tier: "Core",
    highlight: true,
  },
  {
    name: "OCR & Document Parsing",
    category: "ai_ml",
    categoryLabel: "Applied AI & Vision",
    role: "PyMuPDF text/coordinate extraction, bounding-box grounding, and question matching",
    tier: "Production",
    highlight: true,
  },
  {
    name: "YOLO11 & Computer Vision",
    category: "ai_ml",
    categoryLabel: "Applied AI & Vision",
    role: "YOLO11s object detection, drone telemetry feeds, and OpenCV preprocessing",
    tier: "Advanced",
  },

  // 6. DevOps & Tooling
  {
    name: "Git & GitHub CI/CD",
    category: "devops",
    categoryLabel: "DevOps & Tooling",
    role: "Branch protection, automated deployment workflows, and semantic versioning",
    tier: "Core",
  },
  {
    name: "Docker & Containers",
    category: "devops",
    categoryLabel: "DevOps & Tooling",
    role: "Multi-stage container builds, microservice orchestration, and environment parity",
    tier: "Advanced",
  },
  {
    name: "Linux CLI & Bash",
    category: "devops",
    categoryLabel: "DevOps & Tooling",
    role: "Server configuration, shell automation scripts, and process monitoring",
    tier: "Core",
  },
];

export const domainsOfInterest: DomainOfInterest[] = [
  {
    title: "Full-Stack Web Development",
    description:
      "Crafting end-to-end, resilient web applications from highly polished, accessible UI layers to responsive data fetching, server-side rendering, and production deployment.",
    iconName: "Layout",
    focusAreas: [
      "Next.js App Router",
      "React 19 & TypeScript",
      "State Management",
      "SSR / ISR Caching",
      "Responsive Interfaces",
    ],
  },
  {
    title: "System Architecture & Backend",
    description:
      "Architecting distributed microservices, concurrent async queues, rate limiters, relational/document persistence layers, and robust REST/WebSocket APIs designed for reliability.",
    iconName: "Server",
    focusAreas: [
      "FastAPI & Async IO",
      "Distributed Caching",
      "API Gateway & Auth",
      "Database Optimization",
      "Concurrency & Locks",
    ],
  },
  {
    title: "Applied AI & Intelligent Pipelines",
    description:
      "Integrating state-of-the-art vision and language models into real-world applications — from multi-model arbitration and OCR bounding-box extraction to edge drone telemetry.",
    iconName: "BrainCircuit",
    focusAreas: [
      "Dual-LLM Arbitration",
      "OCR Paper Extraction",
      "YOLO11 Vision Systems",
      "Zero-Hallucination Guardrails",
      "Structured Output Schemas",
    ],
  },
];
