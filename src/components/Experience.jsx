import { m } from 'motion/react';
import { experience } from '../data/experience';

const EASE = [0.22, 1, 0.36, 1];

export function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="rail">
        <h2 className="section-heading m-0">Experience</h2>

        <div className="measure mt-8 space-y-9">
          {experience.map((entry, idx) => (
            <m.article
              key={entry.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE }}
            >
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="m-0 text-[1.0625rem] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {entry.role}, {entry.organization}
                </h3>
                <p className="m-0 text-[0.875rem] text-[var(--ink-muted)] tabular-nums">
                  {entry.period} · {entry.location}
                </p>
              </div>

              <ul className="mt-3 mb-0 list-disc space-y-2 pl-5 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
                {entry.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
