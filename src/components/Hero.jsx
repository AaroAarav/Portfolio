import { profile } from '../data/profile';
import { RoomBotDemo } from './RoomBotDemo';

export function Hero() {
  const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  return (
    <section id="top" className="pt-8 pb-4 sm:pt-10 sm:pb-6">
      <div className="rail">
        <div className="measure">
          <h1 className="m-0 text-[1.875rem] sm:text-[2.25rem] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
            {profile.name}
          </h1>

          <p className="mt-2.5 mb-0 text-[1rem] sm:text-[1.125rem] leading-[1.55] text-[var(--ink-secondary)]">
            {profile.intro}
          </p>

          <nav aria-label="Profile links" className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              GitHub
            </a>
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              Resume (PDF)
            </a>
            <a href={`mailto:${profile.contact.email}`} className="quiet-link">
              {profile.contact.email}
            </a>
          </nav>
        </div>

        <RoomBotDemo />
      </div>
    </section>
  );
}
