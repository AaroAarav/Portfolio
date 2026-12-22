/**
 * Four plain lines of technical skills (no badges or progress bars).
 *
 * @typedef {Object} SkillLine
 * @property {string} label
 * @property {string} items
 */

/** @type {SkillLine[]} */
export const skillLines = [
  {
    label: 'Languages',
    items: 'Python, JavaScript, Java, C, C++, SQL',
  },
  {
    label: 'Web & Data',
    items: 'React, Tailwind CSS, FastAPI, Node.js, Express, PostgreSQL, MongoDB, SQLite, Qdrant',
  },
  {
    label: 'AI & Agents',
    items:
      'PyTorch, LangGraph, LangChain, MCP, Hugging Face Transformers, YOLOv8, Stable Diffusion, ControlNet',
  },
  {
    label: 'Infrastructure',
    items: 'Docker, Kubernetes, GCP, Git, GitHub Actions, n8n',
  },
];
