import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found | Noor El Alfi";
    // The host serves this app with HTTP 200 for any path, so tell crawlers not to index it.
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <section aria-labelledby="not-found-title" className="relative isolate mx-auto max-w-3xl overflow-hidden py-20 text-center sm:py-28">
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-8 -z-10 font-display text-[11rem] font-extrabold leading-none tracking-[-0.08em] text-line/60 sm:text-[15rem]">404</span>
      <p className="eyebrow">404 / Wrong turn</p>
      <h1 id="not-found-title" className="mt-5 text-4xl font-extrabold tracking-[-0.045em] text-ink sm:text-5xl">That page does not exist</h1>
      <p className="mx-auto mt-5 max-w-lg text-lead text-muted">
        The link may be old or mistyped. The projects and write-ups are one click away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="button-primary">Go to the home page</Link>
        <Link to="/blog" className="button-secondary">Read the blog</Link>
      </div>
    </section>
  );
}

export default NotFound;
