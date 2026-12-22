import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--rule)] py-8">
      <div className="rail flex flex-wrap items-center justify-between gap-4 text-[0.875rem] text-[var(--ink-muted)]">
        <p className="m-0">
          {profile.name} · {profile.location}
        </p>
        <a href="#top" className="quiet-link text-[var(--ink-muted)]">
          Back to top
        </a>
      </div>
    </footer>
  );
}
