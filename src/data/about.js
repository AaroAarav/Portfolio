/**
 * @typedef {Object} LeadershipRole
 * @property {string} role
 * @property {string} organization
 * @property {string} period
 * @property {string} [summary]
 *
 * @typedef {Object} AboutData
 * @property {string[]} paragraphs
 * @property {LeadershipRole[]} leadership
 */

/** @type {AboutData} */
export const about = {
  paragraphs: [
    'I study Computer Science (Data Science) at Manipal University Jaipur. Most of what I build sits at the boundary between probabilistic models and deterministic software—putting LLM outputs behind typed schemas, guarding database and network actions with explicit code, and testing systems under real concurrency and latency constraints.',
  ],
  leadership: [
    {
      role: 'Team Lead',
      organization: 'HPE Career Preview Program (CPP-3)',
      period: 'Feb 2026 – Jul 2026',
    },
    {
      role: 'Technical Secretary',
      organization: 'IEEE WIE MUJ',
      period: 'Jun 2025 – May 2026',
      summary: 'Led technical workshops and events for 200+ members and mentored juniors.',
    },
  ],
};
