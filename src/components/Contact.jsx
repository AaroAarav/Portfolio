import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Reveal } from './Reveal';
import { Section, SectionHeader } from './Section';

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
    <Section id="contact" tone="alt" className="border-b-0">
      <Reveal>
        <SectionHeader
          id="contact"
          title="Contact"
          description="Open to software engineering, backend, and AI/ML roles. The fastest way to reach me is email."
        />

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="card inline-flex max-w-full items-center gap-1 py-1 pr-1 pl-4">
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex min-h-11 min-w-0 items-center gap-2 font-mono text-[0.9375rem] font-medium underline decoration-transparent underline-offset-4 hover:decoration-current"
              style={{ color: 'var(--text-primary)' }}
            >
              <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <span className="truncate">{profile.contact.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="action-link shrink-0"
              style={{ color: copied ? 'var(--accent)' : undefined }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>

          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>

          {hasLinkedin && (
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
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
    </Section>
  );
}
