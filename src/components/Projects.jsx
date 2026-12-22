import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { GITHUB_BASE_URL, caseStudies, otherProjects } from '../data/projects';
import { RoomBotDemo } from './RoomBotDemo';

const EASE = [0.22, 1, 0.36, 1];

function ChevronIcon({ open }) {
  return (
    <m.svg
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.22, ease: EASE }}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M4 6l4 4 4-4" />
    </m.svg>
  );
}

function ProjectLinks({ links }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]">
      <a
        href={links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="quiet-link font-medium"
      >
        GitHub
      </a>
      {links.live ? (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-link"
        >
          Live demo
        </a>
      ) : null}
      {links.video ? (
        <a
          href={links.video}
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-link"
        >
          Demo video
        </a>
      ) : null}
    </div>
  );
}

function DetailsDrawer({ isOpen, id, children }) {
  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <m.div
          id={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="overflow-hidden"
        >
          <div className="border-t border-[var(--rule)] p-5 sm:p-7">{children}</div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}

function PostgresInteractiveTrace({ trace }) {
  const [step, setStep] = useState(1);

  return (
    <div className="border border-[var(--rule)] rounded-[6px] bg-[var(--bg)] p-4 sm:p-5 font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
        <span className="text-[0.8125rem] font-semibold text-[var(--ink)]">
          Dry-run confirmation protocol{' '}
          <span className="font-normal text-[var(--ink-muted)]">(interactive simulation)</span>
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep(1)}
            aria-pressed={step === 1}
            className="demo-tab font-mono"
          >
            1. Default call
          </button>
          <button
            type="button"
            onClick={() => setStep(2)}
            aria-pressed={step === 2}
            className="demo-tab font-mono"
          >
            2. Confirm=True
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2" aria-live="polite">
        <m.div
          key={`call-${step}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="frame-proposed p-3.5"
        >
          <div className="label-proposed text-[0.72rem] font-semibold">
            {step === 1 ? 'MCP client proposes (default)' : 'MCP client re-calls explicitly'}
          </div>
          <div className="mt-2 text-[0.78rem] text-[var(--ink)] break-words">
            {step === 1 ? trace.proposedCall : trace.confirmedCall}
          </div>
        </m.div>

        <m.div
          key={`resp-${step}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.06, ease: EASE }}
          className="frame-verified p-3.5"
        >
          <div className="label-verified text-[0.72rem] font-semibold">
            {step === 1 ? 'Server gate blocks (confirm=False)' : 'Verified execution & audit log'}
          </div>
          <div className="mt-2 text-[0.78rem] text-[var(--ink-secondary)] break-words">
            {step === 1 ? trace.dryRunGate : trace.verifiedLog}
          </div>
        </m.div>
      </div>
    </div>
  );
}

function RoomBotShowcase({ project, isOpen, onToggle }) {
  const imgSrc = `${import.meta.env.BASE_URL}${project.screenshot}`;
  const drawerId = `details-${project.id}`;

  return (
    <m.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="showcase scroll-mt-20"
    >
      {/* Collapsed clean split: screenshot left, concise summary right */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
        <div className="shot-frame">
          <img
            src={imgSrc}
            alt={project.screenshotAlt}
            loading="lazy"
            decoding="async"
            className="block w-full h-auto"
          />
        </div>

        <div>
          <h3 className="m-0 text-[1.375rem] font-bold tracking-[-0.02em] text-[var(--ink)]">
            <span className="mr-2 text-[0.9375rem] font-normal text-[var(--ink-muted)] tabular-nums">
              {project.index}
            </span>
            {project.title}
          </h3>

          <p className="mt-2 mb-0 text-[1rem] font-medium leading-[1.5] text-[var(--ink)]">
            {project.problem}
          </p>

          <ul className="mt-3.5 mb-0 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-[1.6] text-[var(--ink-secondary)]">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-4 mb-0 text-[0.84rem] text-[var(--ink-muted)]">{project.stack}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
            <ProjectLinks links={project.links} />

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={drawerId}
              onClick={onToggle}
              className="details-toggle"
            >
              <span>{isOpen ? 'Hide details' : project.moreLabel}</span>
              <ChevronIcon open={isOpen} />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable details + interactive RoomBot simulator */}
      <DetailsDrawer isOpen={isOpen} id={drawerId}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">One hard decision.</strong>{' '}
            {project.decision}
          </p>
          <div>
            <p className="m-0">
              <strong className="font-semibold text-[var(--ink)]">Proof.</strong> {project.proof}
            </p>
            <p className="mt-2.5 mb-0 font-mono text-[0.75rem] text-[var(--ink-muted)]">
              {project.fsmStates.join(' -> ')}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <RoomBotDemo />
        </div>
      </DetailsDrawer>
    </m.article>
  );
}

