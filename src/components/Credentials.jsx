import { certifications, education } from '../data/credentials';
import { Reveal } from './Reveal';
import { Section, SectionHeader } from './Section';

export function Credentials() {
  return (
    <Section id="credentials" tone="alt">
      <SectionHeader id="credentials" title="Education & Certifications" />

      <div className="mt-6 grid gap-8 md:mt-8 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <h3 className="eyebrow">Education</h3>
          <ul className="card mt-3 divide-y">
            {education.map((item) => (
              <li
                key={item.institution}
                className="px-4 py-4 sm:px-5"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h4 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {item.institution}
                  </h4>
                  <span className="font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    {item.metric}
                  </span>
                </div>
                <p className="mt-0.5 text-base" style={{ color: 'var(--text-secondary)' }}>
                  {item.degree}
                </p>
                <p className="mt-0.5 font-mono text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  {item.period}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05}>
          <h3 className="eyebrow">Certifications</h3>
          <ul className="card mt-3 divide-y">
            {certifications.map((cert) => (
              <li
                key={`${cert.issuer}-${cert.title}`}
                className="px-4 py-3.5 sm:px-5"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="text-base font-medium" style={{ color: 'var(--text-primary)' }}>
                    {cert.title}
                  </span>
                  {cert.status && <span className="chip">{cert.status}</span>}
                </div>
                <p className="mt-0.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {cert.issuer}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
