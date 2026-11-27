import React from "react";

function Arrow() {
  return <div aria-hidden="true" className="py-1 text-center text-xl text-slate-500 dark:text-slate-400">↓</div>;
}

function Card({ title, children, accent = false }) {
  return (
    <div className={`min-w-0 rounded-xl border p-3 ${accent ? "border-brand-300 bg-brand-50 dark:border-brand-700 dark:bg-brand-900/30" : "border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900"}`}>
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</div>
      <div className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{children}</div>
    </div>
  );
}

export default function PipelineDiagram() {
  return (
    <figure aria-label="Paper Updater pipeline from source metadata through retrieval, screening, diversity and grounded delivery">
      <div className="rounded-2xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950 sm:p-5">
        <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">From discovery to a bounded digest</div>
        <div className="grid gap-2 sm:grid-cols-3">
          <Card title="arXiv">First-posting dates; withdrawals excluded</Card>
          <Card title="Hugging Face">Paper upvotes and code links</Card>
          <Card title="GitHub">Repo discovery and historical star signals</Card>
        </div>
        <Arrow />
        <Card title="SQLite · persistent evidence" accent>Candidates, timestamped signals, features, ranks, selections and reading states</Card>
        <Arrow />
        <div className="grid gap-2 sm:grid-cols-3">
          <Card title="Lexical retrieval">BM25 over titles and abstracts</Card>
          <Card title="Semantic retrieval">Local bge embeddings and topic profiles</Card>
          <Card title="Personal feedback">Optional preference scores from likes</Card>
        </div>
        <Arrow />
        <Card title="Weighted rank fusion → LLM judge" accent>Relevance, significance and explanations; shortlist of 10 per topic/lane</Card>
        <Arrow />
        <Card title="Quality gates → diversity">Topic shares, adjacent-interest lane and maximal marginal relevance; 20-paper ceiling</Card>
        <Arrow />
        <Card title="Ground claims → render">Up to 8 fresh summaries; email, local dashboard and Obsidian notes</Card>
      </div>
      <figcaption>Current pipeline and configuration. Repository ranking also uses topical similarity and age-normalized star velocity.</figcaption>
    </figure>
  );
}
