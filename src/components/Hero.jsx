import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { profile } from '../data/profile';

const PIPELINE_STEPS = [
  { label: 'LLM proposes', detail: 'structured intent' },
  { label: 'code validates', detail: 'schemas, rules & locks' },
  { label: 'system acts', detail: 'deterministic execution' },
];

function PipelineDiagram() {
  const reduced = useReducedMotion();

  return (
    <figure
      aria-label="Engineering pattern: LLM proposes, code validates, system acts"
      className="card p-4 sm:p-6"
    >
      <figcaption className="eyebrow">Engineering pattern</figcaption>
      <ol className="mt-3.5 sm:mt-5">
        {PIPELINE_STEPS.map((step, index) => {
          const isKey = index === 1;
          const isLast = index === PIPELINE_STEPS.length - 1;
          return (
            <m.li
              key={step.label}
              className="relative flex gap-4"
              initial={reduced ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Step marker + connector */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-[13px] font-semibold"
                  style={{
                    borderColor: isKey ? 'var(--accent)' : 'var(--border-strong)',
                    backgroundColor: isKey ? 'var(--accent-soft)' : 'var(--bg-card)',
                    color: isKey ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  {index + 1}
                </span>
                {!isLast && (
                  <span
                    className="my-1 w-px flex-1"
                    style={{ backgroundColor: 'var(--border-strong)', minHeight: '1.25rem' }}
                  />
                )}
              </div>

              <div className={isLast ? 'pt-1' : 'pt-1 pb-3.5 sm:pb-6'}>
                <div
                  className="font-mono text-base font-semibold leading-snug"
                  style={{ color: isKey ? 'var(--accent)' : 'var(--text-primary)' }}
                >
                  {step.label}
                </div>
                <div className="mt-0.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {step.detail}
                </div>
              </div>
            </m.li>
          );
        })}
      </ol>
    </figure>
  );
}

export function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  return (
    <section id="top" className="py-8 sm:py-14 lg:py-20">
      <div className="page-container grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-14">
        <div>
          <p
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>{profile.statusLine}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {profile.location}
            </span>
          </p>

          <h1
            className="mt-4 text-[2.5rem] font-bold leading-[1.1] tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.name}
          </h1>

          <p
            className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.headline}
          </p>

          <p
            className="mt-4 max-w-[58ch] text-[1.0625rem] leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.intro}
          </p>

          <p className="mt-4 text-[0.9375rem]" style={{ color: 'var(--text-muted)' }}>
            <span className="sr-only">Focus areas: </span>
            {profile.focusAreas.join(' · ')}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={resumeUrl} download={profile.resumeFilename} className="btn btn-secondary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        <PipelineDiagram />
      </div>
    </section>
  );
}
