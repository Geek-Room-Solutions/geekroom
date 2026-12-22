import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/ui/SectionHead";
import Funnel from "@/components/ui/Funnel";
import ServiceCta from "@/components/services/ServiceCta";
import { contactHref } from "@/data/services";
import { stat } from "@/data/stats";
import { byKind, byYear, cities, fmt, funnelEvents, globalEvents, pastEvents, publishedRegistrations } from "@/data/proof";
import { JsonLd, datasetLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const path = "/hackathons-in-numbers";
const updated = "2026-12-23";
const description = `Geek Room's hackathons in numbers: ${stat.events} developer events since 2023, registrations and selection funnels per event, events by format, year and city, and global online reach across ${stat.countries} countries.`;

export const metadata: Metadata = pageMetadata({ title: "Hackathons in numbers: Geek Room's events, 2023 to today", description, path });

export default function HackathonsInNumbers() {
  const maxKind = Math.max(...byKind.map((k) => k.count));
  const maxYear = Math.max(...byYear.map(([, n]) => n));
  return (
    <>
      <JsonLd
        data={datasetLd({
          name: "Geek Room hackathons in numbers",
          description,
          path,
          dateModified: updated,
          variables: ["Events by format", "Events by year", "Events by city", "Registrations per event", "Teams shortlisted per event", "Finalists per event"],
        })}
      />
      <section className="shell pt-36 pb-16 md:pt-44">
        <p className="label">Data · Updated {updated}</p>
        <h1 className="display mt-5 max-w-[18ch] text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
          Hackathons in <em>numbers</em>
        </h1>
        <p className="mt-8 max-w-[48rem] text-lg leading-relaxed text-muted">
          What Geek Room&apos;s developer events look like, from the events&apos; own published figures. Free to cite with a link to this page.
        </p>
        <div className="mt-12 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: stat.builders, label: "builders in the community" },
            { value: stat.countries, label: "countries" },
            { value: stat.events, label: "events since 2023" },
            { value: `${fmt(publishedRegistrations)}+`, label: `registrations across the ${funnelEvents.filter((e) => !/team/i.test(e.funnel[0].label)).length} events that publish theirs` },
          ].map((s) => (
            <div key={s.label} className="border-r border-b border-line p-6 md:p-8">
              <p className="display text-5xl">{s.value}</p>
              <p className="mt-2 text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell grid gap-10 pb-20 lg:grid-cols-2">
        <div>
          <SectionHead size="sm" index="01" title={<>By <em>format</em></>} intro={`${pastEvents.length} dated events listed on our events page.`} />
          <ul className="mt-8 space-y-3">
            {byKind.map((k) => (
              <li key={k.kind}>
                <div className="flex justify-between text-sm">
                  <span className="text-paper">{k.kind === "Hiring" ? "Hiring challenge" : k.kind}</span>
                  <span className="tabular-nums text-muted">{k.count}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-ink-3">
                  <div className="h-2 rounded-full bg-orange" style={{ width: `${(k.count / maxKind) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHead size="sm" index="02" title={<>By <em>year</em></>} />
          <ul className="mt-8 space-y-3">
            {byYear.map(([year, n]) => (
              <li key={year}>
                <div className="flex justify-between text-sm">
                  <span className="text-paper">{year}</span>
                  <span className="tabular-nums text-muted">{n}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-ink-3">
                  <div className="h-2 rounded-full bg-orange" style={{ width: `${(n / maxYear) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell pb-20">
        <SectionHead size="sm" index="03" title={<>Where they <em>happened</em></>} />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-line p-6">
            <p className="label">In person, India</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {cities.map(([city, n]) => (
                <li key={city} className="flex justify-between gap-3 text-paper">
                  {city} <span className="tabular-nums text-muted">{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.5rem] border border-line p-6">
            <p className="label">Online, worldwide</p>
            <p className="display mt-4 text-5xl">{globalEvents.length}</p>
            <p className="mt-2 text-muted">
              global hackathons and vibe-a-thons open to every country.{" "}
              <Link href="/global-hackathons" className="text-paper underline underline-offset-4 hover:text-orange">
                See them
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="shell pb-24 md:pb-32">
        <SectionHead size="sm" index="04" title={<>Selection <em>funnels</em></>} intro="From registration to the finale, as published on each event page." />
        <div className="mt-8 overflow-x-auto rounded-[1.5rem] border border-line">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="bg-ink-2 font-mono text-xs text-subtle uppercase">
              <tr>
                <th className="p-4">Event</th>
                <th className="p-4">Date · City</th>
                <th className="p-4">Funnel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {funnelEvents.map((e) => (
                <tr key={e.slug}>
                  <td className="p-4">
                    <Link href={`/event/${e.slug}`} className="font-medium text-paper hover:text-orange">
                      {e.title}
                    </Link>
                  </td>
                  <td className="p-4 text-muted">
                    {e.date ?? e.iso} · {e.city}
                  </td>
                  <td className="w-[45%] p-4">
                    <Funnel stages={e.funnel} compact />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ServiceCta
        title={
          <>
            Want numbers like these <span className="[font-stretch:150%] font-light">on your product?</span>
          </>
        }
        body="Host a hackathon with Geek Room, in India or online worldwide."
        href={contactHref("Host a hackathon")}
        secondary={{ href: "/hackathon-organizer", label: "How we organize hackathons" }}
      />
    </>
  );
}
