import { AnimatePresence, m } from 'motion/react';
import { profile } from '../data/profile';

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function Navbar({ activeSection, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]">
      <div className="rail flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          className="text-base font-semibold tracking-[-0.02em] text-[var(--ink)] no-underline"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-2.5 sm:gap-6">
          <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-6">
            {profile.navSections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  data-active={isActive ? '' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  className="nav-link text-[0.875rem] sm:text-[0.9375rem]"
                >
                  {section.label}
                  {isActive ? (
                    <m.span
                      layoutId="nav-active-bar"
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--ink)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle shrink-0"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={theme}
                initial={{ opacity: 0, rotate: -25, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 25, scale: 0.85 }}
                transition={{ duration: 0.16 }}
                className="inline-flex"
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </m.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}
