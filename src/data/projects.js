export const GITHUB_BASE_URL = 'https://github.com/AaroAarav/';

/**
 * Three featured case studies with varied layouts and progressive disclosure:
 * concise summary upfront; full decision, proof, and interactive logic
 * expand smoothly inside "More details".
 */
export const caseStudies = [
  {
    id: 'roombot',
    index: '01',
    title: 'RoomBot',
    repo: 'RoomBot',
    layout: 'split',
    stack: 'React, Tailwind CSS, FastAPI, SQLite, Pydantic, Whisper',
    problem: 'Booking meeting rooms quickly by voice, and freeing rooms nobody shows up to.',
    highlights: [
      'Hindi, Hinglish, and English voice kiosk where the LLM only extracts a validated Pydantic Intent.',
      'Per-room asyncio locking against double bookings, no-show auto-release, Telegram alerts, and .ics invites.',
    ],
    decision:
      'The LLM never touches calendar state or cancellations. Pure Python validates IST working hours (09:00–19:00), checks room capacity, ranks at most two conflict alternatives, re-checks availability inside a per-room asyncio.Lock in confirm_booking(), and verifies 4-digit cancel PINs.',
    proof:
      '32 pytest tests covering time parsing, conflict ranking, API flows, and concurrent confirm races (test_race_condition.py), plus a 40-phrase Hindi/Hinglish/English eval set and live deployment.',
    fsmStates: ['PROPOSED', 'CONFIRMED', 'AWAITING_CHECKIN', 'RELEASED'],
    screenshot: 'screenshots/roombot.webp',
    screenshotAlt:
      'RoomBot voice kiosk interface showing Huddle A availability and today schedule timeline',
    moreLabel: 'More details',
    links: {
      github: 'https://github.com/AaroAarav/RoomBot',
      live: 'https://roombot-bnw3.onrender.com/',
      video: 'https://drive.google.com/file/d/1ZzC1A96cNXgyrZCzYaiwi4ALYWA2tj60/view',
    },
  },
  {
    id: 'pingpulse',
    index: '02',
    title: 'PingPulse',
    repo: 'PingPulse',
    layout: 'wide-media',
    stack: 'MongoDB, Express, React, Node.js, Tailwind CSS, Recharts, Docker',
    problem: 'Self-hosted uptime and latency monitoring for HTTP APIs without SaaS or Redis queues.',
    highlights: [
      'Scheduled HTTP checks with 10s deadline, single retry, latency charts, JWT auth, and 30-day MongoDB TTL.',
      'SSRF net.BlockList guard on create, update, and manual redirect hops, backed by 110 automated tests and CI.',
    ],
    decision:
      'Disabled automatic redirects in axios (maxRedirects: 0) and enforced a net.BlockList + DNS lookup SSRF guard on every manual hop (up to 5). Scheduled checks with one master node-cron tick querying MongoDB nextCheckAt instead of managing a separate Redis job queue.',
    proof:
      '110 Jest + Supertest + mongodb-memory-server + nock tests across 8 suites at 91.5% statement coverage, verified on every push by GitHub Actions CI (tests, client build, and docker compose build).',
    ssrfSteps: [
      { step: 'URL parsed', detail: 'http/https only, credentials stripped, allowPrivateTargets=false in prod' },
      { step: 'DNS + BlockList', detail: 'dns.lookup({ all: true }) checked against IPv4/IPv6 private, loopback & 169.254.0.0/16' },
      { step: 'Manual hops (<= 5)', detail: 'axios maxRedirects: 0; every 3xx Location re-validated before socket request' },
    ],
    screenshot: 'screenshots/pingpulse.webp',
    screenshotAlt:
      'PingPulse uptime monitoring dashboard displaying active monitors, 24-hour uptime percentages, and failing endpoint callouts',
    moreLabel: 'More details',
    links: {
      github: 'https://github.com/AaroAarav/PingPulse',
      video: 'https://drive.google.com/file/d/1vs1ClXM2yT-29EaZ-yo-ReRFxxyFlI2m/view',
    },
  },
  {
    id: 'postgres-mcp-auditor',
    index: '03',
    title: 'Postgres MCP Auditor',
    repo: 'Postgres-MCP-for-Auditing',
    layout: 'protocol-trace',
    stack: 'Python, FastMCP, PostgreSQL, psycopg3, Docker',
    problem:
      'Letting an MCP client diagnose slow queries, locks, and bloat without unchecked write access.',
    highlights: [
      '35 FastMCP tools across slow queries, lock trees, index health, YAML workflows, and session control.',
      'State-changing tools default to confirm=False dry runs, block self-PID kills, and write to mcp_audit_log.',
    ],
    decision:
      'Every mutating tool (vacuum_table, analyze_table, reindex_index, cancel_query, terminate_session) returns a dry-run warning first and requires a second explicit call with confirm=True. Dynamic SQL is restricted to SELECT/WITH inside a read-only transaction.',
    proof:
      '35 registered FastMCP tools with startup PostgreSQL version, pg_stat_statements, and role checks, packaged for instant runs via uvx pg-auditor and Docker.',
    trace: {
      proposedCall: 'vacuum_table(table_name="orders", full=True)',
      dryRunGate:
        'DRY RUN: VACUUM FULL orders; locks table exclusively. Re-call with confirm=True to proceed.',
      confirmedCall: 'vacuum_table(table_name="orders", full=True, confirm=True)',
      verifiedLog:
        'EXECUTED (142.8ms) -> INSERT INTO mcp_audit_log (db_user, tool_name, status, duration_ms)',
    },
    moreLabel: 'More details',
    links: {
      github: 'https://github.com/AaroAarav/Postgres-MCP-for-Auditing',
    },
  },
];

