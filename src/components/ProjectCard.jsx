import { useId, useState } from 'react';
import { ChevronDown, ExternalLink, FileText, Play } from 'lucide-react';
import { GITHUB_BASE_URL } from '../data/projects';
import { GitHubIcon } from './Icons';

const MAX_HIGHLIGHTS = 2;
const MAX_TECH = 5;

function Screenshot({ project, className = '' }) {
  const src = `${import.meta.env.BASE_URL}${project.screenshot}`;
  return (
    <div
      className={`flex items-center border-b p-3 sm:p-4 lg:border-b-0 lg:p-6 ${className}`}
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
    >
      {/* Fixed 2:1 frame (screenshots are ~960x485) so both images render identically
          and the space is reserved before the image decodes: no layout shift. */}
      <div
        className="aspect-[2/1] w-full overflow-hidden rounded-lg border"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg-alt)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <img
          src={src}
          alt={project.screenshotAlt || `${project.title} screenshot`}
          width={960}
          height={480}
          loading="eager"
          decoding="async"
          className="block h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span
            className="mt-[0.6875rem] h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TechList({ items, label }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * @param {{ project: import('../data/projects').FeaturedProject, variant?: 'feature' | 'compact', flip?: boolean }} props
 */
export function ProjectCard({ project, variant = 'compact', flip = false }) {
  const isFeature = variant === 'feature' && Boolean(project.screenshot);
  const repoUrl = `${GITHUB_BASE_URL}${project.repo}`;

  const highlights = project.highlights.slice(0, MAX_HIGHLIGHTS);
  const extraHighlights = project.highlights.slice(MAX_HIGHLIGHTS);
  const tech = project.tech.slice(0, MAX_TECH);
  const extraTech = project.tech.slice(MAX_TECH);
  const hasDesktopDetails =
    extraHighlights.length > 0 || extraTech.length > 0 || Boolean(project.paperNote);
  const hasMobileDetails = hasDesktopDetails || highlights.length > 0;
  const [detailsOpen, setDetailsOpen] = useState(false);
  const detailsId = useId();
  const highlightsId = useId();

  return (
    <article
      className={`card card-interactive flex h-full flex-col overflow-hidden ${
        isFeature
          ? flip
            ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]'
            : 'lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'
          : ''
      }`}
    >
      {isFeature && (
        <Screenshot
          project={project}
          className={flip ? 'lg:order-2 lg:border-l' : 'lg:border-r'}
        />
      )}

      <div className={`flex flex-1 flex-col ${isFeature ? 'p-4 sm:p-6 lg:p-8' : 'p-4 sm:p-6'}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="eyebrow">{project.categoryLabel}</span>
          {project.roleBadge && (
            <span
              className="rounded-md border px-2 py-0.5 text-[13px] font-semibold"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              {project.roleBadge}
            </span>
          )}
          {project.paperNote && (
            <span
              className="rounded-md border px-2 py-0.5 text-[13px] font-semibold"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              Paper
            </span>
          )}
        </div>

        <h3
          className={`mt-2 font-semibold tracking-tight ${
            isFeature ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
          }`}
          style={{ color: 'var(--text-primary)' }}
        >
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-2 inline-flex min-h-11 items-center rounded-sm py-1 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
          >
            {project.title}
          </a>
        </h3>

        <p className="mt-2 text-base font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
          {project.problem}
        </p>

        {highlights.length > 0 && (
          <div id={highlightsId} className={detailsOpen ? 'mt-3.5 md:mt-4' : 'mt-4 hidden md:block'}>
            <Bullets items={highlights} />
          </div>
        )}

        <div className="mt-auto pt-4 sm:pt-5">
          <TechList items={tech} label="Technologies used" />

          {hasDesktopDetails && detailsOpen && (
            <div id={detailsId} className="details-panel mt-4 space-y-3">
              {extraHighlights.length > 0 && <Bullets items={extraHighlights} />}
              {project.paperNote && (
                <p
                  className="flex items-start gap-2 text-[0.9375rem] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <FileText
                    className="mt-1 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>{project.paperNote}</span>
                </p>
              )}
              {extraTech.length > 0 && (
                <div>
                  <p className="meta mb-1.5">Also uses</p>
                  <TechList items={extraTech} label="Additional technologies" />
                </div>
              )}
            </div>
          )}

          <div
            className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-1 border-t pt-2"
            style={{ borderColor: 'var(--border)' }}
          >
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="action-link -ml-2.5"
              style={{ color: 'var(--text-primary)' }}
              aria-label={`${project.title} on GitHub`}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link action-link-accent"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            )}

            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link"
                aria-label={`${project.title} demo video`}
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Demo Video
              </a>
            )}

            {hasMobileDetails && (
              <button
                type="button"
                className={`action-link -mr-2.5 ml-auto ${hasDesktopDetails ? '' : 'md:hidden'}`}
                aria-expanded={detailsOpen}
                aria-controls={hasDesktopDetails ? `${highlightsId} ${detailsId}` : highlightsId}
                onClick={() => setDetailsOpen((prev) => !prev)}
              >
                {detailsOpen ? 'Less' : 'More details'}
                <ChevronDown
                  className="h-4 w-4 transition-transform motion-reduce:transition-none"
                  style={{ transform: detailsOpen ? 'rotate(180deg)' : undefined }}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
