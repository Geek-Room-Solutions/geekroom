import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/ui/SectionHead";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceCta from "@/components/services/ServiceCta";
import { contactHref } from "@/data/services";
import { stat } from "@/data/stats";
import { cities, fmt, funnelEvents, globalEvents, pastEvents } from "@/data/proof";
import { JsonLd, articleLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const path = "/guides/choosing-a-hackathon-partner";
const headline = "How to choose a hackathon organizer: a checklist for companies";
const description =
  "What to check before hiring a hackathon organizer or developer community, in India or globally: past events, real numbers, community reach, judges, logistics and reporting, with the questions to ask and a scoring sheet.";

export const metadata: Metadata = pageMetadata({ title: headline, description, path });

/** The scorecard: what matters, how much, and what good evidence looks like. */
const scorecard = [
  { area: "Past events and execution", weight: 20, evidence: "A public archive of events they ran themselves, with dates, venues, photos and winners, not only logos." },
  { area: "Real participation numbers", weight: 15, evidence: "Registrations, shortlisted teams, attendees and submissions per event. Registrations alone say little." },
  { area: "Community reach", weight: 15, evidence: "Where participants come from: channels, campus chapters, countries, and how many people actually show up." },
  { area: "Corporate track record", weight: 15, evidence: "Named companies they ran events with, case studies with outcomes, and clients you can call." },
  { area: "Global capability", weight: 10, evidence: "Online events open to every country, international participants and judges, and time-zone aware schedules." },
  { area: "Mentors and judges", weight: 10, evidence: "Who mentors and judges, and a rubric agreed with you before launch." },
  { area: "Logistics and production", weight: 10, evidence: "Venue, food, internet, stage, swag, photo and video, handled by a named team." },
  { area: "Reporting and follow-up", weight: 5, evidence: "A post-event report with every project link, plus content and a way to keep talking to participants." },
];

const questions = [
  "Show us three events you organized yourselves, with their numbers from registration to finale.",
  "Who on your team runs our event day to day?",
  "Where will participants come from, and how many usually attend versus register?",
  "Who are the mentors and judges, and how is judging scored?",
  "Can the event run online for builders in other countries?",
  "What exactly is in the post-event report? Can we see a sample?",
  "What is included in the price, and what costs extra (venue, prizes, travel)?",
  "Can we speak to a company you ran a hackathon for?",
];

const redFlags = [
  "Only registration counts, never attendance or submissions.",
  "Logos of big companies with no event pages, dates or case studies behind them.",
  "No named team, or everything subcontracted.",
  "No agreed judging rubric before launch.",
  "A proposal that doesn't mention your product or goals.",
];

const faqs = [
  { q: "What does a hackathon organizer do?", a: "They design the tracks and problem statements, find and select participants, arrange mentors and judges, run the online or in-person event, handle prizes and send a report afterwards." },
  { q: "Agency, community or platform: which do we need?", a: "Platforms give you registration and judging software; agencies run logistics; developer communities bring the participants. The best partners combine community reach with execution, so check both." },
  { q: "How long does organizing a hackathon take?", a: "About six to eight weeks for an online round with an in-person finale, and three to four weeks for an online-only event." },
  { q: "Online or in person?", a: "Online reaches builders in every country for less; in person gives deeper engagement and better hiring signal. Many companies run an online round and an in-person finale." },
];

export default function ChoosingPartnerGuide() {
  const ours = [
    { area: "Past events", answer: `${stat.events} events since 2023, ${pastEvents.length} with their own pages`, href: "/event" },
    { area: "Real numbers", answer: `${funnelEvents.length} events publish their full funnel, up to ${fmt(funnelEvents[0]?.funnel[0].value ?? 0)}+ applications`, href: "/hackathons-in-numbers" },
    { area: "Community reach", answer: `${stat.builders} builders in ${stat.countries} countries`, href: "/about-us" },
    { area: "Corporate track record", answer: `${stat.partners} partner companies and published case studies`, href: "/case-studies" },
    { area: "Global capability", answer: `${globalEvents.length} online global events; in-person in ${cities.length} Indian cities`, href: "/global-hackathons" },
  ];
  return (
    <>
      <JsonLd data={articleLd({ headline, description, path, datePublished: "2026-12-23" })} />
      <article className="shell pt-36 pb-16 md:pt-44">
        <p className="label">Guide · For companies</p>
        <h1 className="display mt-5 max-w-[22ch] text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">{headline}</h1>
        <p className="mt-8 max-w-[48rem] text-lg leading-relaxed text-muted">
          A good hackathon is decided before it launches, by who you pick to run it. Here is how to compare organizers, agencies and developer
          communities in India and globally: what to weigh, the questions to ask, and the warning signs. Written by Geek Room from running{" "}
          {stat.events} developer events since 2023.
        </p>
      </article>

      <section className="shell pb-20">
        <SectionHead size="sm" index="01" title={<>The <em>scorecard</em></>} intro="Score each organizer out of 100. Ask for evidence, not adjectives." />
        <div className="mt-10 overflow-x-auto rounded-[1.5rem] border border-line">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="bg-ink-2 font-mono text-xs text-subtle uppercase">
              <tr>
                <th className="p-4">What to check</th>
                <th className="p-4">Weight</th>
                <th className="p-4">Good evidence looks like</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {scorecard.map((r) => (
                <tr key={r.area}>
                  <td className="p-4 font-medium text-paper">{r.area}</td>
                  <td className="p-4 tabular-nums text-orange">{r.weight}</td>
                  <td className="p-4 text-muted">{r.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shell grid gap-10 pb-20 md:grid-cols-2">
        <div>
          <SectionHead size="sm" index="02" title={<>Questions to <em>ask</em></>} />
          <ol className="mt-8 list-decimal space-y-3 pl-5 text-paper">
            {questions.map((q) => (
              <li key={q} className="leading-relaxed">
                {q}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <SectionHead size="sm" index="03" title={<>Red <em>flags</em></>} />
          <ul className="mt-8 space-y-3 text-paper">
            {redFlags.map((r) => (
              <li key={r} className="flex gap-3 leading-relaxed">
                <span className="text-orange">✕</span> {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell pb-20">
        <SectionHead size="sm" index="04" title={<>How Geek Room <em>answers</em></>} intro="Our own evidence for each item, so you can hold us to the same standard." />
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {ours.map((o) => (
            <li key={o.area} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
              <span className="font-medium text-paper">{o.area}</span>
              <Link href={o.href} className="text-muted hover:text-orange">
                {o.answer} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ServiceFaq index="05" faqs={faqs} />

      <ServiceCta
        title={
          <>
            Score us <span className="[font-stretch:150%] font-light">on this list.</span>
          </>
        }
        body="Send us your brief and we'll answer every question above with links to the events behind it."
        href={contactHref("Host a hackathon")}
        secondary={{ href: "/hackathon-organizer", label: "How we organize hackathons" }}
      />
    </>
  );
}
