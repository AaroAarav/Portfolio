import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { experience } from '../data/experience';
import { Reveal } from './Reveal';
import { Section, SectionHeader } from './Section';

const MOBILE_VISIBLE = 2;

function ExperienceEntry({ entry }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = Math.max(entry.highlights.length - MOBILE_VISIBLE, 0);
  const listId = `${entry.id}-highlights`;

  return (
    <div className="grid gap-x-10 gap-y-2 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 lg:block">
        <p className="font-mono text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          {entry.period}
        </p>
        <p className="meta lg:mt-1">{entry.location}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold leading-snug sm:text-xl" style={{ color: 'var(--text-primary)' }}>
          {entry.role}
          <span style={{ color: 'var(--text-secondary)' }}>, {entry.organization}</span>
        </h3>

        <ul
          id={listId}
          className="mt-3 max-w-[72ch] space-y-2.5 text-base leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {entry.highlights.map((bullet, index) => {
            const collapsible = index >= MOBILE_VISIBLE && !expanded;
            return (
              <li key={bullet} className={`gap-2.5 ${collapsible ? 'hidden md:flex' : 'flex'}`}>
                <span
                  className="mt-[0.6875rem] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: 'var(--text-muted)' }}
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            );
          })}
        </ul>

        {hiddenCount > 0 && (
          <button
            type="button"
            className="action-link -ml-2.5 mt-1 md:hidden"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Show less' : `Show ${hiddenCount} more`}
            <ChevronDown
              className="h-4 w-4 transition-transform motion-reduce:transition-none"
              style={{ transform: expanded ? 'rotate(180deg)' : undefined }}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader id="experience" title="Experience" />

      <div className="mt-7 divide-y md:mt-9">
        {experience.map((entry, index) => (
          <Reveal key={entry.id} delay={index * 0.05} className="py-7 [border-color:var(--border)] first:pt-0 last:pb-0 md:py-9">
            <ExperienceEntry entry={entry} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
