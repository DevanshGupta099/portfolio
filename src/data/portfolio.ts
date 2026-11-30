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
      subtitle: "Six shipped builds & archive shelf",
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
    coreStack: ["Next.js", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "Kafka"],
    availabilityStatus: "Open to Software & AI Engineering Roles",
    marqueeStack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Apache Kafka",
      "YOLO11s",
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
      hook: "Autonomous Tier-N supply chain disruption, sanctions, and ESG intelligence engine with LLM entity extraction and live graph telemetry.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Neon", "LLMs"],
      liveUrl: "https://veritas-supply.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/CodeSprint",
      coverImage: "/media/projects/supertrust-cover.jpg",
      caseStudy: {
        problem:
          "Global supply networks hide cascading Tier-2 and Tier-3 vendor exposure behind unstructured news, sanctions feeds, and scattered PDF filings.",
        answer:
          "Built an autonomous intelligence workspace that ingests risk signals, extracts supplier-graph relationships via structured LLM pipelines, and surfaces actionable disruption exposure in real time.",
        architecture: [
          "Next.js App Router & TypeScript dashboard rendering multi-tier dependency graphs and live risk telemetry.",
          "Node/Express API deployed on Render backed by serverless Neon PostgreSQL for relational supplier and sanctions state.",
          "Automated LLM extraction pipeline converting unstructured disruption advisories into typed ESG and sanctions risk scores.",
        ],
        highlights: [
          "Live full-stack deployment spanning Vercel frontend, Render API, and Neon PostgreSQL.",
          "Automated Tier-N supplier dependency mapping and ESG/sanctions screening.",
          "Health-monitored API endpoints designed for predictable, auditable risk queries.",
        ],
        flowSteps: [
          { step: "01", label: "Ingest", detail: "Capture supplier & sanctions signals" },
          { step: "02", label: "Extract", detail: "LLM parses Tier-N entity links" },
          { step: "03", label: "Graph", detail: "Map multi-hop disruption routes" },
          { step: "04", label: "Score", detail: "Compute sanctions & ESG exposure" },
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
      hook: "Grades handwritten exam scripts via dual-model LLM arbitration and stamps coordinate-accurate marks onto the original PDF.",
      stack: ["Python", "FastAPI", "PyMuPDF", "Gemini API", "Grok API"],
      githubUrl: "https://github.com/DevanshGupta099/Digital_Evaluation",
      coverImage: "/media/projects/ai-grader-cover.jpg",
      caseStudy: {
        problem:
          "Single-model automated graders hallucinate rubric credit and lack transparent visual proof showing educators where marks came from on handwritten scans.",
        answer:
          "Engineered a dual-LLM consensus pipeline (Google Gemini + xAI Grok) grounded strictly to OCR bounding-box coordinates, escalating variance above threshold for human review.",
        architecture: [
          "FastAPI evaluation engine parsing scanned answer scripts and rubric schemas with bounding-box OCR extraction.",
          "Dual-model arbitration comparing Gemini primary evaluations against independent Grok second-opinion scores.",
          "PyMuPDF vector renderer injecting ticks, crosses, and awarded marks directly onto exact page coordinates.",
        ],
        highlights: [
          "Compulsory line-citation grounding eliminates unbacked grading hallucinations.",
          "Automated variance flagging (>15% score delta) routes edge cases to faculty review.",
          "Produces annotated, audit-ready PDF scripts matching manual examiner workflows.",
        ],
        flowSteps: [
          { step: "01", label: "Scan OCR", detail: "Extract lines & bounding coordinates" },
          { step: "02", label: "Arbitrate", detail: "Cross-check Gemini vs Grok scores" },
          { step: "03", label: "Threshold", detail: "Flag variance >15% for faculty" },
          { step: "04", label: "Annotate", detail: "Draw vector marks via PyMuPDF" },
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
      hook: "Enterprise collaborative project operations platform enforcing server-authoritative RBAC policies and optimistic concurrency control.",
      stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL"],
      liveUrl: "https://neo-stats-hackathon.vercel.app",
      githubUrl: "https://github.com/DevanshGupta099/NeoStats-Hackathon",
      coverImage: "/media/projects/canteen-rush-cover.jpg",
      caseStudy: {
        problem:
          "Collaborative engineering trackers frequently leak privilege checks to the client UI and silently overwrite concurrent edits across active project teams.",
        answer:
          "Modeled operational initiatives like precision materials moving through a forge—backed by strict server-side authorization guards and optimistic concurrency versioning.",
        architecture: [
          "Dual-tier authorization layer (Global Role + Project Role) evaluated strictly on the server via pure PolicyService and NestJS Guards.",
          "Versioned mutation contracts preventing lost updates under simultaneous team state transitions.",
          "TypeScript frontend connected to structured operational lifecycle pipelines.",
        ],
        highlights: [
          "Direct API calls bypassing UI permissions deterministically return HTTP 403.",
          "Optimistic concurrency guarantees conflict-safe state transitions.",
          "Shipped live under NeoStats Full-Stack Engineering Hackathon constraints.",
        ],
        flowSteps: [
          { step: "01", label: "Authorize", detail: "NestJS Guard + PolicyService check" },
          { step: "02", label: "Validate", detail: "Verify version tag for concurrency" },
          { step: "03", label: "Transition", detail: "Advance lifecycle stage safely" },
          { step: "04", label: "Audit", detail: "Persist immutable state changes" },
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
      hook: "Governed B2B AI content workspace pairing Groq LPUs with semantic vector search and deterministic brand-voice guardrails.",
      stack: ["Next.js", "TypeScript", "Groq LPUs", "Hugging Face"],
      liveUrl: "https://the-b2-b-saa-s-ai-powered-content-h.vercel.app",
      githubUrl:
        "https://github.com/DevanshGupta099/The-B2B-SaaS-AI-Powered-Content-Hub-Workspace",
      coverImage: "/media/projects/cretech-cover.jpg",
      caseStudy: {
        problem:
          "Generic LLM writing tools produce off-brand B2B copy that drifts from product knowledge bases and slows multi-channel publishing workflows.",
        answer:
          "Created a governed enterprise content OS combining dense semantic retrieval with fast Groq inference and automated brand-voice validation before distribution.",
        architecture: [
          "Next.js App Router + Turbopack workspace built for sub-second collaborative editing.",
          "Semantic vector retrieval powered by Hugging Face embeddings to ground drafts in approved product context.",
          "Groq LPU inference layer delivering high-speed generation and omnichannel content atomization.",
        ],
        highlights: [
          "Sub-second generative completions via Groq Qwen inference.",
          "Deterministic brand-voice guardrail checks prior to channel export.",
          "Omnichannel repurposing from core briefs into multi-format assets.",
        ],
        flowSteps: [
          { step: "01", label: "Retrieve", detail: "Dense vector lookup over brand docs" },
          { step: "02", label: "Generate", detail: "Sub-second drafts on Groq LPUs" },
          { step: "03", label: "Guard", detail: "Enforce tone & compliance constraints" },
          { step: "04", label: "Atomize", detail: "Publish across B2B channels" },
        ],
        outcome: "Live governed B2B AI content orchestration workspace.",
      },
    },
    {
      id: "concourse-campus-fomo",
      slug: "concourse-campus-fomo",
      number: "05",
      role: "Systems & Security Architect",
      awardBadge: "Zero-Trust OS",
      title: "CONCOURSE",
      hook: "Zero-trust campus event OS for CHRIST University with Apache APISIX gateway, Keycloak OIDC, WebGL 3D twin, and rotating HMAC passes.",
      stack: ["TypeScript", "Fastify", "APISIX", "Keycloak", "WebGL"],
      githubUrl: "https://github.com/DevanshGupta099/Campus-FOMO",
      coverImage: "/media/projects/js-projects-cover.jpg",
      caseStudy: {
        problem:
          "Large university fests struggle with static QR screenshot fraud, unauthenticated API surfaces, and poor spatial discovery across campus venues.",
        answer:
          "Engineered a zero-trust event operating system routing ingress through Apache APISIX and Keycloak while rendering a 3D WebGL campus precinct twin and rotating HMAC gate passes.",
        architecture: [
          "Edge security perimeter built on Apache APISIX 3.11 with rate limiting, CORS allowlists, and OIDC Bearer validation via Keycloak 26.1.",
          "Fastify backend independently re-verifying JWT signatures via jose and issuing time-rotating HMAC gate tokens.",
          "Interactive WebGL 3D spatial twin mapped to CHRIST University Central Campus.",
        ],
        highlights: [
          "Defense-in-depth JWT verification across gateway and Fastify application tier.",
          "Anti-replay rotating HMAC gate passes replace forgeable static QR codes.",
          "Compliant with CHRIST University CampusFest handbook rules.",
        ],
        flowSteps: [
          { step: "01", label: "Ingress", detail: "APISIX rate-limit & OIDC check" },
          { step: "02", label: "Verify", detail: "Fastify re-verifies Keycloak JWT" },
          { step: "03", label: "Rotate", detail: "Issue time-bound HMAC gate pass" },
          { step: "04", label: "Explore", detail: "Navigate 3D WebGL campus twin" },
        ],
        outcome: "Enterprise-grade zero-trust event & spatial platform for CHRIST University.",
      },
    },
    {
      id: "drone-vision",
      slug: "drone-vision",
      number: "06",
      role: "Computer Vision Engineer",
      awardBadge: "UG Major Project",
      title: "Drone Vision",
      hook: "Fine-tuned YOLO11s computer-vision pipeline for real-time 1080p aerial object detection with automated frame extraction and auto-labeling.",
      stack: ["Python", "YOLO11s", "Ultralytics", "OpenCV"],
      githubUrl: "https://github.com/DevanshGupta099/Major-Project-UG",
      coverImage: "/media/projects/drone-vision-cover.jpg",
      caseStudy: {
        problem:
          "Standard ground-trained object detectors degrade sharply on oblique aerial drone video, while manual frame-by-frame bounding-box annotation stalls dataset creation.",
        answer:
          "Built a complete end-to-end training and inference pipeline around a custom fine-tuned YOLO11s model tailored to high-definition aerial telemetry streams.",
        architecture: [
          "Video frame-extraction utility sampling training stills cleanly from raw 1080p UAV recordings.",
          "Automated pre-labeling pipeline accelerating dataset annotation before manual refinement.",
          "OpenCV + Ultralytics YOLO11s inference runner tuned for smooth 1080p stream processing.",
        ],
        highlights: [
          "Custom YOLO11s weights trained on aerial obstacle and object perspectives.",
          "Auto-labeling script reduced manual annotation overhead by ~70%.",
          "Sustains 30+ FPS real-time detection on 1080p aerial video feeds.",
        ],
        flowSteps: [
          { step: "01", label: "Extract", detail: "Sample stills from raw 1080p UAV video" },
          { step: "02", label: "Auto-Label", detail: "Pre-annotate aerial bounding boxes" },
          { step: "03", label: "Fine-Tune", detail: "Train custom YOLO11s weights" },
          { step: "04", label: "Detect", detail: "Infer live at 30+ FPS via OpenCV" },
        ],
        outcome: "Undergraduate capstone achieving real-time 1080p aerial detection.",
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
      title: "Drone Vision",
      shortLabel: "YOLO11s UAV",
      badge: "Capstone",
      blurb: "Real-time 1080p aerial object detection pipeline.",
      spineVariant: "vermilion",
      heightScale: 0.9,
      thicknessScale: 0.88,
      href: "/work/drone-vision",
      githubUrl: "https://github.com/DevanshGupta099/Major-Project-UG",
    },
    {
      id: "shelf-contentpilot",
      number: "A1",
      title: "ContentPilot AI",
      shortLabel: "Next.js · pgvector",
      badge: "RAG CMS",
      blurb: "AI-native headless CMS with RAG content assistant and personalization.",
      spineVariant: "ink",
      heightScale: 0.94,
      thicknessScale: 0.98,
      isSideBuild: true,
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
      tools: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C / C++", "PHP"],
      usedIn: [
        "VeritasSupply",
        "AI Answer Script Grader",
        "Forgeline",
        "Drone Vision",
      ],
    },
    {
      number: "01",
      title: "Interface",
      subtitle: "What people touch",
      tools: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "GSAP",
        "Three.js / WebGL",
        "Responsive HTML5",
      ],
      usedIn: [
        "VeritasSupply",
        "Nexus Content OS",
        "CONCOURSE",
        "Sobha Hartland II",
        "Zorvyn",
      ],
    },
    {
      number: "02",
      title: "API & Messaging",
      subtitle: "What answers & streams",
      tools: [
        "FastAPI",
        "Node.js",
        "Express.js",
        "NestJS",
        "Fastify",
        "Apache Kafka",
        "WebSockets",
      ],
      usedIn: [
        "AI Answer Script Grader",
        "Forgeline",
        "CONCOURSE",
        "Canteen Rush",
        "CHRIST Evaluation Lab",
      ],
    },
    {
      number: "03",
      title: "Data & Identity",
      subtitle: "What remembers & guards",
      tools: [
        "PostgreSQL",
        "pgvector",
        "MongoDB",
        "Prisma ORM",
        "Redis",
        "Keycloak",
        "Zitadel",
      ],
      usedIn: [
        "VeritasSupply",
        "ContentPilot AI",
        "CONCOURSE",
        "CHRIST Evaluation Lab",
      ],
    },
    {
      number: "04",
      title: "Applied AI",
      subtitle: "What reasons & extracts",
      tools: [
        "Gemini API",
        "Grok API",
        "Groq LPUs",
        "OpenAI & Claude",
        "RAG Pipelines",
        "PyMuPDF OCR",
      ],
      usedIn: [
        "AI Answer Script Grader",
        "VeritasSupply",
        "Nexus Content OS",
        "ContentPilot AI",
      ],
    },
    {
      number: "05",
      title: "Vision & Gateway",
      subtitle: "What sees & enforces",
      tools: [
        "YOLO11s / YOLOv8",
        "Ultralytics",
        "OpenCV",
        "Apache APISIX",
        "HMAC Tokens",
        "Jest",
      ],
      usedIn: ["Drone Vision", "CONCOURSE", "Forgeline"],
    },
    {
      number: "06",
      title: "Ship",
      subtitle: "What gets it live",
      tools: ["Docker", "Git", "GitHub CI/CD", "Vercel", "Render", "Neon", "Linux CLI"],
      usedIn: [
        "VeritasSupply",
        "Forgeline",
        "Nexus Content OS",
        "Sobha Hartland II",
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
      id: "snap-ai",
      src: "/media/projects/ai-grader-cover.jpg",
      alt: "AI Answer Script Grader coordinate evaluation view",
      caption: "Dual-LLM OCR Annotation",
      rotationDeg: 1.2,
    },
    {
      id: "snap-drone",
      src: "/media/projects/drone-vision-cover.jpg",
      alt: "YOLO11s aerial drone computer vision detection frame",
      caption: "UG Capstone · YOLO11s 1080p",
      rotationDeg: -1.1,
    },
    {
      id: "snap-client",
      src: "/media/projects/supertrust-cover.jpg",
      alt: "Client real estate production showcase preview",
      caption: "Production Client Launches",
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
      projectUrl:
        "https://coursera.org/verify/professional-cert/google-cybersecurity",
      note: "Defensive architecture, SIEM telemetry, Linux & access matrices.",
    },
    {
      id: "receipt-02",
      receiptNumber: "Receipt No. 02",
      rank: "Certified Pro",
      event: "IBM Full Stack Software Developer Certificate",
      organizer: "IBM · Coursera (12-Course Program)",
      projectBuilt: "IBM-FS-PRO",
      projectUrl:
        "https://coursera.org/verify/professional-cert/ibm-full-stack-developer",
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
      organizer: "Custom YOLO11s + OpenCV 1080p Pipeline",
      projectBuilt: "Drone Vision",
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
        "Multi-model LLM pipelines, RAG vector search, OCR coordinate extraction, and YOLO computer vision wired into real products.",
      proof: ["AI Answer Script Grader", "Nexus Content OS", "Drone Vision"],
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
