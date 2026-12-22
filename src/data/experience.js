/**
 * @typedef {Object} ExperienceEntry
 * @property {string} id
 * @property {string} role
 * @property {string} organization
 * @property {string} location
 * @property {string} period
 * @property {string[]} highlights
 */

/** @type {ExperienceEntry[]} */
export const experience = [
  {
    id: 'opstree-global',
    role: 'Software Intern',
    organization: 'OpsTree Global',
    location: 'Noida',
    period: 'May 2026 – July 2026',
    highlights: [
      'Built the Analysis Engine microservice for a 4-service GTM Intelligence Platform: deterministic prospect scoring from technology stack, hiring, funding, compliance, and growth signals.',
      'Built an AI rescoring pipeline combining web search with LLM reasoning to produce evidence-backed recommendations.',
      'Built a PostgreSQL SRE MCP server (FastMCP, FastAPI) with hardcoded SQL, role-based access control, audit logging, caching, and connection pooling.',
      'Automated n8n workflows integrating LLMs, APIs, and enterprise services.',
    ],
  },
  {
    id: 'ericsson-india',
    role: 'DevOps Intern',
    organization: 'Ericsson India',
    location: 'Noida',
    period: 'June 2025 – August 2025',
    highlights: [
      'Trained in Docker and Kubernetes; used kubectl to scale, monitor, and troubleshoot deployments.',
      'Worked on KubeScope (Kubernetes, Docker, Python), which reports CPU, RAM, disk, and container resource usage.',
    ],
  },
];
