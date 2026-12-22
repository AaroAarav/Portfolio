import { skillGroups } from '../data/skills';
import { Reveal } from './Reveal';
import { Section, SectionHeader } from './Section';

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader id="skills" title="Skills" />

      <Reveal>
        <dl className="mt-6 divide-y border-y md:mt-8" style={{ borderColor: 'var(--border)' }}>
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-1 py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6 sm:py-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <dt className="text-sm font-semibold sm:pt-px" style={{ color: 'var(--text-primary)' }}>
                {group.category}
              </dt>
              <dd className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <ul className="flex flex-wrap gap-x-1">
                  {group.items.map((skill, index) => (
                    <li key={skill}>
                      {skill}
                      {index < group.items.length - 1 && (
                        <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                          {' '}
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
