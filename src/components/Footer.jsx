import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer
      className="border-t py-6 text-xs"
      style={{
        borderColor: 'var(--border)',
        color: 'var(--text-muted)',
      }}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-mono">
          {profile.name} · {profile.location}
        </p>
        <a href="#top" className="font-mono hover:underline" style={{ color: 'var(--text-secondary)' }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
