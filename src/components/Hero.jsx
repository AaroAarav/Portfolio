import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { profile } from '../data/profile';

const EASE = [0.22, 1, 0.36, 1];

const PATTERN_MODES = {
  conflict: {
    label: 'Conflict',
    steps: [
      {
        num: '1',
        title: 'LLM proposes',
        detail: '"paune teen, 1 hr" -> 14:45–15:45',
        tone: 'proposed',
      },
      {
        num: '2',
        title: 'Code validates',
        detail: 'overlaps() -> busy 14:00–15:00',
        tone: 'verified',
      },
      {
        num: '3',
        title: 'System decides',
        detail: 'Blocked · 2 alternatives ranked',
        tone: 'blocked',
      },
    ],
  },
  valid: {
    label: 'Valid',
    steps: [
      {
        num: '1',
        title: 'LLM proposes',
        detail: '"11:30 for 45 min" -> Intent JSON',
        tone: 'proposed',
      },
      {
        num: '2',
        title: 'Code validates',
        detail: 'timeparse + room lock -> pass',
        tone: 'verified',
      },
      {
        num: '3',
        title: 'System decides',
        detail: 'CONFIRMED · 4-digit PIN + .ics',
        tone: 'verified',
      },
    ],
  },
};

function EngineeringPatternCard({ onOpenRoomBot }) {
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState('conflict');
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return undefined;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2200);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused, mode]);

  const current = PATTERN_MODES[mode];

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setActiveStep(0);
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.14, ease: EASE }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border border-[var(--rule)] rounded-[8px] bg-[var(--bg-subtle)] p-5 sm:p-6"
    >
      {/* Header + compact Valid/Conflict toggle */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] pb-3.5">
        <span className="text-[0.875rem] font-semibold text-[var(--ink)]">
          Engineering pattern
        </span>

        <div
          className="inline-flex border border-[var(--rule)] rounded-[5px] bg-[var(--bg)] p-0.5 font-mono text-[0.72rem]"
          role="group"
          aria-label="Preview pattern outcome"
        >
          {Object.entries(PATTERN_MODES).map(([key, cfg]) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => handleModeSwitch(key)}
                className="relative cursor-pointer border-0 bg-transparent px-2.5 py-1 text-[0.72rem] font-medium transition-colors"
                style={{ color: active ? 'var(--bg)' : 'var(--ink-secondary)' }}
              >
                {active ? (
                  <m.span
                    layoutId="hero-mode-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[4px] bg-[var(--ink)]"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{cfg.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-step vertical animated pipeline */}
      <div className="relative mt-5 space-y-4">
        {/* Subtle vertical track centered through step circles (6px button pad + 16px radius) */}
        <div
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-[21.5px] w-px bg-[var(--rule-strong)]"
        />
        <m.div
          aria-hidden="true"
          className="absolute top-5 left-[21.5px] w-[1.5px] origin-top"
          animate={{
            height: activeStep === 0 ? '0%' : activeStep === 1 ? '44%' : '82%',
            backgroundColor: activeStep === 0 ? 'var(--proposed)' : 'var(--verified)',
          }}
          transition={{ duration: 0.45, ease: EASE }}
        />

        {current.steps.map((step, idx) => {
          const isCurrent = activeStep === idx;
          const isReached = activeStep >= idx;
          const isProposed = step.tone === 'proposed';
          const isVerified = step.tone === 'verified';

          const circleBorderStyle = isProposed ? 'dashed' : 'solid';
          const circleBorderColor = isReached
            ? isProposed
              ? 'var(--proposed-border)'
              : isVerified
                ? 'var(--verified-border)'
                : 'var(--ink)'
            : 'var(--rule-strong)';

          const titleColor = isCurrent
            ? isProposed
              ? 'var(--proposed)'
              : isVerified
                ? 'var(--verified)'
                : 'var(--ink)'
            : 'var(--ink)';

          return (
            <button
              key={`${mode}-${step.num}`}
              type="button"
              onClick={() => setActiveStep(idx)}
              className="relative flex w-full cursor-pointer items-start gap-3.5 rounded-[6px] border-0 bg-transparent p-1.5 text-left transition-colors hover:bg-[var(--bg-panel)]"
            >
              <m.span
                animate={{
                  scale: isCurrent ? 1.08 : 1,
                }}
                transition={{ duration: 0.25, ease: EASE }}
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg)] font-mono text-[0.78rem] font-semibold"
                style={{
                  borderWidth: '1.5px',
                  borderStyle: circleBorderStyle,
                  borderColor: circleBorderColor,
                  color: isCurrent ? titleColor : 'var(--ink-secondary)',
                }}
              >
                {step.num}
              </m.span>

              <span className="min-w-0 pt-0.5">
                <span
                  className="block font-mono text-[0.875rem] font-semibold leading-snug transition-colors"
                  style={{ color: titleColor }}
                >
                  {step.title}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={`${mode}-${step.detail}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.18 }}
                    className="mt-0.5 block font-mono text-[0.76rem] text-[var(--ink-secondary)]"
                  >
                    {step.detail}
                  </m.span>
                </AnimatePresence>
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer link straight into RoomBot's expandable simulator */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--rule)] pt-3.5 text-[0.8125rem]">
        <span className="flex items-center gap-3 text-[0.75rem] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-4 border-[1.5px] border-dashed border-[var(--proposed-border)]"
            />
            Proposed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-4 border-[1.5px] border-solid border-[var(--verified-border)]"
            />
            Verified
          </span>
        </span>

        <button
          type="button"
          onClick={onOpenRoomBot}
          className="quiet-link cursor-pointer border-0 bg-transparent p-0 text-[0.8125rem] font-medium"
        >
          Try in RoomBot &darr;
        </button>
      </div>
    </m.div>
  );
}

export function Hero({ onOpenRoomBot }) {
  const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFilename}`;

  return (
    <section id="top" className="border-b border-[var(--rule)] py-12 sm:py-16 lg:py-20">
      <div className="rail grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
        {/* Left: Calm, spacious introduction */}
        <div>
          <m.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            className="m-0 text-[0.875rem] text-[var(--ink-muted)]"
          >
            {profile.statusLine} · {profile.location}
          </m.p>

          <m.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05, ease: EASE }}
            className="mt-3 mb-0 text-[2.5rem] sm:text-[3.25rem] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--ink)]"
          >
            {profile.name}
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1, ease: EASE }}
            className="mt-3 mb-0 text-[1.125rem] sm:text-[1.25rem] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--ink)]"
          >
            {profile.headline}
          </m.p>

          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.15, ease: EASE }}
            className="mt-4 mb-0 max-w-[54ch] text-[1rem] sm:text-[1.0625rem] leading-[1.6] text-[var(--ink-secondary)]"
          >
            {profile.intro}
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.2, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="btn-solid">
              View Work
              <span aria-hidden="true">&darr;</span>
            </a>
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Resume (PDF)
            </a>
            <div className="flex items-center gap-4 pl-1 text-[0.9375rem]">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link"
              >
                GitHub
              </a>
              <a href={`mailto:${profile.contact.email}`} className="quiet-link">
                Email
              </a>
            </div>
          </m.div>
        </div>

        {/* Right: Clean animated engineering pattern diagram */}
        <EngineeringPatternCard onOpenRoomBot={onOpenRoomBot} />
      </div>
    </section>
  );
}
