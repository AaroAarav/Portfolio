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
    'I am a Computer Science (Data Science) undergraduate at Manipal University Jaipur focused on backend engineering, agentic AI, computer vision, and cloud-native tooling.',
    'Most of my work sits at the boundary between probabilistic models and deterministic software—structuring LLM outputs behind typed schemas, guarding database and network operations with explicit rules, and measuring systems under real constraints like latency, memory, and concurrency.',
  ],
  leadership: [
    {
      role: 'Team Lead',
      organization: 'HPE Career Preview Program (CPP-3)',
      period: 'February 2026 – July 2026',
    },
    {
      role: 'Technical Secretary',
      organization: 'IEEE WIE MUJ',
      period: 'June 2025 – May 2026',
      summary: 'Led technical workshops and events for 200+ members and mentored juniors.',
    },
  ],
};
