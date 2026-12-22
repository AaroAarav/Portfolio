import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t py-4" style={{ borderColor: 'var(--border)' }}>
      <div className="page-container flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="py-2 font-mono text-[13px]" style={{ color: 'var(--text-muted)' }}>
          {profile.name} · {profile.location}
        </p>
        <a href="#top" className="action-link -ml-2.5 self-start font-mono text-[13px] sm:ml-0 sm:self-auto">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
