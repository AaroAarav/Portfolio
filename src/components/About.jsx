import { about } from '../data/about';
import { Reveal } from './Reveal';
import { Section, SectionHeader } from './Section';

export function About() {
  return (
    <Section id="about" tone="alt">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <SectionHeader id="about" title="About" />
          <div className="mt-5 space-y-4">
            {about.paragraphs.map((text) => (
              <p
                key={text}
                className="max-w-[65ch] text-[1.0625rem] leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {text}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05} className="lg:col-span-5 lg:pt-1">
          <h3 className="eyebrow">Leadership</h3>
          <ul className="mt-3 space-y-5 border-l-2 pl-5" style={{ borderColor: 'var(--accent-border)' }}>
            {about.leadership.map((item) => (
              <li key={`${item.role}-${item.organization}`}>
                <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {item.role}
                  <span className="font-normal" style={{ color: 'var(--text-secondary)' }}>
                    {' · '}
                    {item.organization}
                  </span>
                </p>
                <p className="mt-0.5 font-mono text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  {item.period}
                </p>
                {item.summary && (
                  <p
                    className="mt-1.5 text-[0.9375rem] leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.summary}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
