import React, { useState } from "react";

const LAYERS = [
  { id: "early", label: "Early", note: "Raw visual and token features; before the readout band." },
  { id: "mid", label: "Mid", note: "Target readout band set by calibration sweep." },
  { id: "late", label: "Late", note: "Closer to the final layer basis; less separation to map." },
  { id: "final", label: "Final", note: "Final-layer basis where the unembedding reads out." },
];

const STAGES = [
  {
    id: "residual",
    title: "Residual stream",
    detail:
      "The J-lens reads the residual-stream vector at a chosen layer. The sparse decomposition belongs to the concept probe, not the residual: concept probe = J-component + remainder.",
  },
  {
    id: "jacobian",
    title: "Jacobian -> final-layer basis",
    detail: "An averaged Jacobian maps the mid-layer vector into the final layer's basis.",
  },
  {
    id: "unembed",
    title: "Unembedding",
    detail: "Decodes the mapped vector into the words the state is disposed to make the model say.",
  },
  {
    id: "margin",
    title: "Margin readout",
    detail: "Primary readout is a non-saturating margin score over single-token words, rather than rank.",
  },
];

function LensPipelineDiagram() {
  const [selectedLayer, setSelectedLayer] = useState("mid");
  const [activeStage, setActiveStage] = useState("jacobian");

  const layerInfo = LAYERS.find((l) => l.id === selectedLayer) ?? LAYERS[1];
  const stageInfo = STAGES.find((s) => s.id === activeStage) ?? STAGES[1];

  return (
    <figure className="my-7">
      <div
        className="not-prose rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/60 sm:p-5"
        role="group"
        aria-label="Schematic of the Jacobian lens pipeline: a residual-stream vector leaves a mid-layer block, passes through an averaged Jacobian into the final-layer basis, then through the unembedding to produce a margin-scored word list."
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            J-lens readout pipeline (schematic)
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Tap a layer or stage to inspect
          </span>
        </div>

        {/* Layer stack */}
        <div className="mb-4">
          <div className="mb-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            1. Transformer layer stack
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {LAYERS.map((layer) => {
              const isSelected = layer.id === selectedLayer;
              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedLayer(layer.id)}
                  className={`rounded-lg border px-2 py-2 text-center text-xs font-medium transition sm:text-sm ${
                    isSelected
                      ? "border-brand-500 bg-brand-50 text-brand-800 dark:border-brand-400 dark:bg-brand-900/40 dark:text-brand-200"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  {layer.label}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
            <strong className="font-semibold text-slate-800 dark:text-slate-200">
              {layerInfo.label} layer:
            </strong>{" "}
            {layerInfo.note}
          </p>
        </div>

        {/* Mobile stacked pipeline (visual only; the stage pills below are the controls) */}
        <div
          className="my-3 flex flex-col items-stretch gap-1.5 sm:hidden"
          aria-hidden="true"
        >
          <button
            type="button"
            tabIndex={-1}
            className={`rounded-lg border px-3 py-2.5 text-left transition ${
              activeStage === "residual"
                ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/60"
                : "border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800"
            }`}
          >
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Residual vector
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Read by the lens
            </div>
          </button>

          <svg
            viewBox="0 0 24 20"
            className="mx-auto h-5 w-6 text-slate-400 dark:text-slate-500"
            fill="none"
          >
            <path
              d="M12 2V15M7 11L12 17L17 11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <button
            type="button"
            tabIndex={-1}
            className={`rounded-lg border px-3 py-2.5 text-left transition ${
              activeStage === "jacobian"
                ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/60"
                : "border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800"
            }`}
          >
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Jacobian -&gt; final-layer basis
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              Averaged Jacobian map
            </div>
          </button>

          <svg
            viewBox="0 0 24 20"
            className="mx-auto h-5 w-6 text-slate-400 dark:text-slate-500"
            fill="none"
          >
            <path
              d="M12 2V15M7 11L12 17L17 11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <button
            type="button"
            tabIndex={-1}
            className={`rounded-lg border px-3 py-2.5 text-left transition ${
              activeStage === "unembed"
                ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/60"
                : "border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800"
            }`}
          >
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Unembedding
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Vocabulary logits
            </div>
          </button>

          <svg
            viewBox="0 0 24 20"
            className="mx-auto h-5 w-6 text-slate-400 dark:text-slate-500"
            fill="none"
          >
            <path
              d="M12 2V15M7 11L12 17L17 11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <button
            type="button"
            tabIndex={-1}
            className={`rounded-lg border px-3 py-2.5 text-left transition ${
              activeStage === "margin"
                ? "border-cyan-500 bg-cyan-50 dark:border-cyan-400 dark:bg-cyan-950/50"
                : "border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800"
            }`}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Margin readout
            </div>
            <div className="mt-1 space-y-0.5 font-mono text-xs">
              <div className="font-semibold text-slate-900 dark:text-white">
                1. target_word
              </div>
              <div className="text-slate-600 dark:text-slate-300">
                2. neighbour
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                3. distractor
              </div>
            </div>
          </button>
        </div>

        {/* Desktop SVG Pipeline Flow */}
        <div className="my-3 hidden overflow-hidden sm:block">
          <svg
            viewBox="0 0 640 130"
            className="h-auto w-full"
            aria-hidden="true"
          >
            {/* Residual vector box */}
            <g
              onClick={() => setActiveStage("residual")}
              className="cursor-pointer"
            >
              <rect
                x="6"
                y="24"
                width="126"
                height="74"
                rx="10"
                className={
                  activeStage === "residual"
                    ? "fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400"
                    : "fill-slate-50 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600"
                }
                strokeWidth="2"
              />
              <text
                x="69"
                y="54"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100"
              >
                Residual vector
              </text>
              <text
                x="69"
                y="72"
                textAnchor="middle"
                className="fill-slate-500 text-[10px] dark:fill-slate-400"
              >
                Read by the lens
              </text>
            </g>

            {/* Arrow 1 */}
            <path
              d="M 136 61 L 164 61"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="162,56 172,61 162,66"
              className="fill-slate-400 dark:fill-slate-500"
            />

            {/* Jacobian box */}
            <g
              onClick={() => setActiveStage("jacobian")}
              className="cursor-pointer"
            >
              <rect
                x="174"
                y="24"
                width="156"
                height="74"
                rx="10"
                className={
                  activeStage === "jacobian"
                    ? "fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400"
                    : "fill-slate-50 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600"
                }
                strokeWidth="2"
              />
              <text
                x="252"
                y="52"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100"
              >
                Jacobian -&gt;
              </text>
              <text
                x="252"
                y="70"
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
              >
                final-layer basis
              </text>
            </g>

            {/* Arrow 2 */}
            <path
              d="M 334 61 L 362 61"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="360,56 370,61 360,66"
              className="fill-slate-400 dark:fill-slate-500"
            />

            {/* Unembedding box */}
            <g
              onClick={() => setActiveStage("unembed")}
              className="cursor-pointer"
            >
              <rect
                x="372"
                y="24"
                width="110"
                height="74"
                rx="10"
                className={
                  activeStage === "unembed"
                    ? "fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400"
                    : "fill-slate-50 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600"
                }
                strokeWidth="2"
              />
              <text
                x="427"
                y="56"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100"
              >
                Unembedding
              </text>
              <text
                x="427"
                y="74"
                textAnchor="middle"
                className="fill-slate-500 text-[10px] dark:fill-slate-400"
              >
                vocab logits
              </text>
            </g>

            {/* Arrow 3 */}
            <path
              d="M 486 61 L 512 61"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="510,56 520,61 510,66"
              className="fill-slate-400 dark:fill-slate-500"
            />

            {/* Ranked word list */}
            <g
              onClick={() => setActiveStage("margin")}
              className="cursor-pointer"
            >
              <rect
                x="522"
                y="14"
                width="112"
                height="94"
                rx="10"
                className={
                  activeStage === "margin"
                    ? "fill-cyan-50 stroke-cyan-500 dark:fill-cyan-950/50 dark:stroke-cyan-400"
                    : "fill-slate-50 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600"
                }
                strokeWidth="2"
              />
              <text
                x="578"
                y="34"
                textAnchor="middle"
                className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400"
              >
                Margin readout
              </text>
              <text
                x="534"
                y="54"
                className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-white"
              >
                1. target_word
              </text>
              <text
                x="534"
                y="72"
                className="fill-slate-600 font-mono text-[10px] dark:fill-slate-300"
              >
                2. neighbour
              </text>
              <text
                x="534"
                y="90"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                3. distractor
              </text>
            </g>
          </svg>
        </div>

        {/* Stage selector pills + detail */}
        <div
          className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-700/80"
          role="group"
          aria-label="Pipeline stage"
        >
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              aria-pressed={activeStage === stage.id}
              onClick={() => setActiveStage(stage.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                activeStage === stage.id
                  ? "bg-brand-600 text-white dark:bg-brand-500"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {stage.title}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {stageInfo.detail}
        </p>
      </div>
      <figcaption>
        Figure 1. How the J-lens reads a mid-layer residual vector. Mapping through an averaged Jacobian puts the state in the final layer&apos;s basis before unembedding into a non-saturating margin score.
      </figcaption>
    </figure>
  );
}

export default LensPipelineDiagram;
