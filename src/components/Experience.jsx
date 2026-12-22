import { experience } from '../data/experience';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="experience-heading"
          className="text-2xl font-bold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Experience
        </h2>

        <ol
          className="mt-8 space-y-8 border-l pl-6"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          {experience.map((entry, index) => (
            <li key={entry.id} className="relative">
              <span
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2"
                style={{
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
                aria-hidden="true"
              />
              <Reveal delay={index * 0.05}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {entry.role}, {entry.organization}
                    </h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      {entry.location}
                    </p>
                  </div>
                  <span
                    className="font-mono text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {entry.period}
                  </span>
                </div>

                <ul
                  className="mt-3 max-w-[70ch] space-y-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {entry.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--border-strong)' }}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
