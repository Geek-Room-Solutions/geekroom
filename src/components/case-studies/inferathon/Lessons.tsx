"use client";

import { Reveal, Section, SectionHeading } from "@/components/case-studies/shared/ui";
import { lessons } from "@/data/inferathon";

/** Chapter 9: what the finalists had in common, read across their repositories. */
export default function Lessons() {
  return (
    <Section id="lessons">
      <SectionHeading id="lessons-title" title="What we saw across the finalists" index="09" />
      <ol className="grid border-t border-line md:grid-cols-2">
        {lessons.map((l, i) => (
          <Reveal
            key={l.title}
            as="li"
            delay={(i % 2) * 90}
            className="border-b border-line py-[2.618rem] md:pr-[2.618rem] md:even:border-l md:even:border-line md:even:pl-[2.618rem]"
          >
            <span className="font-mono text-[11px] text-orange">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-[1rem] font-display text-[1.618rem]/[1.236] leading-tight font-bold [font-stretch:88%]">{l.title}</p>
            <p className="mt-[1rem] max-w-[38.2rem] text-[1.272rem]/[1.5] leading-[1.618] text-muted">{l.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
