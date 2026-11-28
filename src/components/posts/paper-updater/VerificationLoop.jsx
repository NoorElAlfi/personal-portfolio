import React, { useId, useState } from "react";

const STAGES = [
  { name: "Attach evidence", detail: "Each structured claim carries a section and a quote from parsed LaTeX, with an abstract fallback." },
  { name: "Check support", detail: "Near-verbatim matching checks the quote; a model entailment check asks whether the evidence supports the claim." },
  { name: "Repair and recheck", detail: "Failed claims return for repair, then verification runs again. The repair sees verifier feedback, so this is not independent confirmation." },
  { name: "Render by channel", detail: "Email and the dashboard filter unsupported claims. Obsidian notes retain them with warnings. The TL;DR is not independently verified." },
];

export default function VerificationLoop() {
  const [stage, setStage] = useState(0);
  const id = useId();
  return (
    <figure aria-label="Claim verification loop and faithfulness audit, including the documentation discrepancy">
      <div className="rounded-2xl border border-slate-300 bg-white p-4 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:p-5">
        <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">Claim → section → quote → verdict</div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label="Inspect verification stages">
          {STAGES.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setStage(index)}
              aria-pressed={stage === index}
              aria-controls={`${id}-detail`}
              className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${stage === index ? "border-brand-600 bg-brand-600 text-white dark:border-brand-400 dark:bg-brand-400 dark:text-slate-950" : "border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"}`}
            >{item.name}</button>
          ))}
        </div>
        <div id={`${id}-detail`} aria-live="polite" aria-atomic="true" className="mt-3 rounded-lg bg-slate-100 p-3 text-sm leading-relaxed dark:bg-slate-800">{STAGES[stage].detail}</div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-300 p-3 dark:border-slate-600">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">Current audit artifact · 27 papers</div>
            <div className="mt-2 font-mono text-lg font-semibold">197/215 · 91.6%</div>
            <div className="text-sm">Supported on the first pass</div>
            <div className="mt-2 text-sm">After repair: <span className="font-mono font-semibold">215/215 · 100%</span></div>
          </div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
            <div className="text-xs font-semibold uppercase tracking-wide">Earlier documented audit · 26 papers</div>
            <div className="mt-2 font-mono text-lg font-semibold">193/207 · 93.2%</div>
            <div className="text-sm">Against a 95% target</div>
            <div className="mt-2 text-sm">A different audit, not a reconciled result.</div>
          </div>
        </div>
      </div>
      <figcaption>Inspect each stage. The current audit artifact and the earlier documentation disagree; a repaired claim passing the same verifier is not an independent truth check.</figcaption>
    </figure>
  );
}
