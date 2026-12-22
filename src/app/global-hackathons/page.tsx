import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, Globe2, Laptop, Trophy } from "lucide-react";
import GeekMark from "@/components/ui/GeekMark";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceCta from "@/components/services/ServiceCta";
import { contactHref } from "@/data/services";
import { site } from "@/data/site";
import { stat } from "@/data/stats";
import { globalEvents } from "@/data/proof";
import { spacesEvents } from "@/lib/spaces";
import { JsonLd, serviceLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 300;

const description = `Global online hackathons by Geek Room: open to builders in any country, run fully online, with a community of ${stat.builders} builders across ${stat.countries} countries. For builders who want to join and companies who want to host one.`;

export const metadata: Metadata = pageMetadata({
  title: "Global online hackathons, open to builders worldwide",
  description,
  path: "/global-hackathons",
});

const how = [
  { icon: Globe2, title: "Open to every country", text: "Anyone can register on Spaces, solo or in a team, wherever they live. Our community builds from 60+ countries." },
  { icon: Laptop, title: "Fully online", text: "Problem statements, mentoring, submissions and judging all happen online, so no one has to travel." },
  { icon: Clock3, title: "Time-zone friendly", text: "Build phases run for days, not hours, and deadlines are published in each builder's own time zone." },
  { icon: Trophy, title: "Real prizes and recognition", text: "Winners are announced publicly and every participant who qualifies gets a verified certificate on Spaces." },
];

const faqs = [
  { q: "Who can join a Geek Room global hackathon?", a: "Anyone, from any country: students, developers, designers, founders and working professionals. Registration is free on Spaces, solo or in a team." },
  { q: "Do I need to travel?", a: "No. Global hackathons run fully online, from problem statements to judging. Some events add an optional in-person finale for finalists." },
  { q: "How do I find the next global hackathon?", a: `Live and upcoming events are on Spaces by Geek Room (${site.spaces}). Past ones are listed on this page and on our events page.` },
  { q: "Can a company host a global hackathon with Geek Room?", a: "Yes. We design the tracks around your product, launch it to our worldwide community, run mentoring and judging online, and send you a report with every project link." },
  { q: "Is Geek Room only for India?", a: `No. Geek Room started in Delhi in 2023 and runs in-person events in India, but its online hackathons are global and its ${stat.builders} builders come from ${stat.countries} countries.` },
];

export default async function GlobalHackathonsPage() {
  const live = (await spacesEvents().catch(() => [])).filter((e) => /online|global/i.test(`${e.city} ${e.location ?? ""}`));
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Global online hackathons",
          serviceType: "Online hackathon organizer",
          description,
          path: "/global-hackathons",
          areaServed: ["Worldwide"],
        })}
      />
      <ServiceHero
        icon={<GeekMark className="h-7 w-auto" />}
        label="Global hackathons"
        title={
          <>
            Hackathons for the <em>whole world</em>.
          </>
        }
        intro={`Geek Room's global hackathons are online and open to every country. Builders from ${stat.countries} countries are part of the community, and companies use these events to put their product in front of developers worldwide.`}
        primary={{ href: live[0]?.href ?? site.spaces, label: live.length ? "Join a live hackathon" : "See what's on" }}
        secondary={{ href: contactHref("Host a hackathon"), label: "Host one with us" }}
        titleWidth="max-w-[13ch]"
      />

      {live.length ? (
        <section className="shell pt-16 pb-16 md:pt-24">
          <p className="label">Live now on Spaces</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {live.map((e) => (
              <li key={e.slug}>
                <a href={e.href} className="flex items-center justify-between gap-4 rounded-[1.5rem] border-2 border-orange bg-ink-2 p-6 hover:bg-ink-3">
                  <span>
                    <span className="block font-display text-2xl font-bold [font-stretch:90%]">{e.title}</span>
                    <span className="text-sm text-muted">{e.date ?? e.location}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-orange" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={`shell pb-24 md:pb-32 ${live.length ? "" : "pt-16 md:pt-24"}`}>
        <SectionHead index="01" title={<>How they <em>work</em></>} intro="Built so a student in Lagos and an engineer in Bengaluru get the same shot." />
        <div className="mt-14 grid border-t border-l border-line sm:grid-cols-2">
          {how.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.08} className="border-r border-b border-line p-6 md:p-8">
              <Icon className="size-5 text-orange" />
              <h2 className="mt-5 font-display text-2xl font-bold [font-stretch:90%]">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell pb-24 md:pb-32">
        <SectionHead index="02" title={<>Past global <em>events</em></>} intro="Every online hackathon and vibe-a-thon we've run, newest first." />
        <ul className="mt-14 divide-y divide-line border-y border-line">
          {globalEvents.map((e) => (
            <li key={e.slug}>
              <Link href={`/event/${e.slug}`} className="flex flex-wrap items-baseline justify-between gap-3 py-5 hover:text-orange">
                <span className="font-display text-2xl font-bold [font-stretch:90%]">{e.title}</span>
                <span className="font-mono text-xs text-subtle">
                  {e.kind} · {e.date ?? (e.iso || "Date to be announced")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ServiceFaq index="03" faqs={faqs} />

      <ServiceCta
        title={
          <>
            Reach builders <span className="[font-stretch:150%] font-light">in every time zone.</span>
          </>
        }
        body="Host a global hackathon on your product. We design the tracks, launch it worldwide and run it online, start to finish."
        href={contactHref("Host a hackathon")}
        secondary={{ href: "/hackathon-organizer", label: "All hackathon formats" }}
      />
    </>
  );
}