function PingPulseShowcase({ project, isOpen, onToggle }) {
  const imgSrc = `${import.meta.env.BASE_URL}${project.screenshot}`;
  const drawerId = `details-${project.id}`;

  return (
    <m.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="showcase scroll-mt-20"
    >
      {/* Varied layout: wide dashboard visual above, concise 2-column summary below */}
      <div className="p-5 sm:p-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="m-0 text-[1.375rem] font-bold tracking-[-0.02em] text-[var(--ink)]">
            <span className="mr-2 text-[0.9375rem] font-normal text-[var(--ink-muted)] tabular-nums">
              {project.index}
            </span>
            {project.title}
          </h3>
          <p className="m-0 text-[0.84rem] text-[var(--ink-muted)]">{project.stack}</p>
        </div>

        <div className="mt-5 shot-frame">
          <img
            src={imgSrc}
            alt={project.screenshotAlt}
            loading="lazy"
            decoding="async"
            className="block w-full h-auto"
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-end md:gap-8">
          <div>
            <p className="m-0 text-[1rem] font-medium leading-[1.5] text-[var(--ink)]">
              {project.problem}
            </p>
            <ul className="mt-3 mb-0 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-[1.6] text-[var(--ink-secondary)]">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 md:flex-col md:items-end md:justify-end">
            <ProjectLinks links={project.links} />
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={drawerId}
              onClick={onToggle}
              className="details-toggle"
            >
              <span>{isOpen ? 'Hide details' : project.moreLabel}</span>
              <ChevronIcon open={isOpen} />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable SSRF architecture & 110-test proof */}
      <DetailsDrawer isOpen={isOpen} id={drawerId}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">One hard decision.</strong>{' '}
            {project.decision}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Proof.</strong> {project.proof}
          </p>
        </div>

        <div className="mt-5 frame-verified p-4 font-mono">
          <div className="label-verified text-[0.75rem] font-semibold">
            SSRF guard pipeline · server/src/utils/ssrfGuard.js
          </div>
          <ol className="mt-3 mb-0 list-none grid grid-cols-1 gap-3 p-0 md:grid-cols-3">
            {project.ssrfSteps.map((s, idx) => (
              <li
                key={s.step}
                className="border border-[var(--rule)] rounded-[4px] bg-[var(--bg-subtle)] p-3"
              >
                <div className="text-[0.75rem] font-semibold text-[var(--ink)]">
                  {idx + 1}. {s.step}
                </div>
                <div className="mt-1 text-[0.72rem] leading-[1.5] text-[var(--ink-secondary)]">
                  {s.detail}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </DetailsDrawer>
    </m.article>
  );
}

function PostgresMcpShowcase({ project, isOpen, onToggle }) {
  const drawerId = `details-${project.id}`;

  return (
    <m.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="showcase scroll-mt-20"
    >
      {/* Varied layout: concise summary left, minimalist dry-run gate preview right */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-8">
        <div>
          <h3 className="m-0 text-[1.375rem] font-bold tracking-[-0.02em] text-[var(--ink)]">
            <span className="mr-2 text-[0.9375rem] font-normal text-[var(--ink-muted)] tabular-nums">
              {project.index}
            </span>
            {project.title}
          </h3>

          <p className="mt-2 mb-0 text-[1rem] font-medium leading-[1.5] text-[var(--ink)]">
            {project.problem}
          </p>

          <ul className="mt-3.5 mb-0 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-[1.6] text-[var(--ink-secondary)]">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-4 mb-0 text-[0.84rem] text-[var(--ink-muted)]">{project.stack}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
            <ProjectLinks links={project.links} />

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={drawerId}
              onClick={onToggle}
              className="details-toggle"
            >
              <span>{isOpen ? 'Hide details' : project.moreLabel}</span>
              <ChevronIcon open={isOpen} />
            </button>
          </div>
        </div>

        {/* Clean compact visual preview of the confirmation boundary */}
        <div className="font-mono text-[0.76rem] leading-[1.5] space-y-2.5">
          <div className="frame-proposed p-3.5">
            <div className="label-proposed text-[0.72rem] font-semibold">Client proposes</div>
            <div className="mt-1 text-[var(--ink)] break-words">
              {project.trace.proposedCall}
            </div>
          </div>
          <div className="pl-3 text-[0.72rem] text-[var(--ink-muted)]">&darr; confirm=False</div>
          <div className="frame-verified p-3.5">
            <div className="label-verified text-[0.72rem] font-semibold">
              Dry-run gate &rarr; mcp_audit_log
            </div>
            <div className="mt-1 text-[var(--ink-secondary)]">
              Blocks destructive SQL until explicit confirm=True; dynamic queries locked read-only.
            </div>
          </div>
        </div>
      </div>

      {/* Expandable details + interactive 2-step dry-run simulator */}
      <DetailsDrawer isOpen={isOpen} id={drawerId}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">One hard decision.</strong>{' '}
            {project.decision}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Proof.</strong> {project.proof}
          </p>
        </div>

        <div className="mt-5">
          <PostgresInteractiveTrace trace={project.trace} />
        </div>
      </DetailsDrawer>
    </m.article>
  );
}

export function Projects({ expandedProjects, onToggleProject }) {
  return (
    <section id="work" className="section-block">
      <div className="rail">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-[var(--rule)] pb-3">
          <h2 className="m-0 text-[1.5rem] font-bold tracking-[-0.025em] text-[var(--ink)]">
            Work
          </h2>
          <p className="m-0 text-[0.875rem] text-[var(--ink-muted)]">
            Expand any project to inspect its rules and interactive logic.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {caseStudies.map((project) => {
            const isOpen = Boolean(expandedProjects[project.id]);
            const onToggle = () => onToggleProject(project.id);

            if (project.layout === 'split') {
              return (
                <RoomBotShowcase
                  key={project.id}
                  project={project}
                  isOpen={isOpen}
                  onToggle={onToggle}
                />
              );
            }
            if (project.layout === 'wide-media') {
              return (
                <PingPulseShowcase
                  key={project.id}
                  project={project}
                  isOpen={isOpen}
                  onToggle={onToggle}
                />
              );
            }
            return (
              <PostgresMcpShowcase
                key={project.id}
                project={project}
                isOpen={isOpen}
                onToggle={onToggle}
              />
            );
          })}
        </div>

        {/* Compact text list for all other projects */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="measure mt-14"
        >
          <h3 className="m-0 text-[1.0625rem] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Other projects
          </h3>

          <ul className="mt-4 mb-0 list-none divide-y divide-[var(--rule)] border-t border-[var(--rule)] p-0">
            {otherProjects.map((project) => (
              <li key={project.repo} className="py-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <a
                    href={`${GITHUB_BASE_URL}${project.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quiet-link font-medium text-[0.9375rem]"
                  >
                    {project.title}
                  </a>
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quiet-link text-[0.875rem] text-[var(--ink-secondary)]"
                    >
                      Live site
                    </a>
                  ) : null}
                </div>
                <p className="mt-1 mb-0 text-[0.9375rem] leading-[1.6] text-[var(--ink-secondary)]">
                  {project.summary}
                </p>
                {project.note ? (
                  <p className="mt-1 mb-0 text-[0.875rem] leading-[1.55] text-[var(--ink)]">
                    {project.note}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </section>
  );
}
