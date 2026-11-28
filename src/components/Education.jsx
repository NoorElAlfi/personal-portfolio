import React from 'react';
import Section from './Section';
import Card from './Card';

const educationList = [
  {
    institution: "Queen's University",
    degree: 'Research-Based M.Sc. in AI and Cybersecurity (NSERC CREATE Cybersecurity Program); thesis defended',
    gpa: 'GPA 3.9/4.3',
    duration: '2022 - May 2027 (expected graduation)',
  },
  {
    institution: "Queen's University",
    degree: 'Bachelor of Computing (Hons.) with a specialization in Computer Science with Professional Internship',
    gpa: 'GPA 3.32/4.3',
    duration: '2017 - 2022',
  },
];

function Education() {
  return (
    <Section id="education" title="Education" eyebrow="05 / Research and study">
      <div className="grid gap-5 lg:grid-cols-2">
        {educationList.map((edu, index) => (
          <Card key={edu.degree} className={`education-card relative overflow-hidden p-6 sm:p-7 ${index === 0 ? 'education-primary' : ''}`}>
            <div className="flex items-start justify-between gap-5">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">{edu.institution}</h3>
              <span aria-hidden="true" className="font-mono text-micro text-faint">0{index + 1}</span>
            </div>
            <p className="mt-4 leading-7 text-muted">{edu.degree}</p>
            <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-xs text-faint">{edu.gpa}</span>
              <span className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">{edu.duration}</span>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default Education;
