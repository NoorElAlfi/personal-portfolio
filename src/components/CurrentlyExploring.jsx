import React from "react";
import Section from "./Section";
import Card from "./Card";
import RichText from "../lib/richText";
import { nowItems } from "../data/now";

function CurrentlyExploring() {
  return (
    <Section
      id="currently-exploring"
      title="Currently Exploring"
      eyebrow="06 / Current questions"
      subtitle="Active curiosity, not claimed expertise: things I'm reading about and tinkering with right now."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {nowItems.map((item, index) => (
          <Card key={item.id} className="exploring-card border-dashed p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-mono text-sm font-bold text-brand-700 dark:text-brand-300">{item.title}</h3>
              <span aria-hidden="true" className="font-mono text-micro text-faint">0{index + 1}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted"><RichText text={item.description} /></p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default CurrentlyExploring;
