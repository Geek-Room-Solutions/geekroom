import type { MetadataRoute } from "next";
import { events } from "@/data/events";
import { serviceList } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about-us", "/event", "/contact-us", "/services", ...serviceList.map((s) => s.href), "/partners", "/brochure", "/hackathon-organizer", "/global-hackathons", "/hackathons-in-numbers", "/guides/choosing-a-hackathon-partner", "/partners/wayzyy", "/case-studies", ...caseStudies.map((c) => `/case-studies/${c.slug}`), ...events.map((event) => `/event/${event.slug}`)]
    .map((path) => ({ url: `https://www.geekroom.co.in${path}` }));
}
