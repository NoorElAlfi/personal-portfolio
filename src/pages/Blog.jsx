import React from "react";
import { Link } from "react-router-dom";
import { posts } from "../data/posts";
import useDocumentTitle from "../lib/useDocumentTitle";
import { BLOG_TITLE } from "../lib/siteMeta";

const dateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatDate(date) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

function BlogCard({ post, index }) {
  const lead = index === 0;
  return (
    <li className={lead ? "blog-entry-lead" : "blog-entry"}>
      <article className={`blog-card interactive-card group ${lead ? "blog-card-lead" : ""}`}>
        <div className="flex items-center justify-between gap-4 font-mono text-micro uppercase tracking-[0.12em] text-faint">
          <span className="flex items-center gap-2"><span aria-hidden="true" className="blog-index-dot" />{String(index + 1).padStart(2, "0")} / Note</span>
          <time dateTime={String(post.date)}>{formatDate(post.date)}</time>
        </div>
        <h2 className={`mt-6 font-bold tracking-[-0.045em] text-ink ${lead ? "max-w-3xl text-3xl sm:text-4xl" : "text-xl leading-snug"}`}>
          <Link to={`/blog/${post.slug}`} className="stretched-link rounded-sm transition-colors hover:text-brand-700 focus-visible:text-brand-700 dark:hover:text-brand-300 dark:focus-visible:text-brand-300">
            {post.title}
          </Link>
        </h2>
        <p className={`mt-4 text-sm leading-7 text-muted ${lead ? "max-w-3xl sm:text-base" : ""}`}>{post.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
          {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
        </div>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="font-mono text-micro font-semibold uppercase tracking-[0.12em] text-brand-700 dark:text-brand-300">Read the write-up</span>
          <span aria-hidden="true" className="blog-arrow">→</span>
        </div>
      </article>
    </li>
  );
}

function Blog() {
  useDocumentTitle(BLOG_TITLE);
  return (
    <section aria-labelledby="blog-title" className="blog-index-page py-10 sm:py-16">
      <div className="section-heading border-t border-line pt-6">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">Engineering notes</p>
          <span className="font-mono text-micro uppercase tracking-[0.12em] text-faint">{String(posts.length).padStart(2, "0")} published notes</span>
        </div>
        <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h1 id="blog-title" className="blog-masthead-title text-ink">Blog<span className="text-brand-600 dark:text-signal">.</span></h1>
          <p className="max-w-xl text-base leading-7 text-muted md:mb-3 md:text-right">
            Technical write-ups on personal projects: approach, what broke, and what actually worked.
          </p>
        </div>
      </div>
      <ul className="blog-grid mt-10 list-none p-0">
        {posts.map((post, index) => <BlogCard key={post.slug} post={post} index={index} />)}
      </ul>
    </section>
  );
}

export default Blog;
