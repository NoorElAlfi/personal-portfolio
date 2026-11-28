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
                </div>

                {featured ? (
                  <div className="grid flex-1 gap-7 md:grid-cols-[1.04fr_0.96fr] md:gap-10">
                    <div className="min-w-0">
                      <ProjectTags tag={project.tag} />
                      <h3 className="mt-5 max-w-xl text-3xl font-bold tracking-[-0.045em] text-ink sm:text-4xl">{project.title}</h3>
                      {project.headline && <p className="project-headline mt-6 max-w-xl text-xl font-semibold leading-snug tracking-[-0.025em] text-brand-700 dark:text-brand-300 sm:text-2xl">{project.headline}</p>}
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <p className="text-sm leading-7 text-muted"><RichText text={project.description} /></p>
                      <ProjectLinks links={project.links} />
                    </div>
                  </div>
                ) : (
                  <>
                    <ProjectTags tag={project.tag} />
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
