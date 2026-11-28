import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { parse } from 'yaml';
import rawPosts from '../../content/posts.yml?raw';
import useDocumentTitle from '../lib/useDocumentTitle';
import { pageTitle } from '../lib/siteMeta';

const postRegistry = [...parse(rawPosts)].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : 0,
);

const dateFormatter = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

function headingId(heading, index) {
  const base = heading.textContent
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `section-${index + 1}`;
  let id = base;
  let suffix = 2;
  while (document.getElementById(id) && document.getElementById(id) !== heading) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  return id;
}

function TocLinks({ headings, onClick }) {
  return (
    <ul className="mt-3 space-y-1">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            onClick={onClick}
            className="flex min-h-10 items-start rounded-lg px-3 py-2 text-xs leading-5 text-muted transition-colors hover:bg-surface-raised hover:text-ink"
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

function PostNavigation({ currentSlug }) {
  const index = postRegistry.findIndex((post) => post.slug === currentSlug);
  if (index < 0) return null;
  const previous = index > 0 ? postRegistry[index - 1] : null;
  const next = index < postRegistry.length - 1 ? postRegistry[index + 1] : null;
  if (!previous && !next) return null;

  const linkClass = 'group flex min-w-0 flex-col rounded-xl border border-line bg-surface p-4 transition-colors hover:border-brand-400 hover:bg-surface-raised';
  return (
    <nav aria-label="Previous and next write-ups" className="mt-14 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
      {previous ? (
        <Link to={`/blog/${previous.slug}`} rel="prev" className={linkClass}>
          <span className="font-mono text-micro uppercase tracking-[0.12em] text-faint">← Previous</span>
          <span className="mt-2 text-sm font-semibold leading-6 text-ink">{previous.title}</span>
        </Link>
      ) : <span aria-hidden="true" className="hidden sm:block" />}
      {next && (
        <Link to={`/blog/${next.slug}`} rel="next" className={`${linkClass} sm:text-right`}>
          <span className="font-mono text-micro uppercase tracking-[0.12em] text-faint">Next →</span>
          <span className="mt-2 text-sm font-semibold leading-6 text-ink">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

function PostLayout({ title, subtitle, children }) {
  useDocumentTitle(pageTitle(title));
  const location = useLocation();
  const bodyRef = useRef(null);
  const mobileTocRef = useRef(null);
  const [headings, setHeadings] = useState([]);
  const currentSlug = location.pathname.split('/').filter(Boolean).pop();
  const metadata = postRegistry.find((post) => post.slug === currentSlug);

  useEffect(() => {
    let createdIds = false;
    const nodes = Array.from(bodyRef.current?.querySelectorAll('h2') ?? [])
      .filter((heading) => !heading.closest('.not-prose'));
    const nextHeadings = nodes.map((heading, index) => {
      if (!heading.id) {
        heading.id = headingId(heading, index);
        createdIds = true;
      }
      return { id: heading.id, text: heading.textContent };
    });
    setHeadings(nextHeadings);
    // ScrollManager runs before these client-generated IDs exist on a direct/cross-post hash URL.
    if (createdIds && location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      target?.scrollIntoView({ behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  const closeMobileToc = () => {
    if (mobileTocRef.current) mobileTocRef.current.open = false;
  };

  return (
    <article className="mx-auto max-w-[69rem] py-10 sm:py-14">
      <header className="max-w-4xl border-b border-line pb-9">
        <Link to="/blog" className="inline-flex min-h-10 items-center rounded-lg py-2 font-mono text-xs font-semibold text-brand-700 underline decoration-brand-300/60 underline-offset-4 hover:text-ink dark:text-brand-300">
          ← Back to Blog
        </Link>
        {metadata && (
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-micro uppercase tracking-[0.12em] text-faint">
            <time dateTime={String(metadata.date)}>{dateFormatter.format(new Date(`${metadata.date}T00:00:00Z`))}</time>
            <span aria-hidden="true">/</span>
            <span>Research & engineering notes</span>
          </div>
        )}
        <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-ink sm:text-[2.75rem] sm:leading-[1.08]">{title}</h1>
        {subtitle && <p className="mt-5 max-w-3xl text-lead text-muted">{subtitle}</p>}
        {metadata?.tags?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {metadata.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </div>
        )}
      </header>

      {headings.length > 1 && (
        <details ref={mobileTocRef} className="mt-7 rounded-xl border border-line bg-surface p-4 xl:hidden">
          <summary className="cursor-pointer rounded-lg font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">On this page <span className="text-faint">({headings.length})</span></summary>
          <TocLinks headings={headings} onClick={closeMobileToc} />
        </details>
      )}

      <div className="mt-8 xl:grid xl:grid-cols-[minmax(0,48rem)_12rem] xl:justify-between xl:gap-12">
        <div className="min-w-0 max-w-3xl">
          <div ref={bodyRef} className="prose-post">{children}</div>
          <PostNavigation currentSlug={currentSlug} />
        </div>

        {headings.length > 1 && (
          <aside className="hidden xl:block">
            <nav aria-label="On this page" className="sticky top-28 border-l border-line pl-4">
              <p className="px-3 font-mono text-micro font-semibold uppercase tracking-[0.13em] text-faint">On this page</p>
              <TocLinks headings={headings} />
            </nav>
          </aside>
        )}
      </div>
    </article>
  );
}

export default PostLayout;
