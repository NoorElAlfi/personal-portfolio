import React, { useId, useState } from "react";

const DIAGRAM_LABEL =
  "Diagram of the visual two-hop trial and its text-supplied control arm. The visual arm goes from an image tile through an unspoken intermediate bubble to the answer token; a side branch shows the text-supplied arm where the intermediate is typed in the prompt.";

const ARMS = {
  visual: {
    label: "Visual arm",
    summary:
      "The model sees an image of an object without its name in the prompt. Answering requires recovering the unspoken single-token intermediate internally.",
  },
  text: {
    label: "Text-supplied arm (control)",
    summary:
      "The positive control asks the same question with the intermediate named in text, confirming the model knows the target fact.",
  },
};

function TwoHopTrialDiagram() {
  const [arm, setArm] = useState("visual");
  const id = useId();
  const detailId = `${id}-arm-detail`;
  const info = ARMS[arm];

  return (
    <figure className="my-7">
      <div className="not-prose rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/60 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Two-hop trial structure
          </span>
          <div
            className="inline-flex max-w-full rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800"
            role="group"
            aria-label="Two-hop trial arm"
          >
            {Object.entries(ARMS).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setArm(key)}
                aria-pressed={arm === key}
                aria-controls={detailId}
                className={`min-h-11 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  arm === key
                    ? "bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile stacked layout (preserves readable label sizes at 375px) */}
        <div
          className="my-3 space-y-2.5 sm:hidden"
          role="img"
          aria-label={DIAGRAM_LABEL}
        >
          {/* Visual arm */}
          <div
            className={`space-y-1.5 rounded-lg border border-indigo-200/80 bg-indigo-50/30 p-2.5 transition dark:border-indigo-800/60 dark:bg-indigo-950/20 ${
              arm === "visual" ? "opacity-100" : "opacity-50"
            }`}
          >
            <div className="flex items-center gap-2.5 rounded-lg border border-indigo-400 bg-indigo-50 px-3 py-2 dark:border-indigo-400 dark:bg-indigo-950/60">
              <svg viewBox="0 0 28 24" className="h-6 w-7 shrink-0">
                <rect
                  width="28"
                  height="24"
                  rx="4"
                  className="fill-indigo-200 dark:fill-indigo-800"
                />
                <circle
                  cx="10"
                  cy="8"
                  r="3"
                  className="fill-indigo-500 dark:fill-indigo-300"
                />
                <path
                  d="M2 22 L11 13 L17 18 L22 14 L26 22 Z"
                  className="fill-indigo-500 dark:fill-indigo-300"
                />
              </svg>
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Image tile
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  pixels only
                </div>
              </div>
            </div>

            <svg
              viewBox="0 0 24 18"
              className="mx-auto h-4 w-5 text-slate-400 dark:text-slate-500"
              fill="none"
            >
              <path
                d="M12 1V14M7 10L12 16L17 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="rounded-xl border-2 border-dashed border-amber-500 bg-amber-50/70 px-3 py-2 text-center dark:border-amber-400 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                Unspoken intermediate
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                single-token word, never printed
              </div>
              <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                hop 1: identity of shown object
              </div>
            </div>
          </div>

          {/* Text-supplied arm */}
          <div
            className={`space-y-1.5 rounded-lg border border-cyan-200/80 bg-cyan-50/30 p-2.5 transition dark:border-cyan-800/60 dark:bg-cyan-950/20 ${
              arm === "text" ? "opacity-100" : "opacity-50"
            }`}
          >
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-cyan-400 bg-cyan-50 px-2.5 py-2 text-center dark:border-cyan-400 dark:bg-cyan-950/50">
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Text prompt
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  positive control
                </div>
              </div>
              <div className="rounded-lg border border-cyan-400 bg-cyan-50 px-2.5 py-2 text-center dark:border-cyan-400 dark:bg-cyan-950/50">
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Named in prompt
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">
                  typed directly
                </div>
              </div>
            </div>
          </div>

          <svg
            viewBox="0 0 24 18"
            className="mx-auto h-4 w-5 text-slate-400 dark:text-slate-500"
            fill="none"
          >
            <path
              d="M12 1V14M7 10L12 16L17 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Shared Answer token */}
          <div className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-2.5 text-center dark:border-emerald-400 dark:bg-emerald-950/50">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              Answer token
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              hop 2: linked fact
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 620 205"
          className="hidden h-auto w-full sm:block"
          role="img"
          aria-label={DIAGRAM_LABEL}
        >
          {/* Visual arm row */}
          <g opacity={arm === "visual" ? 1 : 0.45}>
            {/* Image tile */}
            <rect
              x="16"
              y="22"
              width="124"
              height="68"
              rx="10"
              className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400"
              strokeWidth="2"
            />
            <rect
              x="30"
              y="36"
              width="28"
              height="24"
              rx="4"
              className="fill-indigo-200 dark:fill-indigo-800"
            />
            <circle
              cx="40"
              cy="44"
              r="3"
              className="fill-indigo-500 dark:fill-indigo-300"
            />
            <path
              d="M32 58 L41 49 L47 54 L52 50 L56 58 Z"
              className="fill-indigo-500 dark:fill-indigo-300"
            />
            <text
              x="68"
              y="47"
              className="fill-slate-900 text-[12px] font-semibold dark:fill-white"
            >
              Image tile
            </text>
            <text
              x="68"
              y="63"
              className="fill-slate-500 text-[10px] dark:fill-slate-400"
            >
              pixels only
            </text>

            {/* Arrow 1 */}
            <path
              d="M 144 56 L 194 56"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="192,51 202,56 192,61"
              className="fill-slate-400 dark:fill-slate-500"
            />

            {/* Unspoken intermediate (dashed bubble) */}
            <rect
              x="204"
              y="18"
              width="184"
              height="76"
              rx="14"
              strokeDasharray="6 4"
              className="fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/30 dark:stroke-amber-400"
              strokeWidth="2"
            />
            <text
              x="296"
              y="46"
              textAnchor="middle"
              className="fill-slate-900 text-[12px] font-semibold dark:fill-white"
            >
              Unspoken intermediate
            </text>
            <text
              x="296"
              y="64"
              textAnchor="middle"
              className="fill-slate-600 text-[10px] dark:fill-slate-300"
            >
              single-token word, never printed
            </text>
            <text
              x="296"
              y="79"
              textAnchor="middle"
              className="fill-amber-700 text-[10px] font-medium dark:fill-amber-300"
            >
              hop 1: identity of shown object
            </text>

            {/* Arrow 2 */}
            <path
              d="M 392 56 L 444 56"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="442,51 452,56 442,61"
              className="fill-slate-400 dark:fill-slate-500"
            />
          </g>

          {/* Text-supplied arm (side branch) */}
          <g opacity={arm === "text" ? 1 : 0.45}>
            <rect
              x="16"
              y="122"
              width="124"
              height="60"
              rx="10"
              className="fill-cyan-50 stroke-cyan-500 dark:fill-cyan-950/50 dark:stroke-cyan-400"
              strokeWidth="2"
            />
            <text
              x="78"
              y="148"
              textAnchor="middle"
              className="fill-slate-900 text-[12px] font-semibold dark:fill-white"
            >
              Text prompt
            </text>
            <text
              x="78"
              y="165"
              textAnchor="middle"
              className="fill-slate-500 text-[10px] dark:fill-slate-400"
            >
              positive control
            </text>

            <path
              d="M 144 152 L 194 152"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="192,147 202,152 192,157"
              className="fill-slate-400 dark:fill-slate-500"
            />

            <rect
              x="204"
              y="122"
              width="184"
              height="60"
              rx="10"
              className="fill-cyan-50 stroke-cyan-500 dark:fill-cyan-950/50 dark:stroke-cyan-400"
              strokeWidth="2"
            />
            <text
              x="296"
              y="148"
              textAnchor="middle"
              className="fill-slate-900 text-[12px] font-semibold dark:fill-white"
            >
              Named in prompt
            </text>
            <text
              x="296"
              y="165"
              textAnchor="middle"
              className="fill-slate-600 text-[10px] dark:fill-slate-300"
            >
              intermediate typed directly
            </text>

            {/* Branch up to Answer */}
            <path
              d="M 392 152 L 424 152 L 424 72 L 444 72"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="442,67 452,72 442,77"
              className="fill-slate-400 dark:fill-slate-500"
            />
          </g>

          {/* Shared Answer token */}
          <rect
            x="454"
            y="28"
            width="150"
            height="68"
            rx="10"
            className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          <text
            x="529"
            y="56"
            textAnchor="middle"
            className="fill-slate-900 text-[12px] font-semibold dark:fill-white"
          >
            Answer token
          </text>
          <text
            x="529"
            y="74"
            textAnchor="middle"
            className="fill-slate-600 text-[10px] dark:fill-slate-300"
          >
            hop 2: linked fact
          </text>
        </svg>

        <p
          id={detailId}
          aria-live="polite"
          aria-atomic="true"
          className="mt-2 border-t border-slate-200 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700/80 dark:text-slate-300"
        >
          {info.summary}
        </p>
      </div>
      <figcaption>
        Figure 2. The visual two-hop trial keeps the intermediate concept unspoken so readability is not forced by the output token. The text-supplied arm serves as a positive control.
      </figcaption>
    </figure>
  );
}

export default TwoHopTrialDiagram;
