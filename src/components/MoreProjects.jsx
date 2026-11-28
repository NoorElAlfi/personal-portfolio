import React from "react";
import Section from "./Section";
import Card from "./Card";
import ProjectLinks from "./ProjectLinks";
import RichText from "../lib/richText";
import { otherProjects } from "../data/projects";

/** Everything that is not featured, as compact entries so the lead projects stay in front. */
function MoreProjects() {
  if (otherProjects.length === 0) return null;
  return (
    <Section id="more-projects" title="More projects" eyebrow="03 / Additional work">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project) => (
          <Card key={project.id} interactive className="more-project-card flex flex-col p-5">
            <div className="flex flex-col">
              {/* Keep the heading before its metadata for the search index. */}
              <h3 className="order-2 mt-4 text-lg font-bold tracking-[-0.02em] text-ink">{project.title}</h3>
              <div className="order-1 flex items-center justify-between gap-3">
                <p className="font-mono text-micro font-semibold uppercase tracking-[0.12em] text-brand-700 dark:text-brand-300">{project.tag}</p>
                <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-brand-400" />
              </div>
            </div>
            <p className="mt-3 flex-grow text-sm leading-7 text-muted"><RichText text={project.description} /></p>
            <ProjectLinks links={project.links} />
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default MoreProjects;
