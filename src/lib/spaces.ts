import type { EventItem } from "@/data/events";

const SPACES = "https://spaces.geekroom.co.in";
const PROGRAMS = "https://api.spaces.geekroom.co.in/api/v1/programs";

type Program = {
  slug: string;
  title: string;
  tagline?: string;
  categories?: string[];
  mode: "online" | "offline" | "hybrid";
  city?: string;
  venue?: string;
  startDate: string;
  endDate: string;
  registrationDeadline?: string | null;
  registrationsPaused?: boolean;
  banner: string;
};

/** yyyy-mm-dd in India time, the calendar day the ticket's date chip shows. */
const istDay = (iso: string) => new Date(new Date(iso).getTime() + 5.5 * 3600_000).toISOString().slice(0, 10);

function toEvent(p: Program, now: Date): EventItem {
  const started = new Date(p.startDate) <= now;
  const open = !!p.registrationDeadline && new Date(p.registrationDeadline) > now;
  const online = p.mode === "online";
  return {
    slug: `spaces-${p.slug}`,
    title: p.title,
    kind: p.categories?.includes("global-hackathon") ? "Global Hackathon" : "Hackathon",
    status: started ? "live" : "upcoming",
    iso: istDay(open ? p.registrationDeadline! : started ? p.endDate : p.startDate),
    chipLabel: open ? "Registration closes" : started ? "Ends" : "Starts",
    city: online ? "Online" : (p.venue ?? ""),
    code: online ? "WEB" : p.city && /^[A-Z]{3}$/.test(p.city) && p.city !== "OTH" ? p.city : "IRL",
    location: online ? "Online, worldwide" : p.venue,
    image: p.banner.startsWith("http") ? p.banner : SPACES + p.banner,
    href: `${SPACES}/hackathons/${p.slug}`,
    register: { label: "Register on Spaces", url: `${SPACES}/hackathons/${p.slug}` },
    description: p.tagline ? [p.tagline] : [],
  };
}

/**
 * Every hackathon on Spaces that hasn't ended and is taking registrations (paused ones, e.g.
 * still under review, stay off), newest first, as event tickets that link to Spaces. Read fresh
 * every 5 minutes; if Spaces can't be reached, the list is empty and the page still renders.
 */
export async function spacesEvents(now = new Date()): Promise<EventItem[]> {
  try {
    const res = await fetch(PROGRAMS, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const { programs } = (await res.json()) as { programs: Program[] };
    return programs
      .filter((p) => new Date(p.endDate) > now && !p.registrationsPaused)
      .sort((a, b) => b.startDate.localeCompare(a.startDate))
      .map((p) => toEvent(p, now));
  } catch {
    return [];
  }
}
