import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const hasLinkedin =
    Boolean(profile.contact.linkedin) &&
    !profile.contact.linkedin.includes('[ADD MY LINKEDIN URL]');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Contact
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm" style={{ color: 'var(--text-secondary)' }}>
            Open to software engineering, backend, and AI/ML roles. The fastest way to reach me is
            email.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-2 rounded-md border px-3.5 py-2"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-2 font-mono text-sm font-medium hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Mail className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                {profile.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded border px-2 py-1 font-mono text-xs transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: copied ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            {hasLinkedin && (
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            )}
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
