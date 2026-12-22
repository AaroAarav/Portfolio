import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  GITHUB_BASE_URL,
  PROJECT_FILTERS,
  featuredProjects,
  moreWork,
} from '../data/projects';
import { profile } from '../data/profile';
import { GitHubIcon } from './Icons';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { Section, SectionHeader } from './Section';

/** Projects shown as large, wide cards (they have real screenshots). */
const FEATURE_IDS = ['roombot', 'pingpulse'];

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const availableFilters = useMemo(() => {
    return PROJECT_FILTERS.filter((filter) => {
      if (filter === 'All') return featuredProjects.length > 0;
      return featuredProjects.some((project) => project.filterCategories.includes(filter));
    });
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedFilter === 'All') return featuredProjects;
    return featuredProjects.filter((project) =>
      project.filterCategories.includes(selectedFilter)
    );
  }, [selectedFilter]);

  const features = visibleProjects.filter((p) => FEATURE_IDS.includes(p.id));
  const compact = visibleProjects.filter((p) => !FEATURE_IDS.includes(p.id));

  return (
    <Section id="projects" tone="alt">
      <SectionHeader
        id="projects"
        title="Projects"
        description="Selected systems, agents, and research code—each linked directly to its repository."
      >
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex shrink-0 flex-wrap gap-2"
        >
          {availableFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={selectedFilter === filter}
              onClick={() => setSelectedFilter(filter)}
              className="filter-btn"
            >
              {filter}
            </button>
          ))}
        </div>
      </SectionHeader>

      <p className="sr-only" aria-live="polite">
        {`Showing ${visibleProjects.length} project${visibleProjects.length === 1 ? '' : 's'}`}
      </p>

      {features.length > 0 && (
        <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
          {features.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} variant="feature" flip={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      )}

      {compact.length > 0 && (
        <div className={`${features.length ? 'mt-4 sm:mt-6' : 'mt-6 sm:mt-8'} grid gap-4 sm:gap-6 md:grid-cols-2`}>
          {compact.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.04, 0.12)} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Compact "More work" list */}
      <Reveal className="mt-9 md:mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="eyebrow">More work</h3>
          <span className="meta">Additional repositories</span>
        </div>

        <ul className="card mt-3 divide-y" style={{ borderColor: 'var(--border)' }}>
          {moreWork.map((item) => (
            <li
              key={item.repo}
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`${GITHUB_BASE_URL}${item.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-2 inline-flex min-h-11 items-center py-1 font-mono text-[0.9375rem] font-semibold underline decoration-transparent underline-offset-4 hover:decoration-current"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.repo}
                  </a>
                  {item.tag && <span className="chip">{item.tag}</span>}
                </div>
                <p className="mt-0.5 text-base" style={{ color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
              </div>

              <div className="-ml-2.5 flex shrink-0 items-center gap-1 sm:ml-0">
                {item.demoUrl && (
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-link action-link-accent"
                    aria-label={`${item.repo} demo`}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Demo
                  </a>
                )}
                <a
                  href={`${GITHUB_BASE_URL}${item.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-link"
                  aria-label={`${item.repo} code on GitHub`}
                >
                  <GitHubIcon className="h-4 w-4" />
                  Code
                </a>
              </div>
            </li>
          ))}
        </ul>

        <a
          href={profile.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="action-link action-link-accent -ml-2.5 mt-4"
        >
          <GitHubIcon className="h-4 w-4" />
          View all repositories on GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}
