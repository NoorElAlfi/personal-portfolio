import React from 'react';
import Section from './Section';

const skillGroups = [
  {
    category: 'AI / ML',
    description: 'PyTorch, Stable-Baselines3, reinforcement learning, LLM adversarial testing & red-teaming, prompt engineering.',
  },
  {
    category: 'Agentic AI Tooling',
    description: 'Claude Code, Pi, OpenCode, DSPy, GEPA, Ollama (local LLM deployment).',
  },
  {
    category: 'Security Tools & Methodologies',
    description: 'Metasploit, Nmap, Wireshark, Caldera, Velociraptor, X-Ways Forensics, Volatility, CybORG, MITRE ATT&CK.',
  },
  {
    category: 'Engineering Toolkit',
    description: 'Python, C/C++, JavaScript/TypeScript, Selenium, Playwright, Docker, AWS, VMware, React.',
  },
];

function Skills() {
  return (
    <Section id="skills" title="Skills" eyebrow="04 / Technical toolkit">
      <div className="skills-panel">
        {skillGroups.map((group, index) => (
          <article key={group.category} className="skill-group">
            <div className="flex items-center justify-between gap-4">
              <span aria-hidden="true" className="skill-bracket">[</span>
              <span aria-hidden="true" className="font-mono text-micro text-faint">{String(index + 1).padStart(2, '0')} / 04</span>
              <span aria-hidden="true" className="skill-bracket">]</span>
            </div>
            <h3 className="mt-5 font-mono text-sm font-bold text-brand-700 dark:text-brand-300">{group.category}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{group.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Skills;
