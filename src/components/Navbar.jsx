import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';

export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  // Close the mobile menu on Escape, outside click, or when resizing to desktop.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border)' }}
    >
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="-ml-1 inline-flex min-h-11 items-center gap-2.5 rounded-md px-1 text-[0.9375rem] font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border font-mono text-[13px] font-bold"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--accent)',
            }}
            aria-hidden="true"
          >
            A
          </span>
          <span>{profile.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-0.5 lg:gap-1">
            {profile.navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className="nav-link relative inline-flex h-10 items-center rounded-md px-2.5 text-[0.9375rem] font-medium transition-colors lg:px-3"
                    data-active={isActive || undefined}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 -bottom-3 h-0.5 rounded-full transition-opacity lg:inset-x-3"
                      style={{ backgroundColor: 'var(--accent)', opacity: isActive ? 1 : 0 }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="icon-btn"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="icon-btn md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mobile-nav border-t md:hidden"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-canvas)' }}
        >
          <ul className="page-container flex flex-col gap-0.5 py-2">
            {profile.navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="nav-link flex min-h-12 items-center rounded-md px-3 text-base font-medium"
                    data-active={isActive || undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
