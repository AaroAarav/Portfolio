/**
 * @typedef {Object} EducationEntry
 * @property {string} institution
 * @property {string} degree
 * @property {string} period
 * @property {string} metric
 *
 * @typedef {Object} CertificationEntry
 * @property {string} title
 * @property {string} issuer
 * @property {string} [status]
 */

/** @type {EducationEntry[]} */
export const education = [
  {
    institution: 'Manipal University Jaipur',
    degree: 'B.Tech Computer Science (Data Science) Hons.',
    period: 'August 2023 – May 2027',
    metric: 'CGPA 9.33',
  },
  {
    institution: 'Delhi Public School',
    degree: 'CBSE Class 12',
    period: '2023',
    metric: '93.6%',
  },
];

/** @type {CertificationEntry[]} */
export const certifications = [
  {
    title: 'Salesforce (CSX) Track',
    issuer: 'PwC Launchpad Program, 2026',
  },
  {
    title: 'Introduction to Operating Systems; Programming in Java',
    issuer: 'NPTEL',
  },
  {
    title: 'Python for AI, ML & Deep Learning; Python for Data Science',
    issuer: 'IIT Kanpur',
  },
  {
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google Cloud',
    status: 'In progress',
  },
];
