"use client";

import { motion } from "motion/react";
import Funnel from "./figures/Funnel";
import { Reveal, Section, SectionHeading, useReduced } from "@/components/case-studies/shared/ui";
import WatchLink from "@/components/case-studies/shared/WatchLink";
import { conversions, timeline } from "@/data/inferathon";
import { IN_VIEW_MARGIN } from "@/components/case-studies/shared/config";

const ease = [0.22, 1, 0.36, 1] as const;

/** Chapter 4: the dates from sign-up to the final, then how many made it through each stage. */
export default function Weeks() {
  const reduce = useReduced();
  return (
    <Section id="weeks">
      <SectionHeading
        id="weeks-title"
        title="Sixteen days, problem to podium"
        index="04"
        intro="The problem statements went live on 5 December and the winners were named on 20 December. In between: a week of building, a round of mentoring and scoring, and a live final."
      />
      {/* A hairline draws across, and each date drops in after it. */}
      <ol className="relative grid gap-[1.618rem] sm:grid-cols-3 lg:grid-cols-6">
        <motion.span
          aria-hidden
          className="absolute top-[0.45rem] right-0 left-0 hidden h-px origin-left bg-line-strong lg:block"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          transition={{ duration: 1.4, ease }}
        />
        {timeline.map((r, i) => (
          <motion.li
            key={r.date}
            className="relative"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: IN_VIEW_MARGIN }}
            transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.12 }}
          >
            <span className={`relative z-10 block size-3.5 rounded-full border-2 border-ink ${i === 0 || i === timeline.length - 1 ? "bg-orange" : "bg-paper"}`} />
            <p className="label mt-[1rem] uppercase">{r.date}</p>
            <p className="mt-[0.382rem] font-display text-[1.272rem]/[1.5] leading-tight font-bold [font-stretch:90%]">{r.title}</p>
            <p className="mt-[0.382rem] text-[1rem]/[1.618] leading-snug text-muted">{r.text}</p>
            {r.video && <WatchLink href={r.video} label="Watch the final" />}
          </motion.li>
        ))}
      </ol>

      <div className="mt-[6.854rem] grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-[4.236rem]">
        <ol className="border-t border-line">
          {conversions.map((c, i) => (
            <Reveal key={c.text} as="li" delay={i * 90} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-[0.618rem] border-b border-line py-[1.618rem]">
              <span className="font-mono text-[11px] text-orange">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="display block text-[clamp(2.058rem,4.5vw,3.33rem)] leading-none">{c.ratio}</span>
                <span className="mt-[0.618rem] block text-[1.272rem]/[1.5] text-muted">{c.text}</span>
              </span>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
          <Funnel />
        </Reveal>
      </div>
    </Section>
  );
}
