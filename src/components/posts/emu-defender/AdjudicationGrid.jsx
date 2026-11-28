import React from "react";

const CELLS = [
  {
    session: "Confirmed",
    reverse: "Seen",
    verdict: "Compromised",
    status: "agreed: both signals",
    verdictClass: "text-emerald-700 dark:text-emerald-300",
    cellClass: "bg-emerald-50/80 dark:bg-emerald-900/20",
  },
  {
    session: "Confirmed",
    reverse: "Not seen",
    verdict: "Attempted-failed",
    status: "disagreed: session only",
    verdictClass: "text-amber-800 dark:text-amber-200",
    cellClass: "bg-amber-50/80 dark:bg-amber-900/20",
  },
  {
    session: "Not confirmed",
    reverse: "Seen",
    verdict: "Attempted-failed",
    status: "disagreed: flow only",
    verdictClass: "text-amber-800 dark:text-amber-200",
    cellClass: "bg-amber-50/80 dark:bg-amber-900/20",
  },
  {
    session: "Not confirmed",
    reverse: "Not seen",
    verdict: "Attempted-failed",
    status: "agreed: neither signal",
    verdictClass: "text-slate-700 dark:text-slate-200",
    cellClass: "bg-slate-50 dark:bg-slate-800/50",
  },
];

function AdjudicationGrid() {
  return (
    <figure className="not-prose">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/60 sm:p-5">
        <table className="w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-lg border border-slate-200 text-left dark:border-slate-700">
          <caption className="sr-only">
            Ground-truth labels from two independent signals: a confirmed
            attacker session and a reverse connection in the flow records.
            Compromised needs both. One signal gives attempted-failed with a
            disagreement; neither gives attempted-failed with agreement.
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="w-[24%] border-b border-r border-slate-200 bg-slate-100 px-2 py-2 align-bottom dark:border-slate-700 dark:bg-slate-800"
              >
                <span className="block text-[9px] font-semibold uppercase leading-tight tracking-wide text-slate-500 dark:text-slate-400 sm:text-[10px]">
                  session &darr;
                  <br />
                  reverse &rarr;
                </span>
              </th>
              <th
                scope="col"
                className="w-[38%] border-b border-r border-slate-200 bg-slate-100 px-2 py-2 text-center text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:text-xs"
              >
                Reverse connection: seen
              </th>
              <th
                scope="col"
                className="w-[38%] border-b border-slate-200 bg-slate-100 px-2 py-2 text-center text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:text-xs"
              >
                Reverse connection: not seen
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th
                scope="row"
                className="border-b border-r border-slate-200 bg-slate-100 px-2 py-2 text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:text-xs"
              >
                Attacker session: confirmed
              </th>
              <td
                className={`border-b border-r border-slate-200 px-2 py-2.5 align-top dark:border-slate-700 ${CELLS[0].cellClass}`}
              >
                <span
                  className={`block text-[12px] font-semibold leading-tight sm:text-sm ${CELLS[0].verdictClass}`}
                >
                  {CELLS[0].verdict}
                </span>
                <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-slate-400 sm:text-[11px]">
                  {CELLS[0].status}
                </span>
              </td>
              <td
                className={`border-b border-slate-200 px-2 py-2.5 align-top dark:border-slate-700 ${CELLS[1].cellClass}`}
              >
                <span
                  className={`block text-[12px] font-semibold leading-tight sm:text-sm ${CELLS[1].verdictClass}`}
                >
                  {CELLS[1].verdict}
                </span>
                <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-slate-400 sm:text-[11px]">
                  {CELLS[1].status}
                </span>
              </td>
            </tr>
            <tr>
              <th
                scope="row"
                className="border-r border-slate-200 bg-slate-100 px-2 py-2 text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:text-xs"
              >
                Attacker session: not confirmed
              </th>
              <td
                className={`border-r border-slate-200 px-2 py-2.5 align-top dark:border-slate-700 ${CELLS[2].cellClass}`}
              >
                <span
                  className={`block text-[12px] font-semibold leading-tight sm:text-sm ${CELLS[2].verdictClass}`}
                >
                  {CELLS[2].verdict}
                </span>
                <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-slate-400 sm:text-[11px]">
                  {CELLS[2].status}
                </span>
              </td>
              <td
                className={`px-2 py-2.5 align-top ${CELLS[3].cellClass}`}
              >
                <span
                  className={`block text-[12px] font-semibold leading-tight sm:text-sm ${CELLS[3].verdictClass}`}
                >
                  {CELLS[3].verdict}
                </span>
                <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-slate-400 sm:text-[11px]">
                  {CELLS[3].status}
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-600 dark:bg-slate-800/50">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300 sm:text-[11px]">
            Any signal unknown
          </span>
          <span
            className="text-[11px] text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          >
            &rarr;
          </span>
          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
            pending
          </span>
          <span className="text-[10px] leading-snug text-slate-500 dark:text-slate-400 sm:text-[11px]">
            for example, a capture that saw no packets at all. Never a guess.
          </span>
        </div>
      </div>
      <figcaption>
        The adjudication grid. Compromised needs both signals. One signal gives
        attempted-failed, flagged as a disagreement, kept, and checked later in a
        sensitivity re-score. No signal gives attempted-failed with agreement.
        An unknown signal is pending, never a guess.
      </figcaption>
    </figure>
  );
}

export default AdjudicationGrid;