/**
 * Compact text list of all other projects.
 * WildCareAI2 keeps its 90.4% mAP@50 metric and ISDS-2026 paper visible.
 */
export const otherProjects = [
  {
    repo: 'WildCareAI2',
    title: 'WildCareAI2',
    summary:
      'African wildlife object detection (YOLOv8, Faster R-CNN, EfficientDet, DETR); YOLOv8m reached 90.4% mAP@50 on the test set.',
    note:
      'Paper: "Benchmarking Modern Object Detectors for Conservation of African Wildlife", presented at ISDS-2026.',
  },
  {
    repo: 'Flow-Anomaly-Detection',
    title: 'Flow-Anomaly-Detection',
    summary:
      '15 lightweight anomaly detectors behind one C interface measuring F1, latency, and peak RAM, with Optuna tuning and a Python GUI (Team Lead, HPE CPP).',
  },
  {
    repo: 'autonomous-analyst',
    title: 'autonomous-analyst',
    summary:
      'Local camera feed to searchable events: YOLO + CLIP embeddings in Qdrant, LangGraph agent with Ollama vision models, PostgreSQL telemetry, and Streamlit.',
  },
  {
    repo: 'MCP-API',
    title: 'MCP-API',
    summary:
      'PostgreSQL SRE MCP server: FastMCP client layer over a FastAPI service with hardcoded SQL.',
  },
  {
    repo: 'InteriorDesigner',
    title: 'InteriorDesigner',
    summary:
      'Room redesign pipeline using Stable Diffusion 1.5 and ControlNet (Canny and depth).',
  },
  {
    repo: 'MarathonNexus',
    title: 'MarathonNexus',
    summary:
      'Collaborative event management platform built with React, FastAPI, PostgreSQL, Redis, Celery, and Nginx.',
  },
  {
    repo: 'social-media-visualizer',
    title: 'social-media-visualizer',
    summary: 'MERN and D3.js graph visualisation with BFS and Socket.IO.',
  },
  {
    repo: 'ModernWIE',
    title: 'ModernWIE',
    summary: 'IEEE WIE MUJ website built in React.',
    demoUrl: 'https://modern-wie.vercel.app',
  },
];
