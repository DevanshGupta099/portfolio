export interface ChapterMeta {
  no: string;
  id:
    | "opening"
    | "work"
    | "stack"
    | "story"
    | "experience"
    | "receipts"
    | "services"
    | "contact";
  navLabel: string;
  title: string;
  kanji: string;
  subtitle: string;
  showInTopNav?: boolean;
}

export interface HeroData {
  volume: string;
  firstName: string;
  lastName: string;
  name: string;
  role: string;
  location: string;
  tagline: string;
  taglineHighlight: string;
  currentRole: string;
  coreStack: string[];
  availabilityStatus: string;
  marqueeStack: string[];
  marqueeTaglines: string[];
}

export interface FlagshipProject {
  id: string;
  slug: string;
  number: string;
  role: string;
  awardBadge: string;
  title: string;
  hook: string;
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  coverImage: string;
  caseStudy: {
    problem: string;
    answer: string;
    architecture: string[];
    highlights: string[];
    flowSteps: { step: string; label: string; detail: string }[];
    outcome: string;
  };
}

export interface ShelfProject {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  badge: string;
  blurb: string;
  spineVariant: "paper" | "vermilion" | "ink" | "alt";
  heightScale: number;
  thicknessScale: number;
  isSideBuild?: boolean;
  href?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface StackLayer {
  number: string;
  title: string;
  subtitle: string;
  tools: string[];
  usedIn: string[];
}

export interface StoryBeat {
  number: string;
  title: string;
  kind: "place" | "quote" | "build" | "now" | "motto";
  heading?: string;
  body: string;
  secondary?: string;
  isLive?: boolean;
}

export interface OffThePagePhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotationDeg: number;
}

export interface ShippedDeliverable {
  number: string;
  label: string;
  detail: string;
}

export interface ExperienceData {
  internship: {
    number: string;
    period: string;
    statusBadge: string;
    role: string;
    organization: string;
    location: string;
    deliverables: ShippedDeliverable[];
    previousExperiences: {
      period: string;
      role: string;
      organization: string;
      summary: string;
      liveUrl?: string;
    }[];
  };
  freelance: {
    number: string;
    period: string;
    role: string;
    organization: string;
    summary: string;
    capabilities: string[];
  };
  education: {
    number: string;
    period: string;
    degree: string;
    institution: string;
    location: string;
    badge: string;
    focus: string;
    priorDegree: {
      period: string;
      degree: string;
      institution: string;
      focus: string;
    };
  };
}

export interface ReceiptEntry {
  id: string;
  receiptNumber: string;
  rank: string;
  event: string;
  organizer: string;
  projectBuilt: string;
  projectUrl?: string;
  note?: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
  proof: string[];
}

export interface ContactData {
  email: string;
  githubHandle: string;
  githubUrl: string;
  linkedinHandle: string;
  linkedinUrl: string;
  leetcodeHandle: string;
  leetcodeUrl: string;
  instagramHandle?: string;
  instagramUrl?: string;
  colophon: {
    volumeLabel: string;
    endSealKanji: string;
    endLine: string;
    author: string;
    roleAndCity: string;
    typefaces: string[];
    technologies: string[];
    copyrightYear: string;
  };
}

export interface PortfolioData {
  chapters: ChapterMeta[];
  hero: HeroData;
  flagshipProjects: FlagshipProject[];
  shelfProjects: ShelfProject[];
  stackLayers: StackLayer[];
  storyBeats: StoryBeat[];
  offThePagePhotos: OffThePagePhoto[];
  experience: ExperienceData;
  receipts: ReceiptEntry[];
  services: ServiceOffering[];
  contact: ContactData;
}

