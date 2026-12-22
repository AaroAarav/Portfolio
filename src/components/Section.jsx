/**
 * Shared section wrapper. `tone="alt"` switches to the alternate surface so
 * consecutive sections are distinguishable without decoration.
 */
export function Section({ id, tone = 'base', className = '', children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`section ${tone === 'alt' ? 'section-alt' : ''} ${className}`}
    >
      <div className="page-container">{children}</div>
    </section>
  );
}

export function SectionHeader({ id, title, description, children }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 id={`${id}-heading`} className="section-title">
          {title}
        </h2>
        {description && <p className="section-lead">{description}</p>}
      </div>
      {children}
    </div>
  );
}
