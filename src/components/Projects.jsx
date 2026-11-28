import React from "react";
import Section from "./Section";
import Card from "./Card";
import ProjectLinks from "./ProjectLinks";
import RichText from "../lib/richText";
import { featuredProjects } from "../data/projects";

function ProjectTags({ tag }) {
  const tags = tag.split(',').map((item) => item.trim()).filter(Boolean);
  return (
    <ul aria-label="Project topics" className="flex flex-wrap gap-2">
      {tags.map((item) => <li key={item} className="tag">{item}</li>)}
    </ul>
  );
}

function ProjectGlyph({ index, featured = false }) {
  const paths = [
    'M4 56L30 42L55 49L83 19L110 35L142 12L176 24',
    'M4 50H35L53 24H83L105 57H136L153 36H176',
    'M4 58L32 58L32 31L68 31L68 45L108 45L108 17L145 17L145 36L176 36',
  ];
  return (
    <div aria-hidden="true" className={`project-glyph ${featured ? 'project-glyph-featured' : ''}`}>
      <svg viewBox="0 0 180 70" fill="none" focusable="false">
        <path className="project-glyph-grid" d="M0 17.5H180M0 35H180M0 52.5H180M45 0V70M90 0V70M135 0V70" />
        <path className="project-glyph-line" d={paths[index % paths.length]} />
        <rect className="project-glyph-point" x="79" y="15" width="8" height="8" />
        <rect className="project-glyph-point" x="138" y="32" width="8" height="8" />
      </svg>
    </div>
  );
}

/** The lead projects, with the published headline doing the visual work. */
function Projects() {
  return (
    <Section id="projects" title="Featured projects" eyebrow="01 / Selected work">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {featuredProjects.map((project, index) => {
          const featured = index === 0;
          return (
            <Card
              key={project.id}
              interactive
              className={`project-card ${featured ? 'project-card-featured md:col-span-2' : ''} flex flex-col overflow-hidden p-5 sm:p-7`}
            >
              <article data-project={project.id} className="flex h-full min-w-0 flex-col">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <span className="project-status">
                    <span aria-hidden="true" />
                    {String(index + 1).padStart(2, '0')} / {project.status}
                  </span>
                  <span className="font-mono text-micro uppercase tracking-[0.12em] text-faint">Selected work</span>
                </div>

                {featured ? (
                  <div className="grid flex-1 gap-7 md:grid-cols-[1.04fr_0.96fr] md:gap-10">
                    <div className="min-w-0">
                      <ProjectTags tag={project.tag} />
                      <h3 className="mt-5 max-w-xl text-3xl font-bold tracking-[-0.045em] text-ink sm:text-4xl">{project.title}</h3>
                      {project.headline && <p className="project-headline mt-6 max-w-xl text-xl font-semibold leading-snug tracking-[-0.025em] text-brand-700 dark:text-brand-300 sm:text-2xl">{project.headline}</p>}
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <ProjectGlyph index={index} featured />
                      <p className="mt-5 text-sm leading-7 text-muted"><RichText text={project.description} /></p>
                      <ProjectLinks links={project.links} />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <ProjectTags tag={project.tag} />
                      <ProjectGlyph index={index} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold tracking-[-0.03em] text-ink">{project.title}</h3>
                    {project.headline && <p className="project-headline mt-4 text-lg font-semibold leading-snug tracking-[-0.02em] text-brand-700 dark:text-brand-300">{project.headline}</p>}
                    <p className="mt-5 flex-grow text-sm leading-7 text-muted"><RichText text={project.description} /></p>
                    <ProjectLinks links={project.links} />
                  </>
                )}
              </article>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

export default Projects;
