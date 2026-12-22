/**
 * @typedef {'AI & Agents' | 'Full Stack' | 'Backend & Systems'} ProjectFilterCategory
 *
 * @typedef {Object} FeaturedProject
 * @property {string} id
 * @property {string} title
 * @property {string} repo
 * @property {string} categoryLabel
 * @property {ProjectFilterCategory[]} filterCategories
 * @property {string} problem
 * @property {string[]} highlights
 * @property {string[]} tech
 * @property {string} [liveUrl]
 * @property {string} [videoUrl]
 * @property {string} [screenshot]
 * @property {string} [screenshotAlt]
 * @property {string} [roleBadge]
 * @property {string} [paperNote]
 *
 * @typedef {Object} CompactProject
 * @property {string} repo
 * @property {string} description
 * @property {string} [tag]
 * @property {string} [demoUrl]
 */

export const GITHUB_BASE_URL = 'https://github.com/AaroAarav/';

/** @type {Array<'All' | ProjectFilterCategory>} */
export const PROJECT_FILTERS = ['All', 'AI & Agents', 'Full Stack', 'Backend & Systems'];

/** @type {FeaturedProject[]} */
export const featuredProjects = [
  {
    id: 'roombot',
    title: 'RoomBot',
    repo: 'RoomBot',
    categoryLabel: 'Generative AI · Full Stack',
    filterCategories: ['AI & Agents', 'Full Stack'],
    problem: 'Booking meeting rooms quickly, and freeing rooms nobody shows up to.',
    highlights: [
      'Voice booking in Hindi, Hinglish, and English. The LLM only extracts a validated intent; plain Python enforces the booking rules.',
      'Per-room locking against double bookings (with a race-condition test), auto-release of no-shows, Telegram alerts, and .ics calendar invites.',
    ],
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'SQLite', 'Pydantic', 'Whisper'],
    liveUrl: 'https://roombot-bnw3.onrender.com/',
    videoUrl: 'https://drive.google.com/file/d/1ZzC1A96cNXgyrZCzYaiwi4ALYWA2tj60/view',
    screenshot: 'screenshots/roombot.webp',
    screenshotAlt: 'RoomBot voice kiosk interface showing live room availability and daily schedule timeline',
  },
  {
    id: 'pingpulse',
    title: 'PingPulse',
    repo: 'PingPulse',
    categoryLabel: 'Full Stack · Backend · DevOps',
    filterCategories: ['Full Stack', 'Backend & Systems'],
    problem: 'Self-hosted uptime and latency monitoring for sites and APIs.',
    highlights: [
      'Scheduled checks with timeout and retry, latency history charts, JWT auth, and 30-day TTL retention.',
      'SSRF guard, backend test suite, and GitHub Actions CI that also builds the Docker setup.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'Recharts', 'Docker'],
    videoUrl: 'https://drive.google.com/file/d/1vs1ClXM2yT-29EaZ-yo-ReRFxxyFlI2m/view',
    screenshot: 'screenshots/pingpulse.webp',
    screenshotAlt: 'PingPulse uptime monitoring dashboard displaying active monitors, 24-hour uptime percentages, and status filters',
  },
  {
    id: 'postgres-dba-auditor',
    title: 'PostgreSQL DBA Auditor MCP',
    repo: 'Postgres-MCP-for-Auditing',
    categoryLabel: 'Agentic AI · Developer Tools',
    filterCategories: ['AI & Agents', 'Backend & Systems'],
    problem: 'Letting an MCP client diagnose and maintain a PostgreSQL database with guardrails.',
    highlights: [
      '35 tools for slow queries, locks, bloat, and index analysis.',
      'State-changing actions default to a dry run, require explicit confirmation, and are audit-logged.',
    ],
    tech: ['Python', 'FastMCP', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'anomaly-detection-benchmark',
    title: 'Anomaly Detection Benchmark, HPE CPP',
    repo: 'Flow-Anomaly-Detection',
    categoryLabel: 'Systems · ML',
    filterCategories: ['Backend & Systems', 'AI & Agents'],
    roleBadge: 'Team Lead',
    problem: 'Comparing lightweight anomaly detectors on network flow and time-series data.',
    highlights: [
      '15 algorithms behind one C interface, reporting F1, latency, and peak RAM.',
      'Optuna hyperparameter tuning paired with a Python GUI for running and inspecting benchmarks.',
    ],
    tech: ['C', 'Python', 'Optuna', 'Make'],
  },
  {
    id: 'wildcareai2',
    title: 'WildCareAI2',
    repo: 'WildCareAI2',
    categoryLabel: 'Computer Vision · Research',
    filterCategories: ['AI & Agents'],
    problem: 'Detecting African wildlife (buffalo, elephant, rhino, zebra).',
    highlights: [
      'Data preparation pipeline plus training and evaluation of YOLOv8, Faster R-CNN, EfficientDet, and DETR.',
      'Best result: YOLOv8m reaching 90.4% mAP@50 on the test set.',
    ],
    paperNote:
      'Paper: "Benchmarking Modern Object Detectors for Conservation of African Wildlife" — presented at ISDS-2026.',
    tech: ['Python', 'PyTorch', 'YOLOv8'],
  },
  {
    id: 'autonomous-analyst',
    title: 'Autonomous Analyst Command Center',
    repo: 'autonomous-analyst',
    categoryLabel: 'Agentic AI · Computer Vision',
    filterCategories: ['AI & Agents', 'Backend & Systems'],
    problem: 'Turning a camera feed into searchable events and risk assessments using local models.',
    highlights: [
      'YOLO object detection paired with CLIP embeddings stored in Qdrant for semantic event search.',
      'LangGraph agent with local Ollama vision models, PostgreSQL telemetry, and a Streamlit UI.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Ollama',
      'YOLO',
      'CLIP',
      'Qdrant',
      'PostgreSQL',
      'Docker',
      'Streamlit',
    ],
  },
];

/** @type {CompactProject[]} */
export const moreWork = [
  {
    repo: 'MCP-API',
    description:
      'PostgreSQL SRE MCP server; FastMCP client layer over a FastAPI service with hardcoded SQL.',
  },
  {
    repo: 'InteriorDesigner',
    description: 'Room redesign with Stable Diffusion 1.5 and ControlNet (Canny and depth).',
  },
  {
    repo: 'MarathonNexus',
    tag: 'Collaborative',
    description: 'Event management platform (React, FastAPI, PostgreSQL, Redis, Celery, Nginx).',
  },
  {
    repo: 'social-media-visualizer',
    description: 'MERN and D3.js graph visualisation with BFS and Socket.IO.',
  },
  {
    repo: 'ModernWIE',
    description: 'IEEE WIE MUJ website (React).',
    demoUrl: 'https://modern-wie.vercel.app',
  },
];
