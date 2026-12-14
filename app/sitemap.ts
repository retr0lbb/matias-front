// app/sitemap.ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.matias-ai.tech";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, priority: 1 },
    { url: `${BASE_URL}/privacidade`, priority: 0.3 },
    { url: `${BASE_URL}/termos`, priority: 0.3 },
    // { url: `${BASE_URL}/precos`, priority: 0.8 },
    // só páginas públicas e indexáveis
  ];
}
