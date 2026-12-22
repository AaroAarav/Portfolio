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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Projects
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Selected systems, agents, and research code—each linked directly to its repository.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex shrink-0 flex-wrap gap-1.5"
          >
            {availableFilters.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFilter(filter)}
                  className="rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors"
                  style={{
                    borderColor: isSelected ? 'var(--accent-border)' : 'var(--border)',
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.04, 0.16)} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Compact "More work" list */}
        <Reveal className="mt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h3
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              More work
            </h3>
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              Additional repositories
            </span>
          </div>

          <ul
            className="mt-3 divide-y rounded-lg border"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {moreWork.map((item) => (
              <li
                key={item.repo}
                className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`${GITHUB_BASE_URL}${item.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm font-semibold hover:underline"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.repo}
                    </a>
                    {item.tag && (
                      <span
                        className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--bg-canvas)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4 text-xs font-medium">
                  {item.demoUrl && (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Demo
                    </a>
                  )}
                  <a
                    href={`${GITHUB_BASE_URL}${item.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Code
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <GitHubIcon className="h-4 w-4" />
              View all repositories on GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
