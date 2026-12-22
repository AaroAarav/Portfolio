export const GITHUB_BASE_URL = 'https://github.com/AaroAarav/';

/**
 * Three featured case studies. Each defines a distinct layout tailored
 * to its content:
 *   - 'split': asymmetric narrative + kiosk screenshot & FSM strip
 *   - 'wide-media': wide dashboard screenshot above 2-column narrative
 *   - 'protocol-trace': narrative paired with dry-run -> confirm -> audit trace
 */
export const caseStudies = [
  {
    id: 'roombot',
    index: '01',
    title: 'RoomBot',
    repo: 'RoomBot',
    layout: 'split',
    stack: 'React, Tailwind CSS, FastAPI, SQLite, Pydantic, Whisper',
    problem:
      'Booking a meeting room from a corridor takes too many calendar taps, and ghost bookings leave rooms blocked when nobody shows up.',
    decision:
      'The LLM only emits a Pydantic Intent JSON (with one automatic repair retry). Pure Python validates IST working hours, checks capacity, ranks at most two conflict alternatives, guards confirm_booking() with a per-room asyncio.Lock re-check, and verifies 4-digit cancel PINs.',
    proof:
      '32 pytest tests covering time parsing, conflict ranking, API flows, and concurrent confirm races (test_race_condition.py), plus a 40-phrase Hindi/Hinglish/English eval set and live deployment.',
    fsmStates: ['PROPOSED', 'CONFIRMED', 'AWAITING_CHECKIN', 'RELEASED'],
    screenshot: 'screenshots/roombot.webp',
    screenshotAlt:
      'RoomBot voice kiosk interface showing Huddle A availability and today schedule timeline',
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
    problem:
      'Self-hosted uptime and latency monitoring for HTTP APIs without external SaaS or extra queue infrastructure.',
    decision:
      'Disabled automatic redirects in axios (maxRedirects: 0) and enforced a net.BlockList + DNS lookup SSRF guard on create, update, and every manual redirect hop (up to 5). Scheduled checks with a single node-cron master tick over MongoDB nextCheckAt and a 30-day TTL index instead of a Redis worker queue.',
    proof:
      '110 Jest + Supertest + mongodb-memory-server + nock tests across 8 suites at 91.5% statement coverage, verified on every push by GitHub Actions CI (tests, client build, and docker compose build).',
    screenshot: 'screenshots/pingpulse.webp',
    screenshotAlt:
      'PingPulse uptime monitoring dashboard displaying active monitors, 24-hour uptime percentages, and failing endpoint callouts',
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
      'Letting an MCP client such as Claude diagnose slow queries, lock trees, and table bloat without handing it unchecked destructive SQL.',
    decision:
      'Every state-changing tool (vacuum_table, analyze_table, reindex_index, cancel_query, terminate_session) defaults to confirm=False and returns a dry-run warning first. Execution requires a second explicit call with confirm=True, blocks self-PID termination, and records every call to mcp_audit_log; dynamic SQL is locked to SELECT/WITH in a read-only transaction.',
    proof:
      '35 FastMCP tools across diagnostics, index health, YAML workflows, maintenance, and session control, with startup pg_stat_statements/role verification and uvx + Docker packaging.',
    trace: {
      proposedCall: 'vacuum_table(table_name="orders", full=True)',
      dryRunGate:
        'DRY RUN: VACUUM FULL orders; locks table exclusively. Re-call with confirm=True.',
      confirmedCall: 'vacuum_table(table_name="orders", full=True, confirm=True)',
      verifiedLog:
        'EXECUTED -> INSERT INTO mcp_audit_log (db_user, tool_name, status, duration_ms)',
    },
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
