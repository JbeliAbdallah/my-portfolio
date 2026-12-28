import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  // Links shared before the surname was corrected.
  redirects() {
    return [
      {
        source: "/cv/Abdallah-Jbeli-CV.pdf",
        destination: "/cv/Abdallah-Jebali-CV.pdf",
        permanent: true,
      },
      {
        source: "/profile/abdallah-jbeli.webp",
        destination: "/profile/abdallah-jebali.webp",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