export const portfolioData: PortfolioData = {
  chapters: [
    {
      no: "01",
      id: "opening",
      navLabel: "Opening",
      title: "Opening",
      kanji: "第一章",
      subtitle: "Identity, stack snapshot & thesis",
    },
    {
      no: "02",
      id: "work",
      navLabel: "Work",
      title: "Selected work",
      kanji: "第二章",
      subtitle: "Seven shipped builds & archive shelf",
      showInTopNav: true,
    },
    {
      no: "03",
      id: "stack",
      navLabel: "Stack",
      title: "The stack",
      kanji: "第三章",
      subtitle: "Seven architectural product layers",
      showInTopNav: true,
    },
    {
      no: "04",
      id: "story",
      navLabel: "Story",
      title: "Story",
      kanji: "第四章",
      subtitle: "Engineering background & off-page snapshots",
      showInTopNav: true,
    },
    {
      no: "05",
      id: "experience",
      navLabel: "Experience",
      title: "Experience",
      kanji: "第五章",
      subtitle: "Internships, production shipping & degrees",
    },
    {
      no: "06",
      id: "receipts",
      navLabel: "Receipts",
      title: "The receipts",
      kanji: "第六章",
      subtitle: "Credentials, hackathons & shipped proof",
    },
    {
      no: "07",
      id: "services",
      navLabel: "Services",
      title: "Services",
      kanji: "第七章",
      subtitle: "How I help teams ship faster",
    },
    {
      no: "08",
      id: "contact",
      navLabel: "Contact",
      title: "Contact",
      kanji: "第八章",
      subtitle: "Start a conversation & volume colophon",
      showInTopNav: true,
    },
  ],

  hero: {
    volume: "01",
    firstName: "Devansh",
    lastName: "Gupta",
    name: "Devansh Gupta",
    role: "Full-Stack & Applied AI Engineer",
    location: "Bengaluru & New Delhi, India",
    tagline: "I architect full-stack systems and AI pipelines,",
    taglineHighlight: "and ship them.",
    currentRole:
      "Full-Stack & AI/ML Intern @ CHRIST University · MCA (2026–28)",
    coreStack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Kafka",
    ],
    availabilityStatus: "Open to Software & AI Engineering Roles",
    marqueeStack: [
      "Next.js 15/16",
      "TypeScript",
      "NestJS",
      "FastAPI",
      "PostgreSQL + pgvector",
      "Apache Kafka",
      "Groq LPUs",
      "Docker",
    ],
    marqueeTaglines: [
      "Full-Stack Systems",
      "Dual-LLM Guardrails",
      "Zero-Trust APIs",
      "Shipping > Scrolling",
    ],
  },

  flagshipProjects: [
    {
      id: "veritas-supply",
      slug: "veritas-supply",
      number: "01",
      role: "Full-Stack & AI Engineer",
      awardBadge: "Live Production",
      title: "VeritasSupply",
      hook: "Autonomous Tier-N supply chain disruption, sanctions, and ESG intelligence engine using recursive Postgres CTEs, React Flow graphs, and multi-LLM extraction.",
      stack: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "React Flow",
        "Mistral / Groq",
        "Gemini",
      ],
      liveUrl: "https://veritas-supply.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/CodeSprint",
      coverImage: "/media/projects/veritas-supply-cover.webp",
      caseStudy: {
        problem:
          "Global supply networks hide cascading Tier-2 and Tier-3 vendor exposure behind unstructured news, sanctions feeds, and scattered PDF filings.",
        answer:
          "Built an autonomous intelligence workspace backed by Neon Postgres recursive CTEs and React Flow + Dagre graphs, converting unstructured disruption signals into live multi-hop exposure telemetry.",
        architecture: [
          "Next.js App Router & TypeScript command center rendering interactive Tier-N dependency graphs via React Flow and Dagre.",
          "OWASP-hardened Express/TypeScript & Python API on Render backed by Neon Serverless Postgres recursive CTE queries.",
          "Multi-model AI routing across Mistral Codestral, Groq LPUs, OpenRouter, Cerebras, and Google Gemini.",
        ],
        highlights: [
          "Live production deployment spanning Vercel frontend, Render API, and Neon PostgreSQL.",
          "Automated Tier-N supplier dependency mapping and ESG/sanctions screening.",
          "Health-monitored API endpoints engineered for predictable, auditable risk queries.",
        ],
        flowSteps: [
          { step: "01", label: "Ingest", detail: "Capture supplier & sanctions advisories" },
          { step: "02", label: "Extract", detail: "Multi-LLM parses Tier-N entity links" },
          { step: "03", label: "Traverse", detail: "Postgres recursive CTE maps cascade hops" },
          { step: "04", label: "Score", detail: "Render React Flow sanctions & ESG graph" },
        ],
        outcome: "Deployed end to end on Vercel, Render, and Neon PostgreSQL.",
      },
    },
    {
      id: "ai-grader",
      slug: "ai-grader",
      number: "02",
      role: "Applied AI & Systems Engineer",
      awardBadge: "Dual-LLM OCR",
      title: "AI Answer Script Grader",
      hook: "Six-stage evaluation pipeline grading handwritten exam scripts via dual-LLM Gemini + Grok cross-check and PyMuPDF coordinate annotation.",
      stack: [
        "Python",
        "FastAPI",
        "PyMuPDF",
        "Gemini API",
        "Grok API",
        "Pydantic",
      ],
      githubUrl: "https://github.com/DevanshGupta099/Digital_Evaluation",
      coverImage: "/media/projects/ai-grader-cover.webp",
      caseStudy: {
        problem:
          "Single-model automated graders hallucinate rubric credit and lack transparent visual proof showing educators where marks came from on handwritten scans.",
        answer:
          "Engineered a modular 6-stage pipeline pairing Google Gemini primary grading with an independent xAI Grok cross-check, enforced by Pydantic OCR line-citation validators.",
        architecture: [
          "300-DPI PDF normalization and handwriting OCR extraction capturing exact word/line bounding boxes and legibility scores.",
          "Dual-pass temperature-0 evaluation comparing Gemini primary passes against independent Grok second-opinion scores.",
          "PyMuPDF coordinate overlay stamping green ticks, red crosses, circled mark badges, and running totals onto original PDFs.",
        ],
        highlights: [
          "Pydantic validators reject any awarded mark missing cited OCR line indices.",
          "Automated variance escalation (>15% disagreement) routes edge cases to side-by-side human review.",
          "Produces audit-ready annotated scripts alongside full JSON evaluation ledgers.",
        ],
        flowSteps: [
          { step: "01", label: "Normalize", detail: "300-DPI scans + bounding-box OCR" },
          { step: "02", label: "Segment", detail: "Match multi-page answers to questions" },
          { step: "03", label: "Arbitrate", detail: "Cross-check Gemini vs Grok passes" },
          { step: "04", label: "Annotate", detail: "Stamp vector marks via PyMuPDF" },
        ],
        outcome: "Zero-hallucination rubric grounding with coordinate-exact PDF annotation.",
      },
    },
    {
      id: "forgeline",
      slug: "forgeline",
      number: "03",
      role: "Full-Stack Engineer",
      awardBadge: "NeoStats Hackathon",
      title: "Forgeline",
      hook: "Enterprise collaborative ops forge enforcing NestJS server-authoritative RBAC, atomic version OCC, post-commit Socket.IO events, and Mistral AI standups.",
      stack: [
        "Next.js 15",
        "NestJS 11",
        "PostgreSQL 16",
        "Prisma",
        "Socket.IO",
        "Mistral AI",
      ],
      liveUrl: "https://neo-stats-hackathon.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/NeoStats-Hackathon",
      coverImage: "/media/projects/forgeline-cover.webp",
      caseStudy: {
        problem:
          "Collaborative engineering trackers frequently leak privilege checks to the client UI and silently overwrite concurrent edits across active project teams.",
        answer:
          "Built a pnpm monorepo (`apps/web`, `apps/api`, `packages/shared`) enforcing pure server-side PolicyService guards, SQL version locking, and post-commit real-time collaboration.",
        architecture: [
          "Dual-tier authorization (Global Role + Project Role) evaluated strictly on the server via NestJS Guards returning HTTP 403 on unauthorized requests.",
          "Atomic SQL optimistic concurrency predicates (`UPDATE ... WHERE id = $1 AND version = $2`) returning HTTP 409 with side-by-side conflict resolution.",
          "Cookie-authenticated Socket.IO rooms emitting post-commit domain events, paired with Three.js/R3F visuals and server-proxied Mistral AI SSE standups.",
        ],
        highlights: [
          "Shared Zod contracts across Next.js 15, NestJS 11, and Prisma via `@forgeline/shared`.",
          "Transactional audit logging with full state diffs and actor-excluded live notifications.",
          "Shipped live for the NeoStats Full-Stack Engineering Hackathon.",
        ],
        flowSteps: [
          { step: "01", label: "Authorize", detail: "NestJS Guard + PolicyService RBAC" },
          { step: "02", label: "Lock OCC", detail: "Atomic SQL version check (409 guard)" },
          { step: "03", label: "Emit", detail: "Post-commit Socket.IO room broadcast" },
          { step: "04", label: "Summarize", detail: "Stream Mistral AI executive standups" },
        ],
        outcome: "Built and deployed live for the NeoStats Full-Stack Engineering Hackathon.",
      },
    },
    {
      id: "nexus-content-os",
      slug: "nexus-content-os",
      number: "04",
      role: "Full-Stack & GenAI Architect",
      awardBadge: "Live SaaS",
      title: "Nexus Content OS",
      hook: "Governed B2B AI content workspace pairing sub-200ms Groq LPUs with 384-dim Hugging Face semantic search, regex brand linters, and 6-channel atomization.",
      stack: [
        "Next.js 16",
        "TypeScript",
        "Groq LPUs",
        "Hugging Face",
        "Tailwind v4",
        "Ollama",
      ],
      liveUrl: "https://the-b2-b-saa-s-ai-powered-content-h.vercel.app",
      githubUrl:
        "https://github.com/DevanshGupta099/The-B2B-SaaS-AI-Powered-Content-Hub-Workspace",
      coverImage: "/media/projects/nexus-content-os-cover.webp",
      caseStudy: {
        problem:
          "Generic LLM writing tools produce off-brand B2B copy that drifts from product knowledge bases and slows multi-channel publishing workflows.",
        answer:
          "Architected a governed Next.js 16 + Turbopack Content OS combining `BAAI/bge-small-en-v1.5` semantic embeddings, sub-second `qwen3.8-27b` generation on Groq, and automated brand governance.",
        architecture: [
          "Next.js 16 App Router + Turbopack studio routing `/api/ai/generate`, `/brand-check`, `/atomize`, and `/embed`.",
          "384-dimensional dense vector retrieval via Hugging Face `BAAI/bge-small-en-v1.5` with local Ollama (`llama3.2:3b`) private fallback.",
          "Whole-word deterministic brand-voice linters flagging forbidden buzzwords with 1-click AI rewrites.",
        ],
        highlights: [
          "Sub-200ms generative completions via Groq LPU inference.",
          "1-brief omnichannel atomizer outputting LinkedIn, X thread, newsletter, video script, SEO meta, and exec memo.",
          "100% passing API test suite verified in live Vercel production.",
        ],
        flowSteps: [
          { step: "01", label: "Embed", detail: "384-dim BGE semantic vector lookup" },
          { step: "02", label: "Generate", detail: "Sub-200ms Qwen drafts on Groq LPUs" },
          { step: "03", label: "Lint", detail: "Enforce brand-voice regex guardrails" },
          { step: "04", label: "Atomize", detail: "Export 6 channel-ready assets" },
        ],
        outcome: "Live governed B2B AI content orchestration workspace on Vercel.",
      },
    },
    {
      id: "concourse-campus-fomo",
      slug: "concourse-campus-fomo",
      number: "05",
      role: "Systems & Security Architect",
      awardBadge: "Zero-Trust OS",
      title: "CONCOURSE",
      hook: "Zero-trust campus event OS for CHRIST University with Apache APISIX 3.11, Keycloak 26.1 PBAC, Fastify + Redis JTI revocation, and a 9-block WebGL 3D twin.",
      stack: [
        "TypeScript",
        "Fastify 4",
        "Apache APISIX",
        "Keycloak 26.1",
        "PostgreSQL 16",
        "Three.js",
      ],
      githubUrl: "https://github.com/DevanshGupta099/Campus-FOMO",
      coverImage: "/media/projects/concourse-cover.webp",
      caseStudy: {
        problem:
          "Large university fests struggle with static QR screenshot fraud, unauthenticated API surfaces, race-conditioned seat bookings, and poor spatial venue discovery.",
        answer:
          "Engineered a defense-in-depth event OS routing REST/SSE traffic through Apache APISIX 3.11 and Keycloak 26.1 (`44` PBAC scopes), backed by Fastify 4, Postgres ACID locks, and a 9-block WebGL precinct twin.",
        architecture: [
          "Edge perimeter built on Apache APISIX 3.11 (`limit-req`, CORS allowlists, OIDC guard, unbuffered SSE) paired with Keycloak 26.1 (`8` persona roles -> `44` PBAC grants).",
          "Fastify 4 API re-verifying RS256/HS256 JWTs (`jose`), enforcing Redis 7 JTI revocation, Zod schemas, and boot-time zero-trust route audits.",
          "PostgreSQL 16 ACID seat locks + FIFO waitlist auto-promotion + SHA-256 commit-reveal lucky draws, rendered alongside a Troika/Three.js 3D Central Campus twin.",
        ],
        highlights: [
          "100% compliant with CHRIST University CampusFest Student Handbook rules.",
          "Time-rotating HMAC gate passes eliminate static QR screenshot replay.",
          "Generated OpenAPI 3.1 contract (`backend/openapi.yaml`) and global `Ctrl+K` command palette.",
        ],
        flowSteps: [
          { step: "01", label: "Gateway", detail: "APISIX rate-limit & OIDC introspection" },
          { step: "02", label: "Verify", detail: "Fastify JWKS + Redis JTI revocation" },
          { step: "03", label: "Reserve", detail: "Postgres ACID seat lock & HMAC pass" },
          { step: "04", label: "Navigate", detail: "Explore 9-block 3D WebGL precinct twin" },
        ],
        outcome: "Enterprise-grade zero-trust event & spatial platform for CHRIST University.",
      },
    },
    {
      id: "drone-adas",
      slug: "drone-adas",
      number: "06",
      role: "Computer Vision & Robotics Engineer",
      awardBadge: "UG Major Project",
      title: "Drone ADAS",
      hook: "Safety-critical offboard drone obstacle avoidance supervisor fusing Depth Anything V2 metric geometry, zero-shot YOLOE + ByteTrack, and SegFormer-B0 on RTX 4060 FP16.",
      stack: [
        "Python",
        "PyTorch FP16",
        "Depth Anything V2",
        "YOLOE + ByteTrack",
        "SegFormer-B0",
        "CUDA 12.6",
      ],
      githubUrl: "https://github.com/DevanshGupta099/Major-Project-UG",
      coverImage: "/media/projects/drone-adas-cover.webp",
      caseStudy: {
        problem:
          "GPS-denied indoor drone flight faces thin overhead hazards, glass/mirror reflections, and dynamic movers while naive autonomous planners override human pilot intent.",
        answer:
          "Designed a three-tier supervisory ADAS running exclusively in GPU FP16 (`--fail-on-cpu`) that measures live frame/compute/RTT latency to scale stick inputs, brake, or yaw to clear corridors while preserving pilot authority.",
        architecture: [
          "Tier 1 Geometry: Pretrained Depth Anything V2 Metric-Small generating 3D spatial corridor tunnels and class-agnostic obstacle clusters for braking authority.",
          "Tier 2 Semantics: Zero-shot text-prompted YOLOE + ByteTrack with Theil-Sen robust closing-speed estimation (`W=0.60s`) for glass, overhead wires, and dynamic movers.",
          "Tier 3 Structure: Asynchronous background-thread SegFormer-B0 ADE20K parsing (`~2.8 Hz`) separating walls, floors, doors, and mirrors.",
        ],
        highlights: [
          "Fail-safe `ADVISORY` mode by default; actuator interception gated behind `--enable-control`.",
          "End-to-end reaction horizon adapts dynamically to measured `t_frame + t_perception + t_RTT`.",
          "Validated on Python 3.14.7 + CUDA 12.6 FP16 on NVIDIA RTX 4060 GPU.",
        ],
        flowSteps: [
          { step: "01", label: "Geometry", detail: "Depth Anything V2 3D corridor depth" },
          { step: "02", label: "Semantics", detail: "YOLOE + ByteTrack hazard tracking" },
          { step: "03", label: "Structure", detail: "Async SegFormer-B0 layout segmentation" },
          { step: "04", label: "Supervise", detail: "Brake or yaw while preserving pilot control" },
        ],
        outcome: "Three-tier GPU FP16 supervisory obstacle avoidance system.",
      },
    },
    {
      id: "contentpilot-ai",
      slug: "contentpilot-ai",
      number: "07",
      role: "Full-Stack & Agentic AI Architect",
      awardBadge: "Turborepo · pgvector",
      title: "ContentPilot AI",
      hook: "AI-native headless CMS in a Turborepo monorepo with automated 384-dim pgvector RAG indexing, streaming SSE copilot citations, and agentic personalization.",
      stack: [
        "Next.js 15",
        "Turborepo",
        "Express",
        "PostgreSQL + pgvector",
        "Prisma 6",
        "Groq",
      ],
      githubUrl:
        "https://github.com/DevanshGupta099/AI-Native-Headless-CMS-with-RAG-Content-Assistant-Agentic-Personalization",
      coverImage: "/media/projects/contentpilot-ai-cover.webp",
      caseStudy: {
        problem:
          "Legacy headless CMS platforms silo content authoring from semantic search, require manual SEO/quality audits, and lack real-time visitor segment personalization.",
        answer:
          "Architected an enterprise CMS mirroring AEM + Target + Analytics in a Turborepo monorepo (`author-studio`, `delivery-site`, `backend`, `shared`) with `pgvector` RAG and zero-budget Groq/HuggingFace orchestration.",
        architecture: [
          "Turborepo monorepo unifying Next.js 15 Author Studio, SSR/ISR Delivery Site, Express + TypeScript backend, and shared Zod schemas.",
          "Automated background indexing on publish generating 384-dim `bge-small-en-v1.5` embeddings stored in PostgreSQL 16 + `pgvector` via Prisma 6.",
          "Streaming SSE RAG copilot (`llama-3.3-70b-versatile` on Groq + local Ollama fallback), agentic 'Prep for Publish' workflow, and sub-ms segment personalization.",
        ],
        highlights: [
          "Versioned content lifecycle with immutable snapshots, audit trails, and draft-to-publish state machines.",
          "Human-in-the-loop agentic tool calls for SEO meta generation, quality scoring, and audience suggestions.",
          "Sub-millisecond rule-based variant delivery paired with impression analytics.",
        ],
        flowSteps: [
          { step: "01", label: "Author", detail: "Versioned editorial state machine" },
          { step: "02", label: "Index", detail: "Auto-embed 384-dim chunks in pgvector" },
          { step: "03", label: "Assist", detail: "SSE RAG copilot + agentic QA prep" },
          { step: "04", label: "Deliver", detail: "Sub-ms ISR personalized variants" },
        ],
        outcome: "Full-stack AI-native CMS monorepo with pgvector RAG & personalization.",
      },
    },
  ],

  shelfProjects: [
    {
      id: "shelf-veritas",
      number: "01",
      title: "VeritasSupply",
      shortLabel: "Supply Chain AI",
      badge: "Live",
      blurb: "Tier-N supply chain disruption & ESG intelligence engine.",
      spineVariant: "paper",
      heightScale: 1,
      thicknessScale: 1.05,
      href: "/work/veritas-supply",
      liveUrl: "https://veritas-supply.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/CodeSprint",
    },
    {
      id: "shelf-ai-grader",
      number: "02",
      title: "AI Script Grader",
      shortLabel: "Dual-LLM OCR",
      badge: "Applied AI",
      blurb: "Gemini + Grok grading with PyMuPDF coordinate annotation.",
      spineVariant: "vermilion",
      heightScale: 0.92,
      thicknessScale: 0.95,
      href: "/work/ai-grader",
      githubUrl: "https://github.com/DevanshGupta099/Digital_Evaluation",
    },
    {
      id: "shelf-forgeline",
      number: "03",
      title: "Forgeline",
      shortLabel: "Ops Forge",
      badge: "Hackathon",
      blurb: "Collaborative ops tracker with NestJS RBAC & concurrency control.",
      spineVariant: "ink",
      heightScale: 0.96,
      thicknessScale: 1.1,
      href: "/work/forgeline",
      liveUrl: "https://neo-stats-hackathon.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/NeoStats-Hackathon",
    },
    {
      id: "shelf-nexus",
      number: "04",
      title: "Nexus Content OS",
      shortLabel: "B2B AI Workspace",
      badge: "Live SaaS",
      blurb: "Groq-powered content orchestration with semantic vector search.",
      spineVariant: "alt",
      heightScale: 0.88,
      thicknessScale: 0.9,
      href: "/work/nexus-content-os",
      liveUrl: "https://the-b2-b-saa-s-ai-powered-content-h.vercel.app",
      githubUrl:
        "https://github.com/DevanshGupta099/The-B2B-SaaS-AI-Powered-Content-Hub-Workspace",
    },
    {
      id: "shelf-concourse",
      number: "05",
      title: "CONCOURSE",
      shortLabel: "Zero-Trust OS",
      badge: "Campus Tech",
      blurb: "APISIX + Keycloak + WebGL 3D twin & HMAC passes.",
      spineVariant: "paper",
      heightScale: 0.98,
      thicknessScale: 1.0,
      href: "/work/concourse-campus-fomo",
      githubUrl: "https://github.com/DevanshGupta099/Campus-FOMO",
    },
    {
      id: "shelf-drone",
      number: "06",
      title: "Drone ADAS",
      shortLabel: "Depth V2 · YOLOE",
      badge: "Capstone",
      blurb: "Offboard GPU FP16 obstacle avoidance with Depth Anything V2 & SegFormer.",
      spineVariant: "vermilion",
      heightScale: 0.9,
      thicknessScale: 0.88,
      href: "/work/drone-adas",
      githubUrl: "https://github.com/DevanshGupta099/Major-Project-UG",
    },
    {
      id: "shelf-contentpilot",
      number: "A1",
      title: "ContentPilot AI",
      shortLabel: "Turborepo · pgvector",
      badge: "RAG CMS",
      blurb: "AI-native headless CMS with pgvector RAG copilot and personalization.",
      spineVariant: "ink",
      heightScale: 0.94,
      thicknessScale: 0.98,
      isSideBuild: true,
      href: "/work/contentpilot-ai",
      githubUrl:
        "https://github.com/DevanshGupta099/AI-Native-Headless-CMS-with-RAG-Content-Assistant-Agentic-Personalization",
    },
    {
      id: "shelf-canteen",
      number: "A2",
      title: "Canteen Rush",
      shortLabel: "React · Express",
      badge: "Full-Stack",
      blurb: "High-concurrency campus canteen ordering engine with live queue sync.",
      spineVariant: "alt",
      heightScale: 0.84,
      thicknessScale: 0.85,
      isSideBuild: true,
      githubUrl: "https://github.com/DevanshGupta099/Canteen-rush",
    },
    {
      id: "shelf-sobha",
      number: "A3",
      title: "Sobha Hartland II",
      shortLabel: "Production Client",
      badge: "Live Site",
      blurb: "Luxury real estate showcase built and deployed during SuperTrust internship.",
      spineVariant: "paper",
      heightScale: 0.96,
      thicknessScale: 1.02,
      isSideBuild: true,
      liveUrl: "https://sobha-hartland-ii-bay.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/Sobha-Hartland-II",
    },
    {
      id: "shelf-zorvyn",
      number: "A4",
      title: "Zorvyn",
      shortLabel: "Finance SaaS UI",
      badge: "Live Site",
      blurb: "Responsive SaaS financial dashboard with dual-view desktop/mobile layouts.",
      spineVariant: "vermilion",
      heightScale: 0.87,
      thicknessScale: 0.9,
      isSideBuild: true,
      liveUrl: "https://zorvyn-project.netlify.app/",
      githubUrl: "https://github.com/DevanshGupta099/zorvyn-project",
    },
  ],

  stackLayers: [
    {
      number: "00",
      title: "Languages",
      subtitle: "What I write in",
      tools: [
        "TypeScript",
        "JavaScript",
        "Python",
        "SQL",
        "Java",
        "PHP",
        "HTML5 / CSS3",
      ],
      usedIn: [
        "VeritasSupply",
        "Forgeline",
        "CONCOURSE",
        "Drone ADAS",
      ],
    },
    {
      number: "01",
      title: "Interface & 3D",
      subtitle: "What people touch",
      tools: [
        "Next.js 15/16",
        "React 19",
        "Tailwind CSS v4",
        "TanStack Query",
        "Three.js / R3F",
        "React Flow",
        "GSAP",
      ],
      usedIn: [
        "VeritasSupply",
        "Forgeline",
        "Nexus Content OS",
        "CONCOURSE",
        "ContentPilot AI",
      ],
    },
    {
      number: "02",
      title: "API & Messaging",
      subtitle: "What answers & streams",
      tools: [
        "NestJS 11",
        "Fastify 4",
        "FastAPI",
        "Node.js & Express",
        "Socket.IO",
        "Apache Kafka",
        "SSE & Zod",
      ],
      usedIn: [
        "Forgeline",
        "CONCOURSE",
        "AI Answer Script Grader",
        "ContentPilot AI",
        "CHRIST Evaluation Lab",
      ],
    },
    {
      number: "03",
      title: "Data & Identity",
      subtitle: "What remembers & guards",
      tools: [
        "PostgreSQL 16",
        "pgvector",
        "Prisma ORM",
        "MongoDB",
        "Redis 7",
        "Keycloak 26.1",
        "Zitadel",
        "Neon",
      ],
      usedIn: [
        "VeritasSupply",
        "ContentPilot AI",
        "Forgeline",
        "CONCOURSE",
        "CHRIST Evaluation Lab",
      ],
    },
    {
      number: "04",
      title: "Applied AI & RAG",
      subtitle: "What reasons & retrieves",
      tools: [
        "Groq LPUs",
        "Hugging Face (BGE)",
        "Google Gemini",
        "xAI Grok",
        "Mistral AI",
        "Anthropic Claude",
        "PyMuPDF OCR",
        "Ollama",
      ],
      usedIn: [
        "Nexus Content OS",
        "ContentPilot AI",
        "AI Answer Script Grader",
        "VeritasSupply",
        "Forgeline",
      ],
    },
    {
      number: "05",
      title: "Vision & Gateway",
      subtitle: "What perceives & enforces",
      tools: [
        "Depth Anything V2",
        "YOLOE / YOLO11s",
        "ByteTrack",
        "SegFormer-B0",
        "PyTorch FP16 / OpenCV",
        "Apache APISIX 3.11",
        "HMAC Tokens",
      ],
      usedIn: ["Drone ADAS", "CONCOURSE", "Forgeline"],
    },
    {
      number: "06",
      title: "Monorepo & Ship",
      subtitle: "What builds & deploys",
      tools: [
        "Turborepo",
        "pnpm Workspaces",
        "Docker Compose",
        "Git & GitHub",
        "Vercel & Render",
        "Jest & Testing Library",
        "Linux CLI",
      ],
      usedIn: [
        "ContentPilot AI",
        "Forgeline",
        "VeritasSupply",
        "Nexus Content OS",
        "conquer.ae",
      ],
    },
  ],

  storyBeats: [
    {
      number: "1",
      kind: "place",
      title: "Bengaluru & New Delhi",
      heading: "Bengaluru & New Delhi",
      body: "Pursuing my Master of Computer Applications (MCA) at CHRIST University, Bengaluru (2026–2028) after completing my BCA at Amity University.",
    },
    {
      number: "2",
      kind: "quote",
      title: "Thesis",
      body: "“Build real systems end to end — where clean UX meets resilient architecture.”",
      secondary:
        "Every project in this volume solves a concrete operational, vision, or verification problem rather than sitting as a toy tutorial.",
    },
    {
      number: "3",
      kind: "build",
      title: "Pressure-tested",
      heading: "Production & Sprints",
      body: "From shipping luxury real estate client sites on production deadlines to building zero-trust campus gateways and hackathon apps under tight clocks.",
    },
    {
      number: "4",
      kind: "now",
      title: "Now",
      heading: "Now",
      isLive: true,
      body: "Full-Stack & AI/ML Developer Intern at CHRIST University, engineering a Digital Evaluation System with MERN, PostgreSQL, Kafka, and Zitadel/Keycloak.",
    },
    {
      number: "5",
      kind: "motto",
      title: "Motto",
      body: "Shipping > scrolling",
    },
  ],

  offThePagePhotos: [
    {
      id: "snap-avatar",
      src: "/media/about-portrait.jpg",
      alt: "Devansh Gupta engineering workspace portrait",
      caption: "Bengaluru · Engineering & Systems",
      rotationDeg: -1.4,
    },
    {
      id: "snap-transit",
      src: "/media/editorial/blr-del-transit.svg",
      alt: "Editorial meridian plate tracing New Delhi BCA to Bengaluru MCA",
      caption: "DEL ↔ BLR · Two Campuses",
      rotationDeg: 1.2,
    },
    {
      id: "snap-notebook",
      src: "/media/editorial/system-sketchbook.svg",
      alt: "Architectural engineering notebook sketch with schema and Kafka invariants",
      caption: "Notebook · Whiteboards & Specs",
      rotationDeg: -1.1,
    },
    {
      id: "snap-workbench",
      src: "/media/editorial/colophon-desk-plate.svg",
      alt: "Minimalist mechanical keyboard blueprint and tankobon print specimen plate",
      caption: "Workbench · Print & Keycaps",
      rotationDeg: 1.5,
    },
  ],

  experience: {
    internship: {
      number: "01",
      period: "2026 — Now",
      statusBadge: "Now",
      role: "Full-Stack & AI/ML Developer Intern",
      organization: "CHRIST University · Digital Evaluation System",
      location: "Bengaluru, India",
      deliverables: [
        {
          number: "Shipped 01",
          label: "Evaluation Core",
          detail:
            "Built Digital Evaluation workflows combining React/Node services with PostgreSQL persistence and OCR-backed AI script grading.",
        },
        {
          number: "Shipped 02",
          label: "Kafka Pipelines",
          detail:
            "Integrated Apache Kafka event streaming to decouple script ingestion, rubric scoring, and examiner review queues.",
        },
        {
          number: "Shipped 03",
          label: "Zero-Trust Auth",
          detail:
            "Wired Zitadel and Keycloak identity layers for strict faculty, evaluator, and administrator access boundaries.",
        },
      ],
      previousExperiences: [
        {
          period: "Production Web Internship",
          role: "Web Developer Intern",
          organization: "Conquer Planetario Real Estate LLC",
          summary:
            "Shipped the conquer.ae production web experience with responsive layouts and fast asset delivery.",
          liveUrl: "https://conquer.ae",
        },
        {
          period: "Frontend Internship",
          role: "Frontend Web Developer Intern",
          organization: "SuperTrust",
          summary:
            "Engineered and deployed client marketing showcases for Ace Verde, Sobha Dubai / Hartland II, and Eldeco Ballads of Bliss.",
          liveUrl: "https://sobha-hartland-ii-bay.vercel.app",
        },
      ],
    },
    freelance: {
      number: "02",
      period: "Ongoing",
      role: "Full-Stack & Applied AI Engineer",
      organization: "Open to Full-Time Roles & Engineering Projects",
      summary:
        "Building production Next.js applications, backend APIs, multi-model LLM workflows, and rapid MVPs.",
      capabilities: [
        "Full-stack web systems",
        "Applied AI & RAG pipelines",
        "Backend & event architecture",
      ],
    },
    education: {
      number: "03",
      period: "2026 — 2028",
      degree: "Master of Computer Applications (MCA)",
      institution: "CHRIST (Deemed to be University)",
      location: "Bengaluru, India",
      badge: "Pursuing MCA",
      focus:
        "Full-Stack Development, Advanced Database Technology, Distributed Systems & Cloud Engineering",
      priorDegree: {
        period: "2023 — 2026",
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Amity University",
        focus:
          "Data Structures & Algorithms, Computer Vision Capstone, Database Systems & Web Technologies",
      },
    },
  },

  receipts: [
    {
      id: "receipt-01",
      receiptNumber: "Receipt No. 01",
      rank: "Certified Pro",
      event: "Google Cybersecurity Professional Certificate",
      organizer: "Google · Coursera (8-Course Specialization)",
      projectBuilt: "GOOG-SEC-PRO",
      note: "Defensive architecture, SIEM telemetry, Linux & access matrices.",
    },
    {
      id: "receipt-02",
      receiptNumber: "Receipt No. 02",
      rank: "Certified Pro",
      event: "IBM Full Stack Software Developer Certificate",
      organizer: "IBM · Coursera (12-Course Program)",
      projectBuilt: "IBM-FS-PRO",
      note: "React, Node.js, FastAPI, Docker containers & CI/CD pipelines.",
    },
    {
      id: "receipt-03",
      receiptNumber: "Receipt No. 03",
      rank: "Live Build",
      event: "NeoStats Full-Stack Engineering Hackathon",
      organizer: "Server-Authoritative RBAC + Optimistic Concurrency",
      projectBuilt: "Forgeline",
      projectUrl: "https://neo-stats-hackathon.vercel.app",
    },
    {
      id: "receipt-04",
      receiptNumber: "Receipt No. 04",
      rank: "Shipped",
      event: "CodeSprint AI Systems Build",
      organizer: "Vercel + Render + Neon PostgreSQL",
      projectBuilt: "VeritasSupply",
      projectUrl: "https://veritas-supply.vercel.app",
    },
    {
      id: "receipt-05",
      receiptNumber: "Receipt No. 05",
      rank: "Production",
      event: "Conquer Planetario Real Estate LLC",
      organizer: "Web Development Internship · Dubai",
      projectBuilt: "conquer.ae",
      projectUrl: "https://conquer.ae",
    },
    {
      id: "receipt-06",
      receiptNumber: "Receipt No. 06",
      rank: "3+ Sites",
      event: "SuperTrust Client Showcases",
      organizer: "Ace Verde · Sobha Hartland II · Eldeco",
      projectBuilt: "Sobha Hartland II",
      projectUrl: "https://sobha-hartland-ii-bay.vercel.app",
    },
    {
      id: "receipt-07",
      receiptNumber: "Receipt No. 07",
      rank: "UG Capstone",
      event: "Amity University Major Project",
      organizer: "Depth Anything V2 + YOLOE + SegFormer FP16",
      projectBuilt: "Drone ADAS",
      projectUrl: "https://github.com/DevanshGupta099/Major-Project-UG",
    },
    {
      id: "receipt-08",
      receiptNumber: "Receipt No. 08",
      rank: "Live SaaS",
      event: "Enterprise B2B AI Content Workspace",
      organizer: "Next.js 16 + Groq LPUs + Vector Search",
      projectBuilt: "Nexus Content OS",
      projectUrl: "https://the-b2-b-saa-s-ai-powered-content-h.vercel.app",
    },
    {
      id: "receipt-09",
      receiptNumber: "Receipt No. 09",
      rank: "Zero-Trust",
      event: "CHRIST University Central Campus Event OS",
      organizer: "Apache APISIX + Keycloak + Fastify + WebGL",
      projectBuilt: "CONCOURSE",
      projectUrl: "https://github.com/DevanshGupta099/Campus-FOMO",
    },
  ],

  services: [
    {
      number: "01",
      title: "Full-stack builds",
      description:
        "Production web apps on Next.js, TypeScript, and Node.js — from database schema and auth policy to deployed edge UI.",
      proof: ["VeritasSupply", "Forgeline", "Canteen Rush"],
    },
    {
      number: "02",
      title: "AI that ships",
      description:
        "Multi-model LLM pipelines, pgvector RAG search, OCR coordinate extraction, and PyTorch GPU vision wired into real products.",
      proof: ["AI Answer Script Grader", "ContentPilot AI", "Drone ADAS"],
    },
    {
      number: "03",
      title: "APIs, Auth & Events",
      description:
        "FastAPI and NestJS/Fastify services backed by PostgreSQL, Kafka streams, Redis, and Keycloak/Zitadel zero-trust security.",
      proof: ["CHRIST Evaluation Lab", "CONCOURSE", "Forgeline"],
    },
    {
      number: "04",
      title: "MVP & Client sprints",
      description:
        "Taking an idea or enterprise brand brief from concept to a fast, responsive live deployment on tight timelines.",
      proof: ["conquer.ae", "Sobha Hartland II", "Zorvyn"],
    },
  ],

  contact: {
    email: "devanshgupta092@gmail.com",
    githubHandle: "DevanshGupta099",
    githubUrl: "https://github.com/DevanshGupta099",
    linkedinHandle: "devansh-gupta",
    linkedinUrl: "https://www.linkedin.com/in/devansh-gupta-8a0a5b293/",
    leetcodeHandle: "_devanshgupta__",
    leetcodeUrl: "https://leetcode.com/u/_devanshgupta__/",
    colophon: {
      volumeLabel: "Vol. 01",
      endSealKanji: "完",
      endLine: "End of volume 01",
      author: "Devansh Gupta",
      roleAndCity: "Full-Stack & Applied AI Engineer · Bengaluru / New Delhi, India",
      typefaces: [
        "Anton",
        "Archivo",
        "Instrument Serif",
        "JetBrains Mono",
        "Shippori Mincho",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Lenis"],
      copyrightYear: "2026",
    },
  },
};
