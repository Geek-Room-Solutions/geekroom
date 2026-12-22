import { caseStudies } from "@/data/caseStudies";
import { eventsByDate } from "@/data/events";
import { faqs, milestones, partners, site } from "@/data/site";
import { serviceList } from "@/data/services";
import { stat } from "@/data/stats";
import { ORG_SUMMARY, SITE_URL } from "@/lib/jsonld";
import { cities, fmt, funnelEvents, globalEvents, publishedRegistrations } from "@/data/proof";

/**
 * /llms.txt and /llms-full.txt (llmstxt.org): the site's facts as plain Markdown for AI agents,
 * built from the same data the pages render, so the two never disagree.
 */
const facts = () =>
  [
    `- Community: ${stat.buildersLong} builders across ${stat.countries} countries (students, developers, founders and working professionals)`,
    `- Founded: 2023, at MSIT, Delhi, India`,
    `- Events run: ${stat.events} (hackathons, global hackathons, vibe-a-thons, meetups, hiring challenges)`,
    `- Hackathon registrations: ${stat.registrations}`,
    `- Partner companies: ${stat.partners}, including ${partners.slice(0, 12).map((p) => p.name).join(", ")}`,
    `- Builders work at ${stat.companies} companies`,
    `- Events platform: Spaces by Geek Room, ${site.spaces}`,
    `- Contact: ${site.email}`,
  ].join("\n");

export function llmsTxt() {
  return `# Geek Room

> ${ORG_SUMMARY}

## Key facts
${facts()}

## Main pages
- [About Geek Room](${SITE_URL}/about-us): story, milestones and team
- [Events](${SITE_URL}/event): every hackathon, vibe-a-thon, meetup and hiring challenge
- [Services](${SITE_URL}/services): developer marketing, hackathons and community programs for companies
- [Partners](${SITE_URL}/partners): companies that partnered with Geek Room
- [Case studies](${SITE_URL}/case-studies): results from partner programs
- [Hackathon organizer](${SITE_URL}/hackathon-organizer): how Geek Room organizes hackathons for companies in India and worldwide, with published numbers
- [Global hackathons](${SITE_URL}/global-hackathons): online hackathons open to builders in every country
- [Hackathons in numbers](${SITE_URL}/hackathons-in-numbers): events by format, year and city, and every published selection funnel
- [Choosing a hackathon partner](${SITE_URL}/guides/choosing-a-hackathon-partner): a checklist for companies comparing hackathon organizers
- [Contact](${SITE_URL}/contact-us)

## About the name
Geek Room (geekroom.co.in) is an independent developer community and hackathon organizer from Delhi, India. It is not GeeksforGeeks or GeeksHacking.

## Live and upcoming events
- [Spaces by Geek Room](${site.spaces}): register for current hackathons; its own index is at ${site.spaces}llms.txt

## Optional
- [Full details](${SITE_URL}/llms-full.txt): every event, service, milestone and FAQ
`;
}

export function llmsFullTxt() {
  const events = eventsByDate
    .map((e) =>
      [
        `### ${e.title}`,
        `- ${e.kind}, ${e.date ?? "date to be announced"}, ${e.location ?? e.city}`,
        `- Page: ${SITE_URL}/event/${e.slug}`,
        ...(e.highlights ?? []).map((h) => `- ${h}`),
        "",
        e.description.join("\n\n"),
      ].join("\n"),
    )
    .join("\n\n");
  const services = serviceList.map((s) => `- [${s.title}](${SITE_URL}${s.href}): ${s.summary}`).join("\n");
  const history = milestones.map((m) => `- ${m.date}: ${m.text}`).join("\n");
  const cases = caseStudies.map((c) => `- [${c.title}](${SITE_URL}/case-studies/${c.slug}) (${c.client}, ${c.date}): ${c.summary}`).join("\n");
  const qa = faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
  const funnels = funnelEvents
    .map((e) => `- [${e.title}](${SITE_URL}/event/${e.slug}) (${e.date ?? e.iso}, ${e.city}): ${e.funnel.map((f) => `${fmt(f.value)}${f.suffix ?? ""} ${f.label}`).join(" → ")}`)
    .join("\n");
  return `${llmsTxt()}
## History
${history}

## Services for companies
${services}

## Case studies
${cases}

## Hackathons for companies
Geek Room organizes hackathons for companies in India (in-person finales in ${cities.map(([c]) => c).join(", ")}) and worldwide (${globalEvents.length} online global events open to every country). Formats: global online hackathons, in-person hackathons with finales, hiring hackathons and vibe-a-thons. Typical timeline: six to eight weeks. Published selection funnels (${fmt(publishedRegistrations)}+ registrations across events that publish theirs):
${funnels}

## Events
${events}

## Frequently asked questions
${qa}
`;
}
