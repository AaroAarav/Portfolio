import { useState } from 'react';
import { m } from 'motion/react';
import { profile } from '../data/profile';

const EASE = [0.22, 1, 0.36, 1];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <section id="contact" className="section-block pb-16">
      <div className="rail">
        <h2 className="section-heading m-0">Contact</h2>

        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="measure mt-6"
        >
          <p className="m-0 text-[0.9375rem] leading-[1.65] text-[var(--ink-secondary)]">
            Based in {profile.location}. The fastest way to reach me is email.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]">
            <span className="inline-flex items-center gap-3">
              <a href={`mailto:${profile.contact.email}`} className="quiet-link font-medium">
                {profile.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer border-0 bg-transparent p-0 text-[0.875rem] text-[var(--ink-muted)] underline decoration-[var(--rule-strong)] underline-offset-4 hover:text-[var(--ink)]"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </span>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              GitHub
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              LinkedIn
            </a>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              Resume (PDF)
            </a>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>
        </m.div>
      </div>
    </section>
  );
}
