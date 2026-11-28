import React from "react";

const STEPS = [
  {
    name: "Raw capture",
    note: "Packets, endpoint polls, service logs and container output, collected while the window is open.",
  },
  {
    name: "Normalizer",
    note: "Applies the time window, deduplicates by process lifetime, conversation and repeated log text, masks ephemeral ports, and replaces every host and address with a per-bundle pseudonym.",
  },
  {
    name: "Evidence bundle",
    note: "A versioned, model-readable bundle with application, endpoint and network layers.",
  },
  {
    name: "Leakage gate",
    note: "The schema rejects evaluator-only keys at any depth, and the gate searches free text for truth values.",
    gate: true,
  },
  {
    name: "Defender",
    note: "Non-learned and learned baselines, LLM defenders and a hybrid arm, all reading the same bundle.",
  },
];

function Arrow() {
  return (
    <div
      className="flex justify-center py-0.5 text-sm leading-none text-slate-400 dark:text-slate-500"
      aria-hidden="true"
    >
      &darr;
    </div>
  );
}

function EvidencePipeline() {
  return (
    <figure className="not-prose">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/60 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,15rem)] sm:gap-5">
          <div>
            {STEPS.map((step, index) => (
              <React.Fragment key={step.name}>
                <div
                  className={`rounded-lg border px-3 py-2.5 ${
                    step.gate
                      ? "border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-900/20"
                      : "border-slate-200 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-800/50"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                      {step.name}
                    </span>
                    {step.gate ? (
                      <span className="shrink-0 rounded bg-amber-200/70 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-amber-900 dark:bg-amber-800/60 dark:text-amber-100">
                        checkpoint
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.note}
                  </div>
                </div>
                {index < STEPS.length - 1 ? <Arrow /> : null}
              </React.Fragment>
            ))}
          </div>

          <div className="hidden flex-col items-center self-stretch sm:flex">
            <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
              wall
            </span>
            <span className="mt-1 w-0 flex-1 border-l-2 border-dashed border-rose-300 dark:border-rose-700" />
          </div>

          <div className="border-t-2 border-dashed border-rose-300 pt-3 dark:border-rose-700 sm:border-t-0 sm:pt-0">
            <div className="flex items-center gap-2">
              <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 sm:hidden">
                wall
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                never in the bundle
              </span>
            </div>
            <div className="mt-2 space-y-2">
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-2 dark:border-rose-900 dark:bg-rose-950/30">
                <div className="text-xs font-semibold text-rose-900 dark:text-rose-200">
                  Truth records
                </div>
                <div className="mt-0.5 text-xs leading-relaxed text-rose-800/80 dark:text-rose-200/80">
                  Labels, per-signal status and disagreement flags.
                </div>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-2 dark:border-rose-900 dark:bg-rose-950/30">
                <div className="text-xs font-semibold text-rose-900 dark:text-rose-200">
                  Report records
                </div>
                <div className="mt-0.5 text-xs leading-relaxed text-rose-800/80 dark:text-rose-200/80">
                  Infrastructure failures, excluded from scoring.
                </div>
              </div>
            </div>
            <div className="mt-2 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
              The defender reads only the sanitized evidence bundle on the left
              side of this wall; truth and report records on this side stay hidden
              from it, behind the leakage gate.
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        The evidence path and the wall. Raw capture becomes a versioned bundle
        before any defender sees it; truth and report records stay on the other
        side. The leakage gate is the last checkpoint on the bundle path.
      </figcaption>
    </figure>
  );
}

export default EvidencePipeline;
