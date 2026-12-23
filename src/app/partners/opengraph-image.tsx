import { renderOg } from "@/lib/og";
import { stat } from "@/data/stats";
import { asset } from "@/lib/asset";

export const alt = "Geek Room partners";
export const size = { width: 2400, height: 1260 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Partners",
    title: "The companies who back the build",
    subtitle: `${stat.partners} partner companies across AI, cloud, fintech, hiring and communities, with builders from ${stat.companies} companies.`,
    logos: [
      asset("/images/partners/groq.png"),
      asset("/images/partners/qdrant.png"),
      asset("/images/partners/mastercard.png"),
      asset("/images/partners/pathway.png"),
      asset("/images/partners/battery-smart.png"),
    ],
  });
}
