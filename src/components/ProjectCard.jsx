import { ExternalLink, FileText, Play } from 'lucide-react';
import { GITHUB_BASE_URL } from '../data/projects';
import { GitHubIcon } from './Icons';

export function ProjectCard({ project }) {
  const repoUrl = `${GITHUB_BASE_URL}${project.repo}`;
  const screenshotUrl = project.screenshot
    ? `${import.meta.env.BASE_URL}${project.screenshot}`
    : null;

  return (
    <article className="surface-card flex h-full flex-col overflow-hidden rounded-lg">
      {screenshotUrl && (
        <div
          className="border-b"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        >
          <img
            src={screenshotUrl}
            alt={project.screenshotAlt || `${project.title} screenshot`}
            width={960}
            height={484}
            loading="lazy"
            decoding="async"
            className="aspect-[16/8.2] w-full object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="font-mono text-[11px] uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            {project.categoryLabel}
          </span>
          {project.roleBadge && (
            <span
              className="rounded border px-2 py-0.5 font-mono text-[11px] font-medium"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              {project.roleBadge}
            </span>
          )}
        </div>

        <h3
          className="mt-2 text-lg font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {project.title}
          </a>
        </h3>

        <p className="mt-1.5 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
          {project.problem}
        </p>

        <ul
          className="mt-3 space-y-1.5 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {project.paperNote && (
          <div
            className="mt-3 flex items-start gap-2 rounded-md border px-3 py-2 text-xs"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-secondary)',
            }}
          >
            <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>{project.paperNote}</span>
          </div>
        )}

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded border px-2 py-0.5 font-mono text-[11px]"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-4 border-t pt-3.5 text-xs font-medium"
            style={{ borderColor: 'var(--border)' }}
          >
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:underline"
              style={{ color: 'var(--text-primary)' }}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Live Demo
              </a>
            )}

            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Demo Video
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
