import Hero from "@/components/home/Hero";
import FeaturedEvents from "@/components/home/FeaturedEvents";
import Offerings from "@/components/home/Offerings";
import Impact from "@/components/home/Impact";
import Story from "@/components/home/Story";
import Speakers from "@/components/home/Speakers";
import Partners from "@/components/home/Partners";
import CommunityPartners from "@/components/ui/CommunityPartners";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import type { Metadata } from "next";
import { faqs } from "@/data/site";
import { stat } from "@/data/stats";
import { JsonLd, ORG_SUMMARY, faqLd } from "@/lib/jsonld";
import { spacesEvents } from "@/lib/spaces";
import { eventsByDate, isLiveNow } from "@/data/events";

// The home page answers "what is Geek Room": a title and description people actually search with.
export const metadata: Metadata = {
  title: { absolute: `Geek Room: Developer Community of ${stat.builders} Builders, Hackathons & Developer Marketing` },
  description: ORG_SUMMARY,
  alternates: { canonical: "/" },
};
// import JoinCta from "@/components/ui/JoinCta";

// Live events come from Spaces, so the page is rebuilt every 5 minutes.
export const revalidate = 300;

export default async function Home() {
  // Spaces hackathons and events run elsewhere (e.g. on Unstop) while they're live: running
  // events first, then upcoming ones, each newest first (sort is stable).
  const live = [...(await spacesEvents()), ...eventsByDate.filter((e) => isLiveNow(e))].sort(
    (a, b) => Number(b.status === "live") - Number(a.status === "live"),
  );
  return (
    <>
      <Hero />
      <FeaturedEvents live={live} />
      <Offerings />
      <Impact />
      <Story />
      <Speakers />
      <Partners />
      <CommunityPartners className="pb-24 md:pb-32" />
      <Testimonials />
      <Faq />
      <JsonLd data={faqLd(faqs)} />
      {/* <JoinCta /> */}
    </>
  );
}
