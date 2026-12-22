import { m } from 'motion/react';
import { about } from '../data/about';
import { certifications, education } from '../data/credentials';
import { skillLines } from '../data/skills';

const EASE = [0.22, 1, 0.36, 1];

export function About() {
  return (
    <section id="about" className="section-block">
      <div className="rail">
        <h2 className="section-heading m-0">About</h2>

        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: EASE }}
          className="measure mt-8 space-y-8"
        >
          {/* Short first-person intro */}
          <div className="space-y-4 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>

          {/* 4 plain lines of skills (no badges or progress bars) */}
          <dl className="m-0 space-y-2 border-t border-[var(--rule)] pt-6 text-[0.9375rem] leading-[1.6]">
            {skillLines.map((line) => (
              <div
                key={line.label}
                className="grid grid-cols-1 gap-0.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="font-semibold text-[var(--ink)]">{line.label}</dt>
                <dd className="m-0 text-[var(--ink-secondary)]">{line.items}</dd>
              </div>
            ))}
          </dl>

          {/* Education */}
          <div className="border-t border-[var(--rule)] pt-6">
            <h3 className="m-0 text-[1rem] font-semibold text-[var(--ink)]">Education</h3>
            <ul className="mt-3 mb-0 list-none space-y-3 p-0 text-[0.9375rem]">
              {education.map((edu) => (
                <li key={edu.institution}>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-medium text-[var(--ink)]">{edu.institution}</span>
                    <span className="text-[0.875rem] text-[var(--ink-muted)] tabular-nums shrink-0">
                      {edu.period} · {edu.metric}
                    </span>
                  </div>
                  <p className="mt-0.5 mb-0 text-[0.875rem] text-[var(--ink-secondary)]">
                    {edu.degree}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Leadership */}
          <div className="border-t border-[var(--rule)] pt-6">
            <h3 className="m-0 text-[1rem] font-semibold text-[var(--ink)]">Leadership</h3>
            <ul className="mt-3 mb-0 list-none space-y-2.5 p-0 text-[0.9375rem]">
              {about.leadership.map((item) => (
                <li key={`${item.role}-${item.organization}`}>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="text-[var(--ink)]">
                      <span className="font-medium">{item.role}</span>, {item.organization}
                    </span>
                    <span className="text-[0.875rem] text-[var(--ink-muted)] tabular-nums shrink-0">
                      {item.period}
                    </span>
                  </div>
                  {item.summary ? (
                    <p className="mt-0.5 mb-0 text-[0.875rem] text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="border-t border-[var(--rule)] pt-6">
            <h3 className="m-0 text-[1rem] font-semibold text-[var(--ink)]">Certifications</h3>
            <ul className="mt-3 mb-0 list-none space-y-2 p-0 text-[0.9375rem] text-[var(--ink-secondary)]">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <span className="text-[var(--ink)]">{cert.title}</span> — {cert.issuer}
                  {cert.status ? (
                    <span className="text-[var(--ink-muted)]"> ({cert.status})</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </m.div>
      </div>
    </section>
  );
}
