import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap:
      "https://my-portfolio-2ve4miiu5-abdallah-jbeli.vercel.app/sitemap.xml",
  };
}
