import React from "react";

const boxClass =
  "fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600";
const titleClass = "fill-slate-800 dark:fill-slate-100";
const noteClass = "fill-slate-500 dark:fill-slate-400";
const arrowClass = "stroke-slate-400 dark:stroke-slate-500";

function Box({ x, y, width, height, title, note, titleY, noteY, centerX }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={6}
        strokeWidth={1}
        className={boxClass}
      />
      <text
        x={centerX}
        y={titleY}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={600}
        className={titleClass}
      >
        {title}
      </text>
      <text
        x={centerX}
        y={noteY}
        textAnchor="middle"
        fontSize={10.5}
        className={noteClass}
      >
        {note}
      </text>
    </g>
  );
}

function ProvenanceLoop() {
  return (
    <figure className="not-prose">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/60 sm:p-5">
        <svg
          viewBox="0 0 360 192"
          className="mx-auto h-auto w-full max-w-md"
          role="img"
          aria-label="Provenance loop. A saved snapshot with code hashes feeds replay, which rebuilds the bundle. The rebuilt bundle and the stored bundle both feed a byte-equality check, and the result is recorded back on the stored bundle."
        >
          <defs>
            <marker
              id="emu-provenance-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M0,0 L8,4 L0,8 z"
                className="fill-slate-400 dark:fill-slate-500"
              />
            </marker>
          </defs>

          <Box
            x={4}
            y={20}
            width={112}
            height={58}
            title="saved snapshot"
            note="inputs + code hashes"
            titleY={43}
            noteY={58}
            centerX={60}
          />
          <Box
            x={144}
            y={29}
            width={72}
            height={40}
            title="replay"
            note=""
            titleY={53}
            noteY={64}
            centerX={180}
          />
          <Box
            x={232}
            y={16}
            width={124}
            height={46}
            title="rebuilt bundle"
            note="byte for byte"
            titleY={36}
            noteY={51}
            centerX={294}
          />
          <Box
            x={20}
            y={120}
            width={118}
            height={48}
            title="stored bundle"
            note="the recorded output"
            titleY={140}
            noteY={155}
            centerX={79}
          />
          <Box
            x={208}
            y={116}
            width={148}
            height={52}
            title="byte equality"
            note="✓ equal / ✗ different"
            titleY={139}
            noteY={155}
            centerX={282}
          />

          <g
            fill="none"
            strokeWidth={1.5}
            className={arrowClass}
            markerEnd="url(#emu-provenance-arrow)"
          >
            <path d="M116 49 H 144" />
            <path d="M216 49 H 232" />
            <path d="M294 62 V 116" />
            <path d="M138 136 H 208" />
            <path d="M208 152 H 138" />
          </g>

          <text
            x={173}
            y={130}
            textAnchor="middle"
            fontSize={9.5}
            className={noteClass}
          >
            compare
          </text>
          <text
            x={173}
            y={168}
            textAnchor="middle"
            fontSize={9.5}
            className={noteClass}
          >
            result recorded
          </text>
        </svg>
      </div>
      <figcaption>
        Provenance. Every normalization input is saved as a self-contained
        snapshot with code hashes. Replay must rebuild the bundle byte for byte;
        the comparison is recorded against the stored bundle.
      </figcaption>
    </figure>
  );
}

export default ProvenanceLoop;
