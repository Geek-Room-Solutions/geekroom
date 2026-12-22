import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, Globe2, MapPin, Users } from "lucide-react";
import GeekMark from "@/components/ui/GeekMark";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Funnel from "@/components/ui/Funnel";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceCta from "@/components/services/ServiceCta";
import { contactHref } from "@/data/services";
import { stat } from "@/data/stats";
import { cities, finaleVenues, fmt, funnelEvents, globalEvents, publishedRegistrations } from "@/data/proof";
import { JsonLd, serviceLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const description = `Geek Room organizes hackathons for companies in India and worldwide: online global hackathons, in-person finales and hiring hackathons, run end to end for a community of ${stat.builders} builders in ${stat.countries} countries.`;

export const metadata: Metadata = pageMetadata({
  title: "Hackathon organizer for companies, in India and worldwide",
  description,
  path: "/hackathon-organizer",
});

const formats = [
  { title: "Global online hackathon", text: "Open to builders in any country, run fully online over one to two weeks, with mentoring, judging and winner announcements run by us.", where: "Worldwide" },
  { title: "In-person hackathon and finale", text: "An online round, shortlisting, then a 24 to 36 hour finale at your office or a venue we arrange, with food, stage and run of show.", where: "India" },
  { title: "Hiring hackathon", text: "Real problems from your team, scored on a rubric you agree, ending in a shortlist of people you can interview the next week.", where: "India + remote" },
  { title: "Vibe-a-thon", text: "A short online build sprint with AI coding tools, ideal to put a new product or API in many hands quickly.", where: "Worldwide" },
];

const steps = [
  { when: "Week 1–2", title: "Design", text: "Goals, tracks and problem statements built around your product; judging rubric, prizes and timeline agreed." },
  { when: "Week 2–5", title: "Reach", text: `Launch to ${stat.builders} builders through our channels, campus chapters and partners; registrations on Spaces.` },
  { when: "Week 5–6", title: "Select", text: "Every profile and team reviewed; mentors from your team and our network briefed." },
  { when: "Week 6–8", title: "Run", text: "Online build phase and, if you want one, an in-person finale; judging, winners and prizes." },
  { when: "After", title: "Report", text: "A report with registrations, submissions and every project link, plus winner content across our channels." },
];

const faqs = [
  { q: "Does Geek Room organize hackathons outside India?", a: `Yes. Our global hackathons run fully online and are open to builders in any country; our community spans ${stat.countries} countries. In-person finales so far have been in India (${cities.map(([c]) => c).join(", ")}).` },
  { q: "What does a company need to provide?", a: "The product or API, a few engineers for mentoring and judging, and the prize pool. We handle problem design, outreach, registrations, shortlisting, the event itself and the report." },
  { q: "How long does it take to organize a hackathon?", a: "Six to eight weeks is comfortable for an online round with an in-person finale; an online-only global hackathon can launch in three to four weeks." },
  { q: "How do we know the numbers are real?", a: "Each event page publishes its own figures, from registrations to finalists, and our case studies show what partners got out of it. We share every submission link with you." },
  { q: "Can the hackathon run on our platform or under our brand?", a: "Yes. It can be your branded event powered by Geek Room, co-hosted, or a track inside one of our flagships like HackBLR or Code Kshetra." },
  { q: "How do we start?", a: `Write to ${"team@geekroom.co.in"} or book a call. Tell us your goal and audience; we come back with formats, a timeline and a budget.` },
];

export default function HackathonOrganizerPage() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Hackathon organizing for companies",
          serviceType: "Hackathon organizer",
          description,
          path: "/hackathon-organizer",
          areaServed: ["India", "Worldwide"],
        })}
      />
      <ServiceHero
        icon={<GeekMark className="h-7 w-auto" />}
        label="For companies · Hackathon organizer"
        title={
          <>
            Hackathons, organized <em>end to end</em>.
          </>
        }
        intro={`Geek Room plans and runs hackathons for companies, in India and online worldwide: ${stat.events} developer events since 2023, ${fmt(publishedRegistrations)}+ registrations on the events that publish their numbers, finales at Microsoft, Mastercard and Paytm, and a community of ${stat.builders} builders in ${stat.countries} countries.`}
        primary={{ href: contactHref("Host a hackathon"), label: "Plan your hackathon" }}
        secondary={{ href: "#proof", label: "See the numbers" }}
        titleWidth="max-w-[14ch]"
      />

      {/* At a glance */}
      <section className="shell pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, value: stat.builders, label: "builders in the community" },
            { icon: Globe2, value: stat.countries, label: "countries they build from" },
            { icon: CalendarClock, value: stat.events, label: "events run since 2023" },
            { icon: MapPin, value: `${cities.length}`, label: `cities with in-person finales` },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="border-r border-b border-line p-6 md:p-8">
              <Icon className="size-5 text-orange" />
              <p className="display mt-6 text-5xl">{value}</p>
              <p className="mt-2 text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formats */}
      <section className="shell pb-24 md:pb-32">
        <SectionHead index="01" title={<>Pick the <em>format</em></>} intro="Four formats, each doing a different job. Most partners combine two in a year." />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {formats.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-line bg-ink-2 p-7">
                <span className="font-mono text-xs text-subtle uppercase">{f.where}</span>
                <h2 className="mt-4 font-display text-2xl font-bold [font-stretch:90%]">{f.title}</h2>
                <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Proof */}
      <section id="proof" className="shell scroll-mt-28 pb-24 md:pb-32">
        <SectionHead
          index="02"
          title={<>Published <em>numbers</em></>}
          intro="Every figure below comes from the event's own page: how many applied, and how many made it to the room."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {funnelEvents.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-ink-2 p-6">
                <p className="font-mono text-xs text-subtle">
                  {e.date ?? e.iso} · {e.city}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold [font-stretch:90%]">{e.title}</h3>
                <div className="mt-5 flex-1">
                  <Funnel stages={e.funnel} compact />
                </div>
                <Link href={`/event/${e.slug}`} className="mt-5 inline-flex items-center gap-1 font-mono text-xs tracking-[0.06em] text-orange uppercase hover:text-paper">
                  Event page <ArrowUpRight className="size-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.75rem] border border-line p-7">
            <p className="label">Finales hosted at</p>
            <p className="mt-4 leading-relaxed text-paper">{finaleVenues.join(" · ")}</p>
          </div>
          <div className="rounded-[1.75rem] border border-line p-7">
            <p className="label">Global online hackathons</p>
            <ul className="mt-4 space-y-1.5">
              {globalEvents.slice(0, 5).map((e) => (
                <li key={e.slug}>
                  <Link href={`/event/${e.slug}`} className="text-paper hover:text-orange">
                    {e.title}
                  </Link>
                  <span className="text-subtle"> · {e.kind}</span>
                </li>
              ))}
            </ul>
            <Link href="/global-hackathons" className="mt-4 inline-flex items-center gap-1 font-mono text-xs tracking-[0.06em] text-orange uppercase hover:text-paper">
              How global hackathons work <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="shell pb-24 md:pb-32">
        <SectionHead index="03" title={<>Eight weeks, <em>five steps</em></>} intro="What happens when, so your team knows exactly where to show up." />
        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05} className="h-full">
              <li className="flex h-full flex-col rounded-[1.75rem] border border-line bg-ink-2 p-6">
                <span className="font-mono text-xs text-subtle">{s.when}</span>
                <p className="mt-6 font-display text-xl font-bold [font-stretch:90%]">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 text-muted">
          Choosing between organizers? Read our{" "}
          <Link href="/guides/choosing-a-hackathon-partner" className="text-paper underline underline-offset-4 hover:text-orange">
            guide to picking a hackathon partner
          </Link>{" "}
          and our{" "}
          <Link href="/hackathons-in-numbers" className="text-paper underline underline-offset-4 hover:text-orange">
            hackathons in numbers
          </Link>
          .
        </p>
      </section>

      <ServiceFaq index="04" faqs={faqs} />

      <ServiceCta
        title={
          <>
            Tell us the goal, <span className="[font-stretch:150%] font-light">we&apos;ll plan the rest.</span>
          </>
        }
        body="Share what you want builders to make, where and when. We'll come back with a format, a timeline and a budget."
        href={contactHref("Host a hackathon")}
        secondary={{ href: "/case-studies", label: "Read case studies" }}
      />
    </>
  );
}
