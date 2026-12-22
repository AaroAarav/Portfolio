import { GITHUB_BASE_URL, caseStudies, otherProjects } from '../data/projects';

function CaseLinks({ links }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]">
      <a
        href={links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="quiet-link"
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
          Live app
        </a>
      ) : null}
      {links.video ? (
        <a
          href={links.video}
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-link"
        >
          Walkthrough video
        </a>
      ) : null}
    </div>
  );
}

function CaseHeader({ project }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 className="m-0 text-[1.25rem] font-semibold tracking-[-0.02em] text-[var(--ink)]">
        <span className="mr-2.5 text-[0.9375rem] font-normal text-[var(--ink-muted)] tabular-nums">
          {project.index}
        </span>
        {project.title}
      </h3>
      <p className="m-0 text-[0.875rem] text-[var(--ink-muted)]">{project.stack}</p>
    </div>
  );
}

function RoomBotStudy({ project }) {
  const imgSrc = `${import.meta.env.BASE_URL}${project.screenshot}`;
  return (
    <article className="py-10 border-b border-[var(--rule)]">
      <CaseHeader project={project} />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-start">
        <div className="measure space-y-4 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Problem.</strong> {project.problem}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">One hard decision.</strong>{' '}
            {project.decision}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Proof.</strong> {project.proof}
          </p>
          <CaseLinks links={project.links} />
        </div>

        <div>
          <figure className="m-0">
            <div className="shot-frame">
              <img
                src={imgSrc}
                alt={project.screenshotAlt}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto"
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[0.75rem] text-[var(--ink-muted)]">
              {project.fsmStates.map((state, idx) => (
                <span key={state}>
                  {state}
                  {idx < project.fsmStates.length - 1 ? ' ->' : ''}
                </span>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </article>
  );
}

function PingPulseStudy({ project }) {
  const imgSrc = `${import.meta.env.BASE_URL}${project.screenshot}`;
  return (
    <article className="py-10 border-b border-[var(--rule)]">
      <CaseHeader project={project} />

      <div className="mt-6 shot-frame">
        <img
          src={imgSrc}
          alt={project.screenshotAlt}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
        <div className="space-y-4">
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Problem.</strong> {project.problem}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">One hard decision.</strong>{' '}
            {project.decision}
          </p>
        </div>

        <div>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Proof.</strong> {project.proof}
          </p>
          <CaseLinks links={project.links} />
        </div>
      </div>
    </article>
  );
}

function PostgresMcpStudy({ project }) {
  const { trace } = project;
  return (
    <article className="py-10 border-b border-[var(--rule)]">
      <CaseHeader project={project} />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start">
        <div className="measure space-y-4 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Problem.</strong> {project.problem}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">One hard decision.</strong>{' '}
            {project.decision}
          </p>
          <p className="m-0">
            <strong className="font-semibold text-[var(--ink)]">Proof.</strong> {project.proof}
          </p>
          <CaseLinks links={project.links} />
        </div>

        {/* Two-step confirmation protocol trace using the same proposed/verified grammar */}
        <div
          aria-label="Postgres MCP Auditor dry-run confirmation sequence"
          className="font-mono text-[0.78rem] leading-[1.55] space-y-2.5"
        >
          <div className="frame-proposed p-3">
            <div className="label-proposed text-[0.72rem] font-semibold">1. Client proposes</div>
            <div className="mt-1 text-[var(--ink)] break-words">{trace.proposedCall}</div>
          </div>

          <div className="frame-verified p-3">
            <div className="label-verified text-[0.72rem] font-semibold">
              2. Server blocks by default (confirm=False)
            </div>
            <div className="mt-1 text-[var(--ink-secondary)] break-words">{trace.dryRunGate}</div>
          </div>

          <div className="frame-proposed p-3">
            <div className="label-proposed text-[0.72rem] font-semibold">
              3. Explicit re-call after review
            </div>
            <div className="mt-1 text-[var(--ink)] break-words">{trace.confirmedCall}</div>
          </div>

          <div className="frame-verified p-3">
            <div className="label-verified text-[0.72rem] font-semibold">
              4. Executed &amp; audit-logged
            </div>
            <div className="mt-1 text-[var(--ink)] break-words">{trace.verifiedLog}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="section-block">
      <div className="rail">
        <h2 className="section-heading m-0">Work</h2>

        <div>
          {caseStudies.map((project) => {
            if (project.layout === 'split') {
              return <RoomBotStudy key={project.id} project={project} />;
            }
            if (project.layout === 'wide-media') {
              return <PingPulseStudy key={project.id} project={project} />;
            }
            return <PostgresMcpStudy key={project.id} project={project} />;
          })}
        </div>

        {/* Compact text list for all other projects */}
        <div className="measure mt-12">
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
        </div>
      </div>
    </section>
  );
}
