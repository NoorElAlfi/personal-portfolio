import React, { useId, useState } from "react";

const RESCUE_PLUGS = [
  {
    id: "same_class",
    label: "Same class",
    short: "Different picture of the same thing",
    effect:
      "If the answer recovers, the J-component carries the concept across visual appearances.",
    tone: "bg-emerald-50 border-emerald-400 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-500 dark:text-emerald-200",
    barClass: "bg-emerald-800 dark:bg-emerald-700",
  },
  {
    id: "text",
    label: "Text",
    short: "Text prompt naming the concept",
    effect:
      "Tests whether a text-derived workspace state can stand in for the visual one.",
    tone: "bg-cyan-50 border-cyan-400 text-cyan-900 dark:bg-cyan-950/50 dark:border-cyan-500 dark:text-cyan-200",
    barClass: "bg-cyan-800 dark:bg-cyan-700",
  },
  {
    id: "wrong_class",
    label: "Wrong class",
    short: "Coordinates from another concept",
    effect:
      "Under a routed workspace, writing in the wrong class shifts the output to that class's linked fact.",
    tone: "bg-amber-50 border-amber-400 text-amber-900 dark:bg-amber-950/50 dark:border-amber-500 dark:text-amber-200",
    barClass: "bg-amber-800 dark:bg-amber-700",
  },
  {
    id: "random",
    label: "Random",
    short: "Equal-norm random pattern",
    effect:
      "Norm-matched noise control: rules out that any vector of the same magnitude rescues the answer.",
    tone: "bg-slate-100 border-slate-400 text-slate-900 dark:bg-slate-800 dark:border-slate-500 dark:text-slate-200",
    barClass: "bg-slate-700 dark:bg-slate-600",
  },
];

function RemoveAndRescueDiagram() {
  const [selectedPlug, setSelectedPlug] = useState("same_class");
  const id = useId();
  const detailId = `${id}-rescue-detail`;
  const plug = RESCUE_PLUGS.find((p) => p.id === selectedPlug) ?? RESCUE_PLUGS[0];

  return (
    <figure className="my-7">
      <div className="not-prose rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/60 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Removal and rescue conditions
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Select a rescue plug below
          </span>
        </div>

        {/* Three rows */}
        <div
          className="space-y-2.5"
          role="img"
          aria-label="Three intervention rows — sham, removed, and removed plus rescue — showing the residual stream's J-component intact, clamped to a neutral reference, or refilled from one of four rescue sources: same class, text, wrong class, or random."
        >
          {/* Row 1: Sham */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/40">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900 dark:text-white">
                1. Sham
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                J-component intact
              </span>
            </div>
            <div className="flex h-6 w-full overflow-hidden rounded-md border border-slate-300 dark:border-slate-600">
              <div
                className="flex w-2/5 items-center justify-center bg-brand-600 text-[11px] font-medium text-white dark:bg-brand-500"
                title="J-component"
              >
                J-component
              </div>
              <div className="flex w-3/5 items-center justify-center bg-slate-200 text-[11px] text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                Remainder
              </div>
            </div>
          </div>

          {/* Row 2: Removed */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/40">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900 dark:text-white">
                2. Removed
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Clamped to neutral reference
              </span>
            </div>
            <div className="flex h-6 w-full overflow-hidden rounded-md border border-slate-300 dark:border-slate-600">
              <div className="flex w-2/5 items-center justify-center border-r border-dashed border-slate-400 bg-slate-100 text-[11px] font-medium text-slate-500 dark:border-slate-500 dark:bg-slate-900 dark:text-slate-400">
                Clamped (neutral)
              </div>
              <div className="flex w-3/5 items-center justify-center bg-slate-200 text-[11px] text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                Remainder
              </div>
            </div>
          </div>

          {/* Row 3: Removed + rescue */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/40">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900 dark:text-white">
                3. Removed + rescue
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Refilled from: {plug.label}
              </span>
            </div>
            <div className="flex h-6 w-full overflow-hidden rounded-md border border-slate-300 dark:border-slate-600">
              <div
                className={`flex w-2/5 items-center justify-center text-[11px] font-semibold text-white transition-colors ${plug.barClass}`}
              >
                {plug.label}
              </div>
              <div className="flex w-3/5 items-center justify-center bg-slate-200 text-[11px] text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                Remainder
              </div>
            </div>
          </div>
        </div>

        {/* Four rescue plugs */}
        <div className="mt-4">
          <div className="mb-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            Rescue plugs (writes coordinates back into the clamped segment):
          </div>
          <div
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            role="group"
            aria-label="Rescue plugs"
          >
            {RESCUE_PLUGS.map((item) => {
              const active = item.id === selectedPlug;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPlug(item.id)}
                  aria-pressed={active}
                  aria-controls={detailId}
                  className={`min-h-11 min-w-0 rounded-lg border px-2.5 py-2 text-left transition ${
                    active
                      ? `${item.tone} ring-2 ring-brand-500/40`
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <div className="text-xs font-semibold">{item.label}</div>
                  <div className="mt-0.5 text-[11px] opacity-80">
                    {item.short}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <p
          id={detailId}
          aria-live="polite"
          aria-atomic="true"
          className="mt-3 border-t border-slate-200 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700/80 dark:text-slate-300"
        >
          <strong className="font-semibold text-slate-900 dark:text-white">
            {plug.label} rescue:
          </strong>{" "}
          {plug.effect}
        </p>
      </div>
      <figcaption>
        Figure 3. Removal clamps the intermediate&apos;s J-component to a neutral reference from the first image token onward across the intervention band. Rescue writes coordinates back from one of four sources.
      </figcaption>
    </figure>
  );
}

export default RemoveAndRescueDiagram;
