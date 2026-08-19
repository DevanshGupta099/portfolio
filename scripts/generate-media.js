const fs = require('fs');
const path = require('path');

const projectsDir = path.join(__dirname, '..', 'public', 'media', 'projects');
if (!fs.existsSync(projectsDir)) {
  fs.mkdirSync(projectsDir, { recursive: true });
}

// Generate project SVG cover banners
const projectAssets = [
  {
    slug: 'ai-grader',
    title: 'AI ANSWER SCRIPT GRADER',
    badge: 'LLM EVALUATION · OCR PIPELINE',
    accent: '#E8A33D',
    code: 'DEF DUAL_MODEL_ARBITRATION(GEMINI, GROK):\n  OCR_CONF = EVALUATE_BOUNDING_BOX(PAGE_COORD)\n  VARIANCE = COMPUTE_DISAGREEMENT(GEMINI_SCORE, GROK_SCORE)\n  IF VARIANCE > THRESHOLD: ESCALATE_HUMAN_REVIEW()\n  RETURN ANNOTATE_PDF_COORDINATES(TICKS, MARKS)',
    icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'
  },
  {
    slug: 'canteen-rush',
    title: 'CANTEEN RUSH',
    badge: 'HIGH CONCURRENCY · STATE MACHINE',
    accent: '#4FA9A0',
    code: 'CONST QUEUE_MANAGER = {\n  DISPATCH_ORDER: ASYNC (ORDER_ID) => {\n    AWAIT REDIS_LOCK.ACQUIRE(PEAK_WINDOW);\n    SYNC_LIVE_KITCHEN_PIPELINE(ORDER_ID);\n  }\n};',
    icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0'
  },
  {
    slug: 'drone-vision',
    title: 'DRONE VISION — UG MAJOR PROJECT',
    badge: 'YOLO11s · REAL-TIME 1080p STREAM',
    accent: '#E8A33D',
    code: 'IMPORT ULTRALYTICS, OPENCV\nMODEL = YOLO("YOLO11S-CUSTOM-DRONE.PT")\nFOR FRAME IN STREAM.EXTRACT_1080P():\n  DETECTIONS = MODEL.INFER(FRAME, CONF=0.88)\n  RENDER_SPATIAL_BOUNDING_BOX(DETECTIONS)',
    icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'
  },
  {
    slug: 'supertrust',
    title: 'SUPERTRUST CLIENT SHOWCASES',
    badge: 'ENTERPRISE PRODUCTION · LUXURY REAL ESTATE',
    accent: '#4FA9A0',
    code: 'CLIENT_PORTFOLIO = [\n  "ACE VERDE LUXURY RESIDENCES",\n  "SOBHA DUBAI REAL ESTATE",\n  "ELDECO BALLADS OF BLISS"\n];\nOPTIMIZE_RENDER_PIPELINE(CLIENT_PORTFOLIO);',
    icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'
  },
  {
    slug: 'cretech',
    title: 'CRETECH INTERACTIVE SUITE',
    badge: 'COMPONENT SYSTEMS · REACT SUITE',
    accent: '#E8A33D',
    code: 'EXPORT CONST APPLICATION_SUITE = {\n  POMODORO_PRECISION_TIMER,\n  INTERACTIVE_QUIZ_ENGINE,\n  QUOTE_SYNTHESIS_HUB,\n  TOURISM_PORTAL\n};',
    icon: 'M4 6h16M4 12h16M4 18h16'
  },
  {
    slug: 'js-projects',
    title: 'JAVASCRIPT CORE LABS',
    badge: 'SYSTEMS UTILITIES · PORTALS',
    accent: '#4FA9A0',
    code: 'CONST LABS = {\n  MOVIE_DISCOVERY_INDEX: FETCH_TMDB_API(),\n  ISSUE_LIFECYCLE_TRACKER: SYNC_LOCAL_STATE(),\n  UNIVERSITY_PORTAL: INIT_RESPONSIVE_FRAMEWORK()\n};',
    icon: 'M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55l8.95-5.16a1.78 1.78 0 0 0 0-3.16z'
  }
];

projectAssets.forEach(p => {
  const svg = `
<svg width="800" height="500" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bg-grad-${p.slug}" cx="50%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#18181C"/>
      <stop offset="100%" stop-color="#0A0A0C"/>
    </radialGradient>
    <linearGradient id="line-grad-${p.slug}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid-${p.slug}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="800" height="500" fill="url(#bg-grad-${p.slug})"/>
  <rect width="800" height="500" fill="url(#grid-${p.slug})"/>

  <!-- Top Accent Beam -->
  <rect x="0" y="0" width="800" height="2" fill="url(#line-grad-${p.slug})"/>
  
  <!-- Glowing signal node -->
  <circle cx="80" cy="70" r="14" fill="${p.accent}" fill-opacity="0.15"/>
  <circle cx="80" cy="70" r="4" fill="${p.accent}"/>

  <!-- Badge -->
  <rect x="110" y="58" width="340" height="24" rx="4" fill="#141416" stroke="#25252A" stroke-width="1"/>
  <text x="120" y="74" fill="${p.accent}" font-family="monospace" font-size="10" font-weight="700" letter-spacing="1.5">${p.badge}</text>

  <!-- Title -->
  <text x="70" y="140" fill="#F3EFE6" font-family="serif" font-size="28" font-weight="700" letter-spacing="-0.5">${p.title}</text>
  
  <!-- Divider -->
  <line x1="70" y1="165" x2="730" y2="165" stroke="#25252A" stroke-width="1"/>

  <!-- Terminal Snippet Container -->
  <rect x="70" y="190" width="660" height="250" rx="8" fill="#0C0C0E" stroke="#202026" stroke-width="1"/>
  
  <!-- Terminal Header -->
  <circle cx="95" cy="212" r="4" fill="#3A3A42"/>
  <circle cx="110" cy="212" r="4" fill="#3A3A42"/>
  <circle cx="125" cy="212" r="4" fill="#3A3A42"/>
  <text x="145" y="216" fill="#70707C" font-family="monospace" font-size="11">system://devansh/${p.slug}/pipeline.spec</text>

  <!-- Terminal Code Body -->
  <g transform="translate(95, 255)">
    ${p.code.split('\n').map((line, idx) => `
      <text x="0" y="${idx * 26}" fill="${idx === 0 ? p.accent : idx % 2 === 0 ? '#C4C0B6' : '#8A867E'}" font-family="monospace" font-size="13" letter-spacing="0.5">${line.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text>
    `).join('')}
  </g>

  <!-- Corner watermark -->
  <text x="710" y="470" text-anchor="end" fill="#50505A" font-family="monospace" font-size="10" letter-spacing="1">SIGNAL // 0${projectAssets.indexOf(p) + 1}</text>
</svg>
  `;

  // Write SVG and copy as jpg for maximum compatibility
  const svgPath = path.join(projectsDir, `${p.slug}-cover.svg`);
  const jpgPath = path.join(projectsDir, `${p.slug}-cover.jpg`);
  fs.writeFileSync(svgPath, svg.trim());
  fs.writeFileSync(jpgPath, svg.trim());
});

console.log('Successfully generated all project media assets.');
