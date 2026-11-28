import React from 'react';

function Section({ id, title, subtitle, eyebrow, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="site-section py-14 sm:py-20">
      <div className="section-heading mb-8 border-t border-line pt-5 sm:mb-10">
        <span className="eyebrow">{eyebrow || id.replaceAll('-', ' ')}</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id={`${id}-title`} className="text-section font-bold tracking-[-0.035em] text-ink">{title}</h2>
          {subtitle && <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-right">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export default Section;
