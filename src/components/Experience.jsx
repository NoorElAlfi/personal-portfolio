import React from 'react';
import { Link } from 'react-router-dom';
import Section from './Section';
import Card from './Card';

const experiences = [
  {
    title: 'QA Automation Engineer',
    org: 'Miipe',
    duration: '12/2025 - 11/2026',
    promotion: {
      from: 'QA Analyst',
      fromDuration: '06/2025 - 12/2025',
      text: 'Promoted to QA Automation Engineer within six months of joining, by proactively pursuing automation opportunities beyond assigned scope.',
    },
    description:
      "Used AI-assisted (GitHub Copilot, Google AI) selector generation to accelerate Selenium/PyAutoGUI test-script authoring across 30+ automated enterprise workflows spanning web, desktop, and API layers. Validated Amdocs and Oracle Siebel CRM for one of Canada's largest telecom providers, identifying 50+ defects prior to production release across a 100k+ customer base.",
    feature: {
      heading: 'Built a CLI that generates our test cases without the UI',
      body: "Wrote a command-line tool for Miipe's test-automation platform that creates and edits test cases from YAML, so they can be generated in bulk instead of built click by click in the web UI. In a tenant the dev team set up for me, it generated 40+ test cases without opening the UI once. Claude Code, driving the tool, wrote an 8-step end-to-end purchase test from plain words that passed on the platform's executor, and repaired a broken test. playwright-cli rehearses tests in a real browser, so a wrong selector is caught before a long run.",
      to: '/blog/test-authoring-cli',
      label: 'Read the write-up',
    },
  },
  {
    title: 'AI Trainer, Adversarial Prompting (Contract)',
    org: 'Scale AI',
    duration: '03/2024 - 06/2025',
    description:
      'Performed systematic adversarial testing on frontier LLMs across 10+ projects and 50+ engineered prompts, spanning mathematics, programming, RLHF, guardrail-bypass, and model-stumping evaluations. Elicited restricted or unsafe outputs using narrative-reframing and authority-context jailbreak techniques to surface real safety gaps.',
  },
  {
    title: 'Security Technology Research Student',
    org: 'BlackBerry Limited',
    duration: '09/2023 - 12/2023',
    description:
      'Designed a testing framework evaluating SySeVR (deep-learning vulnerability detection) on C/C++ code, benchmarking precision/recall on CVE-linked datasets. Tested primarily against PuTTY (Git-diff analysis on unpatched builds, plus injected synthetic vulnerabilities) on AWS EC2, cutting dataset integration time by 60% and increasing model-evaluation throughput 3x.',
  },
  {
    title: 'Software Developer Intern',
    org: "Queen's Centre for Advanced Computing",
    duration: '05/2020 - 08/2021',
    description: (
      <>
        Led front-end development of a full-stack genetic variant database web application (React, MongoDB, email-based MFA) under faculty supervision, adopted by Queen's Biology/DNA research labs for real research use. Conducted a privacy audit of GPS sensor data via OsmAnd (Kotlin), identifying data-leakage vectors; credited in the acknowledgements of a peer-reviewed publication in{' '}
        <a href="https://journals.sagepub.com/doi/epub/10.1177/26349825251365637" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 hover:underline dark:text-brand-400">Environment and Planning F, 2025/2026</a>.
      </>
    ),
  },
  {
    title: 'Head Teaching Assistant',
    org: "Queen's University",
    duration: '01/2023 - 04/2023',
    description:
      'Managed 8 TAs for Introduction to Computer Programming II, guided 100+ students through complex topics in computer science, and led office hours. Developed instructional material that simplified challenging programming concepts for students.',
  },
];

function Experience() {
  return (
    <Section id="experience" title="Experience" eyebrow="02 / Work history">
      <ol className="experience-list space-y-5">
        {experiences.map((exp, index) => (
          <li key={`${exp.title}-${exp.org}`} className="experience-item grid gap-3 md:grid-cols-[9rem_1fr] md:gap-6">
            <div className="flex items-center gap-3 md:block md:pt-6">
              <span className="font-mono text-micro text-faint md:mb-2 md:block">{String(index + 1).padStart(2, '0')}</span>
              <span className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">{exp.duration}</span>
            </div>
            <Card className="p-6 sm:p-7">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">
                {exp.title} <span className="font-normal text-muted">at {exp.org}</span>
              </h3>
              {exp.promotion && (
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-2 text-sm text-muted">
                  <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 font-mono text-micro font-semibold uppercase tracking-wide text-brand-800 dark:border-brand-800 dark:bg-brand-900/40 dark:text-brand-200">
                    Promoted
                  </span>
                  <span>{exp.promotion.text}</span>
                  <span className="text-faint">
                    Previously {exp.promotion.from}, {exp.promotion.fromDuration}.
                  </span>
                </p>
              )}
              <p className="mt-3 text-[0.95rem] leading-7 text-muted">{exp.description}</p>
              {exp.feature && (
                <div className="mt-5 rounded-xl border-l-4 border-brand-500 bg-brand-50 p-5 dark:bg-brand-900/20">
                  <p className="text-sm font-bold text-ink">{exp.feature.heading}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">{exp.feature.body}</p>
                  <Link
                    to={exp.feature.to}
                    className="mt-3 inline-flex min-h-10 items-center py-2 text-sm font-bold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-ink dark:text-brand-300"
                  >
                    {exp.feature.label} &rarr;
                  </Link>
                </div>
              )}
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default Experience;
