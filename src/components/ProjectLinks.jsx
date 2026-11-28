import React from "react";
import { Link } from "react-router-dom";

const linkClass =
  "group/link inline-flex min-h-10 items-center gap-1.5 rounded-lg py-2 text-sm font-bold text-brand-700 underline decoration-brand-300/60 underline-offset-4 transition-colors hover:text-ink hover:decoration-current dark:text-brand-300 dark:hover:text-signal";

/** A project's links: `to` stays in the app, `href` opens in a new tab. */
function ProjectLinks({ links }) {
  if (!links?.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-t border-line/70 pt-3">
      {links.map((link) =>
        link.to ? (
          <Link key={link.label} to={link.to} className={linkClass}>
            {link.label} <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-0.5">→</span>
          </Link>
        ) : (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ),
      )}
    </div>
  );
}

export default ProjectLinks;
