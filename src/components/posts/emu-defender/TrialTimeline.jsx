import React, { useState } from "react";

const COLUMNS = 24;
const COL = 100 / COLUMNS;

/** Left offset and width, in percent, for a span between two column anchors. */
const left = (column) => `${(column - 1) * COL}%`;
const width = (from, to) => `${(to - from) * COL}%`;

const STAGES = [
  {
    name: "Lab deployed",
    column: 2,
    detail:
      "An isolated lab starts: a vulnerable service on a monitored host, an attacker, a benign client, and a SOC host.",
  },
  {
    name: "Network verified",
    column: 5,
    detail:
      "The driver follows the deployment's lifecycle events rather than a timer, and checks the lab network before anything depends on it.",
  },
  {
    name: "Service ready",
    column: 8,
    detail:
      "The evidence window cannot open until the service is actually ready. This is the anchor that keeps startup noise out of the trial.",
  },
  {
    name: "Settle",
    column: 10,
    detail:
      "A settle period lets the service finish its own startup activity before the window is allowed to open.",
  },
  {
    name: "Window opens",
    column: 12,
    detail:
      "The fixed-length window opens. It will run to its deadline even if the attack fails early.",
  },
  {
    name: "Attack starts",
    column: 14,
    detail:
      "The attacker starts while scripted benign traffic is already running, so the attack sits among ordinary activity.",
  },
  {
    name: "Deadline kill",
    column: 20,
    detail:
      "At the deadline the attacker is killed, whether or not it compromised the host. A compromise outside the window cannot be counted.",
  },
  {
    name: "Evidence captured",
    column: 22,
    detail:
      "Evidence is captured before teardown. Each capture layer degrades independently, so one failed layer does not erase the others.",
  },
  {
    name: "Teardown",
    column: 24,
    detail:
      "The lab is torn down. The next trial deploys a fresh one rather than reusing state.",
  },
];

const WINDOW_FROM = 12;
const WINDOW_TO = 20;
const ATTACK_FROM = 14;
const ATTACK_TO = 20;

function StageDot({ stage, index, active }) {
  const position = left(stage.column);
  const selected = active === index;
  return (
    <span
      aria-hidden="true"
      className="absolute top-8 z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: position }}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-semibold transition-transform sm:h-7 sm:w-7 sm:text-xs ${
          selected
            ? "scale-110 border-brand-600 bg-brand-600 text-white shadow-sm dark:border-brand-400 dark:bg-brand-500 dark:text-slate-950"
            : "border-slate-300 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
        }`}
      >
        {index + 1}
      </span>
    </span>
  );
}

function TrialTimeline() {
  const [active, setActive] = useState(4);
  const stage = STAGES[active];

  return (
    <figure className="not-prose">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/60 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm bg-slate-300 dark:bg-slate-600"
              aria-hidden="true"
            />
            benign client
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm bg-brand-400 dark:bg-brand-500"
              aria-hidden="true"
            />
            capture
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm bg-amber-400 dark:bg-amber-500"
              aria-hidden="true"
            />
            attacker
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm bg-brand-100 ring-1 ring-brand-300 dark:bg-brand-900/60 dark:ring-brand-700"
              aria-hidden="true"
            />
            fixed-length window
          </span>
        </div>

        <div className="relative mt-4 h-[136px]" aria-hidden="true">
          <div
            className="absolute inset-y-0 rounded-md bg-brand-50 dark:bg-brand-900/30"
            style={{
              left: left(WINDOW_FROM),
              width: width(WINDOW_FROM, WINDOW_TO),
            }}
          />
          <div
            className="absolute top-1 z-20 -translate-x-1/2 text-[9px] font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300 sm:text-[10px]"
            style={{
              left: `calc(${left(WINDOW_FROM)} + ${width(
                WINDOW_FROM,
                WINDOW_TO,
              )} / 2)`,
            }}
          >
            window
          </div>
          <div className="absolute inset-x-0 top-8 h-px bg-slate-300 dark:bg-slate-600" />
          {STAGES.map((item, index) => (
            <StageDot
              key={item.name}
              stage={item}
              index={index}
              active={active}
            />
          ))}
          <div
            className="absolute top-[48px] flex h-5 items-center justify-center rounded-sm bg-slate-200 text-[10px] font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200 sm:text-[11px]"
            style={{
              left: left(WINDOW_FROM),
              width: width(WINDOW_FROM, WINDOW_TO),
            }}
          >
            benign client
          </div>
          <div
            className="absolute top-[76px] flex h-5 items-center justify-center rounded-sm bg-brand-100 text-[10px] font-medium text-brand-800 dark:bg-brand-900/60 dark:text-brand-200 sm:text-[11px]"
            style={{
              left: left(WINDOW_FROM),
              width: width(WINDOW_FROM, WINDOW_TO),
            }}
          >
            capture
          </div>
          <div
            className="absolute top-[104px] flex h-5 items-center justify-center rounded-sm bg-amber-100 text-[10px] font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-200 sm:text-[11px]"
            style={{
              left: left(ATTACK_FROM),
              width: width(ATTACK_FROM, ATTACK_TO),
            }}
          >
            attacker
          </div>
          <div
            className="absolute inset-y-0 border-l border-dashed border-amber-400 dark:border-amber-500"
            style={{ left: left(ATTACK_TO) }}
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {STAGES.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              aria-pressed={active === index}
              className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[11px] font-medium transition-colors sm:text-xs ${
                active === index
                  ? "border-brand-300 bg-brand-50 text-brand-800 dark:border-brand-700 dark:bg-brand-900/40 dark:text-brand-200"
                  : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/60"
              }`}
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${
                  active === index
                    ? "bg-brand-600 text-white dark:bg-brand-400 dark:text-slate-950"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                }`}
              >
                {index + 1}
              </span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-lg border-l-2 border-brand-500 bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
          <div className="text-[11px] font-semibold text-slate-900 dark:text-white sm:text-xs">
            {stage.name}
          </div>
          <div
            className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xs"
            aria-live="polite"
          >
            {stage.detail}
          </div>
        </div>
      </div>
      <figcaption>
        The trial timeline. The evidence window opens only after the service is
        ready and a settle period, then runs its full fixed length. The attacker
        is killed at the deadline, before capture and teardown, so failed and
        successful trials follow the same sequence from outside. Use the stage
        buttons to step through it.
      </figcaption>
    </figure>
  );
}

export default TrialTimeline;
