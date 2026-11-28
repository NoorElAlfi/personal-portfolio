import React, { useId, useState } from "react";

const COHORTS = [
  {
    name: "Historical",
    title: "Gold outcomes caught · no judge",
    denominator: 404,
    rows: [["Hybrid", 143], ["BM25", 142], ["Embeddings", 130], ["HF upvotes", 6]],
    note: "Hybrid vs HF: p < 0.001. Against embeddings: p = 0.15; against BM25: p = 1.00. Superiority over either retrieval baseline was not established.",
    source: "Source: historical evaluation documentation. Personal ratings disabled.",
  },
  {
    name: "Judge sample",
    title: "Gold outcomes caught · selected historical sample",
    denominator: 53,
    rows: [["DeepSeek judge", 27], ["No judge", 23], ["Embeddings", 16]],
    note: "Against embeddings, Holm-adjusted p = 0.0255; with day clustering, adjusted p = 0.0977. The inference depends on how the sample is treated.",
    source: "Source: judge evaluation documentation. A different cohort from the initial replay.",
  },
  {
    name: "Live pilot",
    title: "Human labels · separate denominators",
    rows: [["Relevant digest picks", 23, 25, "92%"], ["Judge–user matches", 36, 50, "72%"]],
    note: "Topic κ: −0.190 to 0.412, below the 0.6 target. Shortlist filtering and class imbalance limit interpretation.",
    source: "Source: blind-label agreement report and evaluation documentation.",
  },
];

export default function EvaluationExplorer() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const cohort = COHORTS[selected];

  return (
    <figure aria-label="Evaluation explorer: historical retrieval, judge sample, and live human labels">
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
        <div className="border-b border-slate-200 p-4 dark:border-slate-700 sm:p-5">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">Different questions, different cohorts</div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose evaluation cohort">
            {COHORTS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={selected === index}
                aria-controls={`${id}-results`}
                onClick={() => setSelected(index)}
                className={`min-h-11 rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${selected === index ? "border-brand-600 bg-brand-600 text-white dark:border-brand-400 dark:bg-brand-400 dark:text-slate-950" : "border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div id={`${id}-results`} aria-live="polite" aria-atomic="true" className="p-4 sm:p-5">
          <div className="mb-5 text-sm font-semibold">{cohort.title}</div>
          <dl className="space-y-4">
            {cohort.rows.map(([label, hits, total = cohort.denominator, percent]) => (
              <div key={label}>
                <div className="mb-1 flex flex-wrap justify-between gap-x-3 text-sm">
                  <dt>{label}</dt>
                  <dd className="font-mono font-semibold">{hits}/{total}{percent && ` (${percent})`}</dd>
                </div>
                <div aria-hidden="true" className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-brand-600 dark:bg-brand-400" style={{ width: `${(hits / total) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-5 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-sm leading-relaxed text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">{cohort.note}</div>
          <div className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{cohort.source}</div>
        </div>
      </div>
      <figcaption>Switch cohorts to inspect the evidence. Bar lengths use each row’s denominator; results across cohorts are not directly comparable.</figcaption>
    </figure>
  );
}
