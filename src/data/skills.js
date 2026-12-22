/**
 * @typedef {Object} SkillGroup
 * @property {string} category
 * @property {string[]} items
 */

/** @type {SkillGroup[]} */
export const skillGroups = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Tailwind CSS', 'Vite', 'D3.js'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    category: 'AI/ML & GenAI',
    items: [
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'Hugging Face Transformers',
      'LangChain',
      'LangGraph',
      'MCP',
      'Stable Diffusion',
      'ControlNet',
      'OpenCV',
      'Pandas',
      'NumPy',
    ],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Qdrant'],
  },
  {
    category: 'DevOps, Cloud & Tools',
    items: ['Docker', 'Kubernetes', 'GCP', 'Git', 'GitHub Actions', 'n8n'],
  },
];
