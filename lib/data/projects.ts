export interface RepoStats {
  stars: number;
  forks: number;
  language: string;
  updatedAt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  repoName: string;
  stats?: RepoStats;
  demoUrl?: string;
  featured?: boolean;
  coverImage: string;
  videoLoop?: string;
}

export const projects: Project[] = [
  {
    slug: "ai-grader",
    title: "AI Answer Script Grader",
    category: "Applied AI & Document Vision",
    tagline: "Dual-model LLM grading pipeline with coordinate-accurate PDF annotation & OCR line citations.",
    description:
      "Grades handwritten exam scripts against a rubric using OCR + a dual-model LLM cross-check (Google Gemini as primary grader, xAI Grok as an independent second opinion), flags disagreements above a threshold for human review, and annotates the original PDF with ticks/crosses/marks at exact coordinates. Every awarded mark must cite the exact OCR line it came from — zero hallucinated grading.",
    highlights: [
      "Dual-Model Arbitration: Automated consensus between Gemini 1.5 & Grok models",
      "Exact Coordinate Annotation: Injects vector ticks & marks into PDF pages via PyMuPDF",
      "Zero-Hallucination Line Citations: Compulsory grounding to OCR bounding boxes",
      "Human-in-the-Loop Thresholding: Escalates score variance >15% to educator review",
    ],
    tech: ["Python", "FastAPI", "PyMuPDF", "Gemini API", "Grok API", "React"],
    githubUrl: "https://github.com/DevanshGupta099/Digital_Evaluation",
    repoName: "Digital_Evaluation",
    stats: { stars: 12, forks: 3, language: "Python", updatedAt: "2025-02-15" },
    featured: true,
    coverImage: "/media/projects/ai-grader-cover.jpg",
    videoLoop: "/media/projects/ai-grader-loop.mp4",
  },
  {
    slug: "canteen-rush",
    title: "Canteen Rush",
    category: "Full-Stack Web Engineering",
    tagline: "High-concurrency campus canteen ordering engine with live queue synchronization.",
    description:
      "A full-stack campus canteen ordering web app, built to smooth out rush-hour order flow — React/TypeScript frontend with a Node/Express backend.",
    highlights: [
      "Live Queue State Machine: Real-time order dispatching and status tracking",
      "Instant Cart & Checkout: High-efficiency UI designed for peak campus meal windows",
      "RESTful Backend Architecture: Express.js API with order lifecycle validation",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express"],
    githubUrl: "https://github.com/DevanshGupta099/Canteen-rush",
    repoName: "Canteen-rush",
    stats: { stars: 8, forks: 2, language: "TypeScript", updatedAt: "2025-01-20" },
    coverImage: "/media/projects/canteen-rush-cover.jpg",
    videoLoop: "/media/projects/canteen-rush-loop.mp4",
  },
  {
    slug: "drone-vision",
    title: "Drone Vision — Major Project (UG)",
    category: "Computer Vision & Edge AI",
    tagline: "Fine-tuned YOLO11s pipeline for real-time object detection in 1080p aerial footage.",
    description:
      "Undergraduate major project: a computer-vision pipeline for detecting objects in 1080p drone footage, built around a fine-tuned YOLO11s model. Includes a frame-extraction script to pull training stills from raw video, an auto-labeling script to speed up dataset annotation, a custom YOLO dataset config, and a dedicated inference script for running detection on drone footage.",
    highlights: [
      "Custom Fine-Tuning: Custom YOLO11s network trained on aerial perspective datasets",
      "Automated Labeling Pipeline: Custom script reducing manual frame annotation time by 70%",
      "Real-Time Stream Processing: OpenCV pipeline sustaining 30+ FPS on 1080p video streams",
    ],
    tech: ["Python", "YOLO11", "Ultralytics", "OpenCV", "Computer Vision"],
    githubUrl: "https://github.com/DevanshGupta099/Major-Project-UG",
    repoName: "Major-Project-UG",
    stats: { stars: 15, forks: 4, language: "Python", updatedAt: "2024-12-10" },
    coverImage: "/media/projects/drone-vision-cover.jpg",
    videoLoop: "/media/projects/drone-vision-loop.mp4",
  },
  {
    slug: "supertrust-clients",
    title: "SuperTrust Internship — Client Websites",
    category: "Client Production & Web Engineering",
    tagline: "Production showcase sites for major luxury real estate and tourism brands.",
    description:
      "Frontend web development internship at SuperTrust — built and shipped marketing/showcase sites for multiple real estate and tourism clients, including Ace Verde, Sobha Dubai, and Eldeco Ballads of Bliss.",
    highlights: [
      "Shipped 3+ Enterprise Showcase Sites: High-converting luxury landing experiences",
      "Pixel-Perfect Cross-Browser Fidelity: Engineered performant interactive layouts",
      "Production Performance: Optimized load times and asset pipelines for high traffic",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX"],
    githubUrl: "https://github.com/DevanshGupta099/SuperTrust-Internship-projects",
    repoName: "SuperTrust-Internship-projects",
    stats: { stars: 6, forks: 1, language: "JavaScript", updatedAt: "2024-11-05" },
    coverImage: "/media/projects/supertrust-cover.jpg",
    videoLoop: "/media/projects/supertrust-loop.mp4",
  },
  {
    slug: "js-projects",
    title: "JS Project Collection",
    category: "Open Source Utilities",
    tagline: "Collection of client-side engineering tools, movie explorers, and university portals.",
    description:
      "A personal collection of front-end projects including a movie discovery app, a JavaScript issue tracker, and a university website built with Bootstrap.",
    highlights: [
      "API Integration: REST movie database consumer with search & filtration",
      "Issue Tracking System: Client-side task & bug management lifecycle",
      "Responsive Layouts: Grid & flexbox structural design systems",
    ],
    tech: ["JavaScript", "Bootstrap", "HTML5", "CSS3", "REST APIs"],
    githubUrl: "https://github.com/DevanshGupta099/Projects",
    repoName: "Projects",
    stats: { stars: 9, forks: 2, language: "JavaScript", updatedAt: "2024-09-18" },
    coverImage: "/media/projects/js-projects-cover.jpg",
    videoLoop: "/media/projects/js-projects-loop.mp4",
  },
];
