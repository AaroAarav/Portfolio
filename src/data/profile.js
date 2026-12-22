/**
 * @typedef {Object} ProfileData
 * @property {string} name
 * @property {string} headline
 * @property {string} intro
 * @property {string} statusLine
 * @property {string} location
 * @property {string} resumeFilename
 * @property {{ email: string, github: string, linkedin: string }} contact
 * @property {Array<{ id: string, label: string }>} navSections
 */

/** @type {ProfileData} */
export const profile = {
  name: 'Aarav',
  headline: 'Full-Stack Developer · AI/ML & Generative AI Engineer',
  intro:
    'I build backend systems and AI tools where the model proposes and tested code decides.',
  statusLine: 'B.Tech CSE (Data Science), graduating 2027',
  location: 'Gurugram, India',
  resumeFilename: 'Aarav_Resume.pdf',
  contact: {
    email: 'aarav2005ggn@gmail.com',
    github: 'https://github.com/AaroAarav',
    linkedin: 'https://www.linkedin.com/in/aarav1706',
  },
  navSections: [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],
};
