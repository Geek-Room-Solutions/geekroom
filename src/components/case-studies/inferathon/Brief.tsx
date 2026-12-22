"use client";

import Figure from "@/components/case-studies/shared/Figure";
import TypeLine from "@/components/case-studies/shared/TypeLine";
import { Reveal, Section, SectionHeading } from "@/components/case-studies/shared/ui";
import { brief, tracks } from "@/data/inferathon";

/** Chapter 2: the brief. What SIE is, its four jobs, the two tracks and the rules. */
export default function Brief() {
  return (
    <Section id="brief">
      <SectionHeading id="brief-title" title="The brief" index="02" />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <div className="max-w-[38.2rem]">
          {brief.paragraphs.map((t, i) => (
            <Reveal key={i} as="p" delay={i * 90} className={`mb-[1.618rem] leading-[1.618] ${i === 0 ? "text-[1.272rem]/[1.5] md:text-[1.618rem]/[1.236] leading-[1.5] text-paper" : "text-[1.272rem]/[1.5] text-muted"}`}>
              {t}
            </Reveal>
          ))}
          <p className="label mt-[2.618rem] mb-[1rem] uppercase">The four jobs SIE runs</p>
          <ul className="grid gap-[0.618rem] sm:grid-cols-2">
            {brief.jobs.map((j, i) => (
              <Reveal as="li" key={j.name} delay={100 + i * 80} className="group card relative overflow-hidden p-[1.618rem]">
                <p className="min-h-6"><TypeLine text={j.call} delay={i * 260} /></p>
                <p className="mt-[1rem] text-[1rem]/[1.618] leading-relaxed text-muted">{j.text}</p>
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-orange transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100" />
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
          <Figure name="Hub" label="Illustration: one central model linked to many small ones" caption="A frontier model plans. Small models on SIE do the retrieval, ranking and checks." />
        </Reveal>
      </div>

      <div className="mt-[4.236rem] grid gap-[0.618rem] md:grid-cols-2">
        {tracks.map((t, i) => (
          <Reveal key={t.id} delay={i * 100} className="card p-[1.618rem] sm:p-[2.618rem]">
            <p className="label uppercase">{t.short}</p>
            <p className="mt-[1rem] font-display text-[1.618rem]/[1.236] leading-tight font-bold [font-stretch:88%]">{t.name}</p>
            <p className="mt-[1rem] max-w-[34rem] text-[1rem]/[1.618] leading-relaxed text-muted">{t.text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={160}>
        <ul className="mt-[1.618rem] flex flex-wrap gap-[0.618rem]" aria-label="The rules">
          {brief.rules.map((r) => (
            <li key={r} className="rounded-full border border-line-strong px-[1rem] py-[0.382rem] text-[0.786rem]/[1.5] text-muted transition-colors hover:border-orange hover:text-paper">
              {r}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
