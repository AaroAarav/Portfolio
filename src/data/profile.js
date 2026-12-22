/**
 * @typedef {Object} ProfileData
 * @property {string} name
 * @property {string} headline
 * @property {string} intro
 * @property {string[]} focusAreas
 * @property {string} location
 * @property {string} statusLine
 * @property {string} resumeFilename
 * @property {{ email: string, github: string, linkedin: string }} contact
 * @property {Array<{ id: string, label: string }>} navSections
 */

/** @type {ProfileData} */
export const profile = {
  name: 'Aarav',
  headline: 'Full-Stack Developer · AI/ML & Generative AI Engineer',
  intro:
    'I build backend systems, AI agents, and full-stack products where the model proposes and tested code decides.',
  focusAreas: [
    'Backend engineering',
    'Agentic AI & MCP',
    'Computer vision',
    'Cloud-native tooling',
  ],
  location: 'Gurugram, India',
  statusLine: 'B.Tech CSE (Data Science), graduating 2027',
  resumeFilename: 'Aarav_Resume.pdf',
  contact: {
    email: 'aarav2005ggn@gmail.com',
    github: 'https://github.com/AaroAarav',
    linkedin: 'https://www.linkedin.com/in/aarav1706',
  },
  navSections: [
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'credentials', label: 'Education' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ],
};
