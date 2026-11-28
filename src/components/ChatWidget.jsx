import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { createSearcher, tokenize } from "../lib/chatSearch";

const SUGGESTIONS = [
  "What is Paper Updater?",
  "What does the VLM workspace study test?",
  "How does EMU decide whether a trial is compromised?",
  "When do you expect to graduate?",
];

const LINK = /(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

/** The words of a passage that match the question, marked. Built as React elements: nothing is parsed as HTML. */
function Marked({ text, terms }) {
  if (!terms?.length) return text;
  const wanted = new Set(terms);
  return text.split(/(\s+)/).map((word, i) =>
    word.trim() && tokenize(word).some((t) => wanted.has(t)) ? (
      <mark key={i} className="rounded bg-brand-200 px-0.5 text-slate-900 dark:bg-brand-800/70 dark:text-white">
        {word}
      </mark>
    ) : (
      word
    ),
  );
}

/** Plain text with URLs and email addresses as links, and the matched words marked. */
function Linkified({ text, terms }) {
  const parts = text.split(LINK);
  return parts.map((part, i) => {
    if (i % 2 === 0) return <Marked key={i} text={part} terms={terms} />;
    const href = part.includes("@") && !part.startsWith("http") ? `mailto:${part}` : part.replace(/[.,;)]+$/, "");
    return (
      <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="font-medium text-brand-600 underline dark:text-brand-400">
        {part}
      </a>
    );
  });
}

function sourceLabel(chunk) {
  return chunk.title === chunk.context ? chunk.title : `${chunk.context} › ${chunk.title}`;
}

function ChatWidget() {
  const navigate = useNavigate();
  const [searcher, setSearcher] = useState(null);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const resultsId = useId();

  // The index is a static file. If it is not there (a build where chat is off), show nothing at all.
  useEffect(() => {
    let cancelled = false;
    fetch("/chat-index.json", { cache: "no-cache" })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((index) => {
        if (!cancelled && Array.isArray(index?.chunks) && index.chunks.length) setSearcher(createSearcher(index));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Dock the launcher into the footer (after the Email link) while the footer is on screen, so it
  // never floats over the footer; elsewhere it stays fixed in the corner.
  const [dockSlot, setDockSlot] = useState(null);
  useEffect(() => {
    if (!searcher) return undefined;
    const slot = document.getElementById("chat-launcher-slot");
    if (!slot || typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(([entry]) => setDockSlot(entry.isIntersecting ? slot : null));
    obs.observe(slot);
    return () => obs.disconnect();
  }, [searcher]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const ask = useCallback(
    (text) => {
      const q = text.trim();
      if (!q || !searcher) return;
      setAsked(q);
      setResult(searcher.search(q));
    },
    [searcher],
  );

  // Open a cited page; a #section link needs an explicit scroll because the route may not change.
  const go = (event, url) => {
    event.preventDefault();
    const hash = url.split("#")[1];
    navigate(url); // keep the #hash in the location: the FAQ opens the entry it names
    setOpen(false);
    if (hash) {
      window.setTimeout(() => {
        document.documentElement.style.scrollBehavior = "auto";
        document.getElementById(hash)?.scrollIntoView();
        document.documentElement.style.scrollBehavior = "";
      }, 60);
    }
  };

  if (!searcher) return null;

  const launcher = (
    <button
      ref={launcherRef}
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-haspopup="dialog"
      aria-expanded={open}
      className={`chat-launcher ${dockSlot ? "" : "fixed bottom-4 right-4 z-40"} rounded-full border border-signal bg-signal px-5 py-3 text-sm font-bold text-[#17200d] transition hover:-translate-y-0.5`}
    >
      Ask this site
    </button>
  );

  return (
    <>
      {dockSlot ? createPortal(launcher, dockSlot) : launcher}

      {open && (
        <div
          role="dialog"
          aria-label="Ask this site"
          className="fixed bottom-[5.25rem] right-4 z-40 flex max-h-[min(38rem,calc(100dvh_-_7rem))] w-[min(27rem,calc(100vw_-_2rem))] flex-col overflow-hidden rounded-2xl border border-line border-t-2 border-t-signal bg-surface-raised text-left shadow-lift"
        >
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Ask this site</h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                It searches this site&apos;s own text and shows the passages it finds. No AI model is involved.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(question);
            }}
            className="flex gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800"
          >
            <label htmlFor={`${resultsId}-q`} className="sr-only">
              Your question
            </label>
            <input
              id={`${resultsId}-q`}
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={200}
              placeholder="What is Paper Updater?"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Ask
            </button>
          </form>

          <div id={resultsId} aria-live="polite" className="overflow-y-auto px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
            {!result && (
              <div>
                <p className="text-slate-600 dark:text-slate-400">Try one of these:</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuestion(s);
                          ask(s);
                        }}
                        className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-brand-400 hover:text-brand-700 dark:border-slate-600 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-600 dark:text-slate-400">
                  You asked: <span className="normal-case tracking-normal text-slate-800 dark:text-slate-200">{asked}</span>
                </p>

                {result.refused ? (
                  <>
                    <p className="mt-3 rounded-lg bg-slate-100 p-3 text-slate-800 dark:bg-slate-800 dark:text-slate-100">{result.message}</p>
                    {result.reason !== "personal-details" && (
                      <div className="mt-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-600 dark:text-slate-400">Did you mean</p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {(searcher.suggest(asked).map((s) => s.title).concat(SUGGESTIONS)).filter((t, i, all) => all.indexOf(t) === i).slice(0, 4).map((title) => (
                            <li key={title}>
                              <button
                                type="button"
                                onClick={() => {
                                  setQuestion(title);
                                  ask(title);
                                }}
                                className="rounded-full border border-slate-300 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:border-brand-400 hover:text-brand-700 dark:border-slate-600 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
                              >
                                {title}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <article className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-600 dark:text-slate-400">Source</p>
                      <h3 className="mt-1 text-sm font-semibold">
                        <a
                          href={result.answer.chunk.url}
                          onClick={(event) => go(event, result.answer.chunk.url)}
                          className="text-brand-700 underline dark:text-brand-300"
                        >
                          {sourceLabel(result.answer.chunk)}
                        </a>
                      </h3>
                      <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">Passage from this page, shown verbatim:</p>
                      <blockquote className="mt-2 space-y-2 border-l-2 border-slate-300 pl-3 dark:border-slate-600">
                        {result.answer.paragraphs.map((paragraph, i) => (
                          <p key={i} className="leading-relaxed text-slate-800 dark:text-slate-100">
                            <Linkified text={paragraph} terms={result.answer.terms} />
                          </p>
                        ))}
                      </blockquote>
                    </article>

                    {result.more.length > 0 && (
                      <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-600 dark:text-slate-400">Also on this site</p>
                        <ul className="mt-2 space-y-2">
                          {result.more.map((item) => (
                            <li key={item.chunk.id}>
                              <a
                                href={item.chunk.url}
                                onClick={(event) => go(event, item.chunk.url)}
                                className="font-medium text-brand-700 underline dark:text-brand-300"
                              >
                                {sourceLabel(item.chunk)}
                              </a>
                              <span className="block text-xs text-slate-600 dark:text-slate-400">
                                {item.paragraphs[0].length > 150 ? `${item.paragraphs[0].slice(0, 150)}…` : item.paragraphs[0]}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default ChatWidget;
