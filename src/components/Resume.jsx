import { Download, ExternalLink, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';

export function Resume() {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-10 md:py-14">
      <div className="page-container">
        <Reveal>
          <div className="card flex flex-col gap-5 p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span
                className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-lg border sm:inline-flex"
                style={{
                  borderColor: 'var(--accent-border)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
                aria-hidden="true"
              >
                <FileText className="h-6 w-6" />
              </span>
              <div>
                <h2 id="resume-heading" className="section-title">
                  Resume
                </h2>
                <p className="mt-1 text-base" style={{ color: 'var(--text-secondary)' }}>
                  One-page PDF copy prepared for public sharing.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href={resumeUrl} download={profile.resumeFilename} className="btn btn-primary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Open PDF
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
