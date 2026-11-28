import React from 'react';
import { Link } from 'react-router-dom';

// Four results already published on this site, each linking to where they are shown.
const proof = [
  { value: '40+', label: 'test cases generated from YAML at Miipe, without the UI', to: '/blog/test-authoring-cli' },
  { value: '18 of 20', label: 'held-out questions where errag retrieved the right page, up from 4', to: '/blog/elden-ring-rag' },
  { value: '96,000/s', label: 'log lines parsed by SIEM Guard rules, against roughly 1 on the LLM path', to: '/blog/siem-guard-detection-hardening' },
  { value: '50+', label: 'defects found before production release across a 100k+ customer base', href: '#experience' },
];

function ProofTile({ value, label, to, href, index }) {
  const body = (
    <>
      <span aria-hidden="true" className="absolute right-4 top-3 flex items-center gap-2 font-mono text-micro text-faint">
        {String(index + 1).padStart(2, '0')} <span className="text-brand-600 dark:text-brand-300">↗</span>
      </span>
      <span className="pr-5 font-display text-[clamp(1.35rem,2.2vw,2rem)] font-extrabold tracking-[-0.045em] text-brand-700 dark:text-brand-300">{value}</span>
      <span className="mt-3 text-xs leading-5 text-muted">{label}</span>
    </>
  );
  return to ? (
    <Link to={to} className="proof-tile">{body}</Link>
  ) : (
    <a href={href} className="proof-tile">{body}</a>
  );
}

function ResearchSchematic() {
  return (
    <div className="research-schematic" aria-hidden="true">
      <svg viewBox="0 0 460 108" fill="none" focusable="false">
        <path className="schematic-track" d="M30 54H430M120 22V86M230 22V86M340 22V86" />
        <path className="schematic-flow" d="M30 54H430" />
        <path className="schematic-branch" d="M120 54L175 25H230M230 54L285 83H340" />
        {[30, 120, 230, 340, 430].map((x, index) => (
          <g key={x} transform={`translate(${x} 54)`}>
            <circle className="schematic-node-ring" r={index === 2 ? 15 : 10} />
            <rect className="schematic-node" x="-3.5" y="-3.5" width="7" height="7" />
          </g>
        ))}
      </svg>
      <span className="research-schematic-code">OBSERVE / EMULATE / DEFEND</span>
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section py-10 sm:py-16 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div className="reveal min-w-0">
          <span className="eyebrow">Agentic AI &amp; Security Engineer</span>
          <h1 id="hero-title" className="mt-5 font-display text-display font-extrabold tracking-[-0.07em] text-ink">
            Noor El Alfi<span className="text-brand-600 dark:text-signal">.</span>
          </h1>
          <div className="hero-rule" aria-hidden="true"><span /></div>
          <div className="mt-7 max-w-2xl space-y-5">
            <p className="hero-statement text-ink">
              I build and evaluate agentic AI systems, with a focus on security, <span className="text-muted">and I'm looking for AI engineer/researcher and security roles.</span>
            </p>
            <p className="max-w-xl text-[0.95rem] leading-7 text-muted">
              My work includes a test-authoring CLI that generated 40+ test cases from YAML without opening the UI, a security-log pipeline that parses 96,000 lines a second, and local LLM tooling.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="button-primary">View Projects <span aria-hidden="true">↓</span></a>
            <Link to="/blog" className="button-secondary">Read the Blog <span aria-hidden="true">→</span></Link>
            <a href="mailto:noor.alfi@gmail.com" className="button-secondary">Email <span aria-hidden="true">↗</span></a>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-muted">
            <a href="https://github.com/NoorElAlfi" target="_blank" rel="noopener noreferrer" className="py-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/noor-el-alfi-527a1a20a/" target="_blank" rel="noopener noreferrer" className="py-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink">LinkedIn <span aria-hidden="true">↗</span></a>
            <span className="text-xs font-normal text-faint">Languages: English, Arabic, German</span>
          </div>
        </div>

        <div className="hero-research-card reveal reveal-delay-1 p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-micro font-semibold uppercase tracking-[0.15em] text-signal">M.Sc. / EMU</p>
            <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] research-muted"><span className="status-dot" aria-hidden="true" /> Thesis defended</span>
          </div>
          <ResearchSchematic />
          <div className="mt-5 space-y-4 text-sm leading-6 research-muted">
            <p>
              I'm completing a research-based M.Sc. in AI and Cybersecurity at Queen's University (NSERC CREATE Cybersecurity Program).
            </p>
            <p className="research-thesis-status rounded-lg border border-signal/25 bg-signal/10 p-4 text-base font-semibold leading-6 text-[var(--research-text)]">
              My thesis is defended and I expect to graduate in May 2027.
            </p>
            <p>
              The thesis, EMU, is a cyber attack/defense emulation gym that trains reinforcement-learning agents for autonomous cyber operations.
            </p>
            <p className="border-t border-white/10 pt-4 text-xs leading-6">
              Previously I did adversarial red-teaming against frontier LLMs at Scale AI, and most recently I was a QA Automation Engineer at Miipe.
            </p>
          </div>
        </div>
      </div>

      <div className="reveal reveal-delay-2 mt-12">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="eyebrow">Selected measured results</span>
          <span className="hidden font-mono text-micro uppercase tracking-[0.12em] text-faint sm:block">Linked evidence / 01—04</span>
        </div>
        <ul aria-label="Selected measured results" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {proof.map((item, index) => (
            <li key={item.value} className="min-w-0">
              <ProofTile {...item} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
