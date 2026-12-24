import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Live event banners from Spaces (its site and upload CDN).
  images: {
    // Vercel Hobby allows 5,000 image transformations a month; images are already sized on CloudFront.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "spaces.geekroom.co.in" },
      { protocol: "https", hostname: "d4808twzxm8g1.cloudfront.net" },
    ],
  },
  async redirects() {
    return [
      // Static images and PDFs moved to S3 behind CloudFront (src/lib/asset.ts); old links and
      // cached link previews that still point here follow it.
      { source: "/images/:path*", destination: "https://d4808twzxm8g1.cloudfront.net/site/geekroom/images/:path*", permanent: true },
      { source: "/geek-room-partnership-proposal.pdf", destination: "https://d4808twzxm8g1.cloudfront.net/site/geekroom/geek-room-partnership-proposal.pdf", permanent: true },
      { source: "/global-hackathon-geekroom.pdf", destination: "https://d4808twzxm8g1.cloudfront.net/site/geekroom/global-hackathon-geekroom.pdf", permanent: true },
      // Bifrost case study is taken down while the Bifrost team reviews it; send old links to the list
      { source: "/case-studies/bifrost", destination: "/case-studies", permanent: false },
    ];
  },
};

export default nextConfig;
