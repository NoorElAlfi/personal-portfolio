import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { parse } from "yaml";
import rawFaq from "../../content/faq.yml?raw";
import RichText from "../lib/richText";

const faq = parse(rawFaq);

/**
 * Short answers to the usual first questions, at the bottom of the page and collapsed twice: the
 * whole section opens from one header, and each question opens on its own. The question is the
 * heading, and each entry has its own id (#faq-<id>) so "Ask this site" can link straight to one;
 * a link to anything inside a closed section opens every closed level above it and scrolls there.
 * The text stays in the page markup while closed, so it is still indexed and searchable.
 */
function Faq() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    const section = target.id === "faq" ? target.querySelector("details") : null;
    let opened = false;
    for (let el = section ?? target; el; el = el.parentElement?.closest("details")) {
      if (el.tagName === "DETAILS" && !el.open) {
        el.open = true;
        opened = true;
      }
    }
    if (opened) target.scrollIntoView();
  }, [hash]);

  return (
    <section id="faq" aria-labelledby="faq-title" className="site-section py-14 sm:py-20">
      <div className="section-heading mb-8 border-t border-line pt-5">
        <span className="eyebrow">07 / Hiring details</span>
      </div>
      <details className="faq-shell group/faq rounded-2xl border border-line bg-surface shadow-card">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 sm:p-7">
          <div>
            <h2 id="faq-title" className="text-section font-bold tracking-[-0.035em] text-ink">Hiring FAQ</h2>
            <p className="mt-2 text-sm text-muted">
              Short answers to the usual first questions ({faq.length}). Tap to open.
            </p>
          </div>
          <span aria-hidden="true" className="faq-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xl text-muted transition-transform group-open/faq:rotate-45">
            +
          </span>
        </summary>
        <div className="space-y-3 border-t border-line p-4 sm:p-6">
          {faq.map((item) => (
            <details
              key={item.id}
              id={`faq-${item.id}`}
              className="group/q rounded-xl border border-line bg-surface-raised p-4 sm:p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg">
                <h3 className="font-semibold text-ink">{item.question}</h3>
                <span aria-hidden="true" className="shrink-0 font-mono text-lg text-muted transition-transform group-open/q:rotate-45">
                  +
                </span>
              </summary>
              {String(item.answer)
                .split(/\n\n/)
                .map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-7 text-muted">
                    <RichText text={paragraph} />
                  </p>
                ))}
            </details>
          ))}
        </div>
      </details>
    </section>
  );
}

export default Faq;
