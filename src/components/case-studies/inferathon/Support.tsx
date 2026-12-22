"use client";

import Credits from "./figures/Credits";
import { CountUp, GrowBar, Reveal, Section, SectionHeading } from "@/components/case-studies/shared/ui";
import { support } from "@/data/inferathon";

/** Chapter 3: what builders were given, as a ledger with bars on one scale, beside the credits figure. */
export default function Support() {
  const max = Math.max(...support.map((s) => s.value));
  const credits = support.filter((s) => !s.label.startsWith("Cash")).reduce((a, s) => a + s.value, 0);
  const total = support.reduce((a, s) => a + s.value, 0);
  return (
    <Section id="support">
      <SectionHeading
        id="support-title"
        title="What we put in builders' hands"
        index="03"
        intro={`Building on hosted models costs money. Participants and finalists got $${credits.toLocaleString("en-US")} in credits between them to cover it, on top of the $1,500 prize pool.`}
      />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-[4.236rem]">
        <div>
          <ul className="border-t border-line">
            {support.map((s, i) => (
              <Reveal key={s.label} as="li" delay={i * 80} className="border-b border-line py-[1.618rem]">
                <div className="flex items-baseline justify-between gap-[1rem]">
                  <p className="font-display text-[1.272rem]/[1.5] font-bold [font-stretch:90%]">{s.label}</p>
                  <p className="display text-[2.058rem]/[1.1] leading-none">
                    <span className="text-orange">$</span>
                    <CountUp to={s.value} />
                  </p>
                </div>
                <GrowBar value={s.value / max} trackClassName="mt-[1rem] h-1.5 bg-ink-3" className={i === 0 ? "bg-orange" : "bg-paper/60"} delay={i * 90} />
                <p className="mt-[1rem] text-[1rem]/[1.618] leading-snug text-muted"><span className="label mr-[0.618rem] uppercase">{s.who}</span>{s.note}</p>
              </Reveal>
            ))}
          </ul>
          <p className="label mt-[1rem]">In all: ${total.toLocaleString("en-US")} in credits and prizes.</p>
        </div>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
          <Credits />
        </Reveal>
      </div>
    </Section>
  );
}
