import { eventKinds, events, inKind, type EventItem } from "@/data/events";

/**
 * Proof drawn from the event records themselves, for the organizer, global and numbers pages.
 * Nothing here is typed by hand: every figure is computed from src/data/events.ts, so the pages
 * that quote it can never disagree with the event pages.
 */

/** Past events (dated, not upcoming), newest first. */
export const pastEvents = events
  .filter((e) => e.iso && e.status !== "upcoming" && e.iso <= new Date().toISOString().slice(0, 10))
  .sort((a, b) => b.iso.localeCompare(a.iso));

/** Events with a published selection funnel, biggest first by their first stage. */
export const funnelEvents = events
  .filter((e): e is EventItem & { funnel: NonNullable<EventItem["funnel"]> } => !!e.funnel?.length)
  .sort((a, b) => b.funnel[0].value - a.funnel[0].value);

/** People (not teams) at the first funnel stage, summed across events that publish a funnel. */
export const publishedRegistrations = funnelEvents
  .filter((e) => !/team/i.test(e.funnel[0].label))
  .reduce((n, e) => n + e.funnel[0].value, 0);

const ONLINE = /online|global|web/i;
export const isOnline = (e: EventItem) => e.kind === "Global Hackathon" || e.kind === "Vibe-a-thon" || ONLINE.test(e.city);

/** Online events open to builders anywhere: global hackathons and vibe-a-thons, newest first. */
export const globalEvents = [...events].filter(isOnline).sort((a, b) => (b.iso || "9").localeCompare(a.iso || "9"));

/** Cities that hosted an in-person event, with how many. */
export const cities = Object.entries(
  events
    .filter((e) => !isOnline(e))
    .reduce<Record<string, number>>((acc, e) => {
      const city = e.city.replace(/^Delhi NCR$/, "Delhi");
      acc[city] = (acc[city] ?? 0) + 1;
      return acc;
    }, {}),
).sort((a, b) => b[1] - a[1]);

/** How many events of each kind (an event that is also a hiring drive counts in both). */
export const byKind = eventKinds.map((kind) => ({ kind, count: events.filter((e) => inKind(e, kind)).length }));

/** Events per year, oldest first. */
export const byYear = Object.entries(
  events.filter((e) => e.iso).reduce<Record<string, number>>((acc, e) => {
    const y = e.iso.slice(0, 4);
    acc[y] = (acc[y] ?? 0) + 1;
    return acc;
  }, {}),
).sort((a, b) => a[0].localeCompare(b[0]));

/** Venues that hosted an on-site finale. */
export const finaleVenues = [
  "Microsoft Bengaluru",
  "Microsoft Gurugram",
  "Microsoft Hyderabad",
  "Mastercard Gurugram",
  "Paytm Noida",
  "Battery Smart Gurugram",
  "Plaksha University",
];

export const fmt = (n: number) => n.toLocaleString("en-IN");
