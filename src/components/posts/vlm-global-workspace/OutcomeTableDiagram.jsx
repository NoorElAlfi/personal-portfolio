import React, { useId, useState } from "react";

const OUTCOMES = [
  {
    id: "routed",
    title: "Routed",
    jHurts: "Yes",
    remHurts: "No",
    description:
      "Removal hurts the answer; same-class and text-sourced rescue restore it, and wrong-class rescue shifts the model to the wrong class's answer.",
    badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200",
  },
  {
    id: "readable",
    title: "Readable-not-needed",
    jHurts: "No",
    remHurts: "No",
    description:
      "The intermediate is readable in the workspace, but the model's answer survives removing its J-component.",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200",
  },
  {
    id: "mixed",
    title: "Mixed",
    jHurts: "Yes",
    remHurts: "Yes",
    description:
      "Both the J-component and the remainder carry causal weight; neither alone accounts for the full computation.",
    badge: "bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-200",
  },
  {
    id: "bypass",
    title: "Bypass",
    jHurts: "No",
    remHurts: "Yes",
    description:
      "Removing the J-component does nothing, while removing the remainder hurts—vision steers the answer by a side route.",
    badge: "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200",
  },
];

function OutcomeTableDiagram() {
  const [selected, setSelected] = useState("routed");
  const id = useId();
  const detailId = `${id}-outcome-detail`;
  const active = OUTCOMES.find((o) => o.id === selected) ?? OUTCOMES[0];

  return (
    <figure className="my-7">
      <div className="not-prose rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/60 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Pre-declared outcome readings (no data yet)
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Click a cell to inspect
          </span>
        </div>

        {/* 2x2 Grid with axis labels */}
        <div
          className="grid grid-cols-1 gap-2 sm:grid-cols-[auto_1fr_1fr]"
          role="group"
          aria-label="Pre-declared two-by-two outcome table with axes: removing the J-component hurts (Yes or No) and removing the remainder hurts (No or Yes). The four cells are Routed, Readable-not-needed, Mixed, and Bypass, with no data points."
        >
          {/* Top-left empty corner on >= sm */}
          <div className="hidden sm:block" />
          <div className="hidden rounded-md bg-slate-100 px-3 py-1.5 text-center text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:block">
            Removing J-component hurts: Yes
          </div>
          <div className="hidden rounded-md bg-slate-100 px-3 py-1.5 text-center text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:block">
            Removing J-component hurts: No
          </div>

          {/* Row 1 label */}
          <div className="hidden items-center justify-center rounded-md bg-slate-100 px-2.5 py-2 text-center text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:flex sm:w-28">
            Removing remainder hurts: No
          </div>
          {OUTCOMES.slice(0, 2).map((cell) => {
            const isSelected = cell.id === selected;
            return (
              <button
                key={cell.id}
                type="button"
                onClick={() => setSelected(cell.id)}
                aria-pressed={isSelected}
                aria-controls={detailId}
                className={`min-h-11 min-w-0 flex flex-col justify-between rounded-lg border p-3 text-left transition ${
                  isSelected
                    ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/30 dark:border-brand-400 dark:bg-brand-900/30"
                    : "border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {cell.title}
                  </span>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${cell.badge}`}>
                    J: {cell.jHurts} / Rem: {cell.remHurts}
                  </span>
                </div>
                <span className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 sm:hidden">
                  J-component hurts: {cell.jHurts} · Remainder hurts: {cell.remHurts}
                </span>
              </button>
            );
          })}

          {/* Row 2 label */}
          <div className="hidden items-center justify-center rounded-md bg-slate-100 px-2.5 py-2 text-center text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:flex sm:w-28">
            Removing remainder hurts: Yes
          </div>
          {OUTCOMES.slice(2, 4).map((cell) => {
            const isSelected = cell.id === selected;
            return (
              <button
                key={cell.id}
                type="button"
                onClick={() => setSelected(cell.id)}
                aria-pressed={isSelected}
                aria-controls={detailId}
                className={`min-h-11 min-w-0 flex flex-col justify-between rounded-lg border p-3 text-left transition ${
                  isSelected
                    ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/30 dark:border-brand-400 dark:bg-brand-900/30"
                    : "border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {cell.title}
                  </span>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${cell.badge}`}>
                    J: {cell.jHurts} / Rem: {cell.remHurts}
                  </span>
                </div>
                <span className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 sm:hidden">
                  J-component hurts: {cell.jHurts} · Remainder hurts: {cell.remHurts}
                </span>
              </button>
            );
          })}
        </div>

        <p
          id={detailId}
          aria-live="polite"
          aria-atomic="true"
          className="mt-3 border-t border-slate-200 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700/80 dark:text-slate-300"
        >
          <strong className="font-semibold text-slate-900 dark:text-white">
            {active.title}:
          </strong>{" "}
          {active.description}
        </p>
      </div>
      <figcaption>
        Figure 4. Pre-declared outcome grid. Thresholds are fixed before any confirmatory data is collected.
      </figcaption>
    </figure>
  );
}

export default OutcomeTableDiagram;
