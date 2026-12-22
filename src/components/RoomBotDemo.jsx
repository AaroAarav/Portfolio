import { useMemo, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  ROOMBOT_CONFIG,
  ROOMBOT_SCENARIOS,
  SCRIPTED_BOOKINGS,
  evaluateRoomBotIntent,
} from '../data/roombotDemo';

const EASE = [0.22, 1, 0.36, 1];

function IntentJson({ intent }) {
  const entries = Object.entries(intent);
  return (
    <pre className="m-0 overflow-x-auto text-[0.68rem] sm:text-[0.78rem] leading-[1.55] text-[var(--ink)]">
      <code>
        {'{\n'}
        {entries.map(([key, val], index) => {
          const isLast = index === entries.length - 1;
          const isNull = val === null;
          const formatted =
            typeof val === 'string'
              ? `"${val}"`
              : val === null
                ? 'null'
                : String(val);
          return (
            <span key={key} className="block">
              {'  '}
              <span className="text-[var(--ink-muted)]">&quot;{key}&quot;</span>
              <span className="text-[var(--ink-muted)]">: </span>
              <span className={isNull ? 'text-[var(--ink-muted)]' : 'text-[var(--ink)] font-medium'}>
                {formatted}
              </span>
              {isLast ? '' : ','}
            </span>
          );
        })}
        {'}'}
      </code>
    </pre>
  );
}

