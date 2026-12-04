// app/robots.ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.matias-ai.tech";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/verify-email"], // adicione as áreas privadas
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
