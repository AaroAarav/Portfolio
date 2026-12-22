import { certifications, education } from '../data/credentials';
import { Reveal } from './Reveal';

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="credentials-heading"
          className="text-2xl font-bold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Education &amp; Certifications
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h3
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Education
            </h3>
            <div className="mt-3 space-y-3">
              {education.map((item) => (
                <div
                  key={item.institution}
                  className="rounded-lg border p-4"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4
                      className="text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.institution}
                    </h4>
                    <span
                      className="rounded border px-2 py-0.5 font-mono text-xs font-medium"
                      style={{
                        borderColor: 'var(--accent-border)',
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {item.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.period}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h3
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Certifications
            </h3>
            <ul
              className="mt-3 divide-y rounded-lg border"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {certifications.map((cert) => (
                <li
                  key={`${cert.issuer}-${cert.title}`}
                  className="px-4 py-3.5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cert.title}
                    </span>
                    {cert.status && (
                      <span
                        className="rounded border px-2 py-0.5 font-mono text-[11px]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--bg-canvas)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {cert.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {cert.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
