"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Compare from "@/components/case-studies/shared/Compare";
import Winner from "@/components/case-studies/shared/Winner";
import Lens from "./figures/Lens";
import Podium from "./figures/Podium";
import Swap from "./figures/Swap";
import { GrowBar, Reveal, Section, SectionHeading } from "@/components/case-studies/shared/ui";
import { useScrollTo } from "@/components/case-studies/shared/scroll";
import { landmark, media, podium, tailorcut } from "@/data/inferathon";

/** Chapter 6: the two winners side by side, each row jumping to its chapter. */
export function PodiumSection() {
  const scrollToTarget = useScrollTo();
  return (
    <Section id="podium">
      <SectionHeading id="podium-title" title="The winners" index="06" intro="On 20 December the judges picked one winner per track: Team ZeroDay in Track 1 and Team Sunshine in Track 2." />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <Reveal className="card p-[1.618rem] sm:p-[2.618rem]">
          <Podium />
        </Reveal>
        <ol className="border-t border-line">
          {podium.map((w) => (
            <li key={w.id} className="border-b border-line">
              <a
                href={`#${w.id}`}
                onClick={(e) => { e.preventDefault(); scrollToTarget(`#${w.id}`); }}
                className="group grid grid-cols-[4.236rem_minmax(0,1fr)_auto] items-center gap-[1rem] py-[1rem]"
              >
                <span className="display text-[2.618rem]/[1] text-orange tnum">T{w.track}</span>
                <span>
                  <span className="block font-display text-[1.618rem]/[1.236] font-bold [font-stretch:85%]">{w.name}</span>
                  <span className="block text-[0.786rem]/[1.5] text-subtle">Winner, Track {w.track} · {w.team}</span>
                </span>
                <ArrowDown className="size-4 text-subtle transition-transform duration-300 group-hover:translate-y-1 group-hover:text-orange" aria-hidden />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function Landmark() {
  return (
    <Winner
      id="landmark"
      index="07"
      place="Winner, Track 2"
      track={`Agentic Engineering · Team ${landmark.team} · India`}
      builder={landmark.builders}
      name="Landmark"
      tagline={landmark.tagline}
      text={landmark.text}
      figure={<Lens />}
      stats={landmark.stats}
      extra={
        <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-[4.236rem]">
          <ol className="border-t border-line">
            {landmark.steps.map((s, i) => (
              <Reveal key={s.name} as="li" delay={i * 70} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-[0.618rem] border-b border-line py-[1rem]">
                <span className="font-mono text-[11px] text-orange">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-[1.272rem]/[1.5] font-bold [font-stretch:90%]">{s.name}</span>
                  <span className="mt-[0.382rem] block text-[1rem]/[1.618] leading-snug text-muted">{s.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={120} className="card p-[1.618rem] sm:p-[1.618rem]">
            <p className="label mb-[1.618rem] uppercase">Finding the right past fix: SIE search and rerank against keyword search</p>
            <Compare rows={landmark.compare} oneLabel="SIE Arctic embed + Qwen3 rerank" manyLabel="Keyword search (BM25)" />
          </Reveal>
        </div>
      }
      repo={landmark.repo}
      media={media.landmark}
      mediaRatio="silver"
    />
  );
}

export function Tailorcut() {
  return (
    <Winner
      id="tailorcut"
      index="08"
      place="Winner, Track 1"
      track={`Agentic Businesses in India · Team ${tailorcut.team} · India`}
      builder={tailorcut.builders}
      name="Tailorcut"
      tagline={tailorcut.tagline}
      text={tailorcut.text}
      figure={<Swap />}
      stats={tailorcut.stats}
      extra={
        <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
          <Reveal className="card p-[1.618rem] sm:p-[1.618rem]">
            <p className="label mb-[1.618rem] uppercase">One FAQ ranker: a large model against a small SIE model</p>
            <Compare rows={tailorcut.compare} oneLabel="Small SIE model" manyLabel="Large model" />
          </Reveal>
          <div>
            <p className="label mb-[1rem] uppercase">The bar each swap has to clear</p>
            <ul className="border-t border-line">
              {tailorcut.gates.map((g, i) => (
                <li key={g.kind} className="grid grid-cols-[1fr_6rem_3rem] items-center gap-[1rem] border-b border-line py-[1rem]">
                  <span>
                    <span className="block text-[1rem]/[1.618]">{g.kind}</span>
                    <span className="block text-[0.786rem]/[1.5] text-subtle">{g.text}</span>
                  </span>
                  <GrowBar value={g.bar / 100} trackClassName="h-1.5 bg-ink-3" className="bg-orange" delay={i * 80} />
                  <span className="display text-right text-[1.618rem]/[1.236] tnum">{g.bar}<span className="text-orange">%</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-[1rem] text-[0.786rem]/[1.5] leading-snug text-muted">
              Accuracy may drop by one point at most. A swap is proposed only when the result holds on samples the check never tuned on.
            </p>
            <a href={tailorcut.live} target="_blank" rel="noopener noreferrer" className="label mt-[1.618rem] inline-flex items-center gap-1 uppercase transition-colors hover:text-orange">
              Try it live <ArrowUpRight className="size-3" aria-hidden />
            </a>
          </div>
        </div>
      }
      repo={tailorcut.repo}
    />
  );
}
