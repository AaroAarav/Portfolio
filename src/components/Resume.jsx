import { Download, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';

export function Resume() {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="resume-heading"
                className="text-2xl font-bold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Resume
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                One-page PDF copy prepared for public sharing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={resumeUrl}
                download={profile.resumeFilename}
                className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Open PDF
              </a>
            </div>
          </div>

          {/* Embedded PDF preview on desktop only; hidden on mobile */}
          <div
            className="mt-6 hidden overflow-hidden rounded-lg border md:block"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <iframe
              src={`${resumeUrl}#view=FitH`}
              title="Aarav Resume PDF preview"
              loading="lazy"
              className="h-[640px] w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
