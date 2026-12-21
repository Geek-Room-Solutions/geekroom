import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Live event banners from Spaces (its site and upload CDN).
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "spaces.geekroom.co.in" },
      { protocol: "https", hostname: "d4808twzxm8g1.cloudfront.net" },
    ],
  },
  async redirects() {
    return [
      // Bifrost case study is taken down while the Bifrost team reviews it; send old links to the list
      { source: "/case-studies/bifrost", destination: "/case-studies", permanent: false },
    ];
  },
};

export default nextConfig;
