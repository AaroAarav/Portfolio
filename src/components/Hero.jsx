import { ArrowDownRight, ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

const PIPELINE_STEPS = [
  { label: 'LLM proposes', detail: 'structured intent' },
  { label: 'code validates', detail: 'schemas, rules & locks' },
  { label: 'system acts', detail: 'deterministic execution' },
];

export function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  return (
    <section
      id="top"
      className="border-b py-12 sm:py-16"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
            style={{
              borderColor: 'var(--accent-border)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            {profile.statusLine}
          </span>
          <span
            className="inline-flex items-center gap-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <h1
          className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
        >
          {profile.name}
        </h1>

        <p
          className="mt-2 text-lg font-medium sm:text-xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          {profile.headline}
        </p>

        <p
          className="mt-4 max-w-[65ch] text-base leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {profile.intro}
        </p>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
          {profile.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded border px-2.5 py-1 font-mono text-xs"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
            >
              {area}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            View Projects
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={resumeUrl}
            download={profile.resumeFilename}
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'transparent',
              color: 'var(--text-secondary)',
            }}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact Me
          </a>
        </div>

        {/* Quiet signature architecture detail */}
        <figure
          aria-label="Engineering pattern: LLM proposes, code validates, system acts"
          className="mt-10 rounded-lg border p-4"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {PIPELINE_STEPS.map((step, index) => (
              <div
                key={step.label}
                className="flex flex-1 flex-col sm:flex-row sm:items-center sm:gap-3"
              >
                <div
                  className="flex-1 rounded-md border px-3.5 py-2.5"
                  style={{
                    borderColor: index === 1 ? 'var(--accent-border)' : 'var(--border)',
                    backgroundColor: 'var(--bg-canvas)',
                  }}
                >
                  <div
                    className="font-mono text-xs font-semibold"
                    style={{ color: index === 1 ? 'var(--accent)' : 'var(--text-primary)' }}
                  >
                    {step.label}
                  </div>
                  <div
                    className="mt-0.5 font-mono text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {step.detail}
                  </div>
                </div>

                {index < PIPELINE_STEPS.length - 1 && (
                  <div
                    className="flex items-center justify-center py-0.5 sm:py-0"
                    style={{ color: 'var(--text-muted)' }}
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
