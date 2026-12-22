import { about } from '../data/about';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="about-heading"
          className="text-2xl font-bold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          About
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((text) => (
              <p
                key={text}
                className="max-w-[65ch] text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {text}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-5">
            <h3
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Leadership
            </h3>
            <div className="mt-3 space-y-3">
              {about.leadership.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="rounded-lg border p-4"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <div
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.role}
                  </div>
                  <div className="mt-0.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {item.organization}
                  </div>
                  <div
                    className="mt-1 font-mono text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.period}
                  </div>
                  {item.summary && (
                    <p
                      className="mt-2 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