export function RoomBotDemo() {
  const [activeId, setActiveId] = useState(ROOMBOT_SCENARIOS[0].id);

  const scenario = useMemo(
    () => ROOMBOT_SCENARIOS.find((s) => s.id === activeId) || ROOMBOT_SCENARIOS[0],
    [activeId]
  );

  const decision = useMemo(() => evaluateRoomBotIntent(scenario.intent), [scenario]);

  const huddleBooking = SCRIPTED_BOOKINGS.find((b) => b.room_id === ROOMBOT_CONFIG.kioskRoomId);

  return (
    <div
      aria-label="RoomBot interactive simulation"
      className="border border-[var(--rule)] rounded-[6px] bg-[var(--bg)] p-4 sm:p-5 font-mono"
    >
      {/* Simulation header & scripted kiosk state */}
      <div className="flex flex-col gap-1 border-b border-[var(--rule)] pb-3 md:flex-row md:items-baseline md:justify-between">
        <div className="text-[0.8125rem] font-semibold text-[var(--ink)]">
          Interactive simulation{' '}
          <span className="font-normal text-[var(--ink-muted)]">(client-side scripted data)</span>
        </div>
        <div className="text-[0.72rem] sm:text-[0.75rem] text-[var(--ink-muted)] tabular-nums">
          Huddle A (4 seats) · {ROOMBOT_CONFIG.nowDisplay} · 09:00–19:00
        </div>
      </div>

      <div className="mt-2.5 text-[0.72rem] sm:text-[0.75rem] leading-[1.5] text-[var(--ink-secondary)]">
        <span className="text-[var(--ink-muted)]">Busy today: </span>
        Huddle A 2:00–3:00 PM ({huddleBooking?.booker_name}, CONFIRMED) · Studio C 2:30–3:30 PM ·
        Boardroom B 4:00–5:00 PM
      </div>

      {/* Request picker + spoken utterance */}
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-2 shrink-0"
          role="group"
          aria-label="Choose a booking request"
        >
          {ROOMBOT_SCENARIOS.map((item) => {
            const isSelected = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveId(item.id)}
                className="demo-tab font-mono"
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={scenario.id}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="border-l-2 border-[var(--rule-strong)] pl-3 min-w-0 lg:flex-1 lg:ml-3"
          >
            <p className="m-0 text-[0.84rem] sm:text-[0.875rem] font-medium text-[var(--ink)] break-words">
              &gt; &ldquo;{scenario.utterance}&rdquo;
            </p>
            {scenario.gloss ? (
              <p className="mt-0.5 mb-0 text-[0.72rem] text-[var(--ink-muted)]">{scenario.gloss}</p>
            ) : null}
          </m.div>
        </AnimatePresence>
      </div>

      {/* Propose vs Decide boundary */}
      <div className="mt-4 grid grid-cols-1 gap-3.5 lg:grid-cols-2" aria-live="polite">
        {/* Left: Model proposes (dashed #6B4EE6) */}
        <div className="frame-proposed p-3.5 sm:p-4">
          <div className="mb-2.5 flex items-baseline justify-between gap-2 border-b border-[var(--rule)] pb-2 text-[0.72rem] sm:text-[0.75rem]">
            <span className="label-proposed font-semibold">Model proposes</span>
            <span className="text-[var(--ink-muted)]">Intent · schemas.py</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={scenario.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <IntentJson intent={scenario.intent} />
            </m.div>
          </AnimatePresence>
        </div>

        {/* Right: Tested code decides (solid #0F7B55) */}
        <div className="frame-verified flex flex-col justify-between p-3.5 sm:p-4">
          <div>
            <div className="mb-2.5 flex items-baseline justify-between gap-2 border-b border-[var(--rule)] pb-2 text-[0.72rem] sm:text-[0.75rem]">
              <span className="label-verified font-semibold">Tested code decides</span>
              <span className="text-[var(--ink-muted)]">core/*.py</span>
            </div>

            <ul className="m-0 list-none space-y-2 p-0 text-[0.75rem] sm:text-[0.78rem] leading-[1.45]">
              {decision.checks.map((check, idx) => (
                <m.li
                  key={`${scenario.id}-${check.rule}`}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.055, ease: EASE }}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={
                        check.passed
                          ? 'label-verified font-semibold shrink-0'
                          : 'font-semibold text-[var(--ink)] shrink-0'
                      }
                    >
                      {check.passed ? '[pass]' : '[fail]'}
                    </span>
                    <span className="font-medium text-[var(--ink)] break-words">{check.rule}</span>
                  </div>
                  <div className="pl-[3.6rem] text-[0.72rem] text-[var(--ink-secondary)] break-words">
                    {check.detail}
                  </div>
                </m.li>
              ))}
            </ul>
          </div>

          <m.div
            key={`${scenario.id}-verdict`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.2, ease: EASE }}
            className="mt-3.5 border-t border-[var(--rule)] pt-2.5 text-[0.75rem] sm:text-[0.78rem]"
          >
            <p
              className={
                decision.accepted
                  ? 'm-0 font-semibold label-verified'
                  : 'm-0 font-semibold text-[var(--ink)]'
              }
            >
              {decision.verdict}
            </p>
            <p className="mt-1 mb-0 text-[0.72rem] leading-[1.5] text-[var(--ink-secondary)]">
              {decision.reason}
            </p>

            {decision.alternatives.length > 0 ? (
              <div className="mt-2.5 border-t border-[var(--rule)] pt-2 text-[0.72rem]">
                <div className="text-[var(--ink-muted)]">find_alternatives() (max 2):</div>
                <ul className="mt-1 mb-0 list-none space-y-0.5 p-0 text-[var(--ink)]">
                  {decision.alternatives.map((opt) => (
                    <li key={opt.id}>
                      <span className="text-[var(--ink-muted)]">{opt.id}</span> · {opt.label}{' '}
                      <span className="text-[var(--ink-muted)]">({opt.kind})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-2 mb-0 text-[0.72rem] leading-[1.5] text-[var(--ink-muted)]">
                {decision.stateTransition}
              </p>
            )}
          </m.div>
        </div>
      </div>

      {/* Semantic key */}
      <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[var(--rule)] pt-2.5 text-[0.72rem] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-5 border-[1.5px] border-dashed border-[var(--proposed-border)]"
          />
          <span className="label-proposed">Proposed</span> (untrusted LLM output)
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-5 border-[1.5px] border-solid border-[var(--verified-border)]"
          />
          <span className="label-verified">Verified</span> (deterministic rules)
        </span>
      </div>
    </div>
  );
}
