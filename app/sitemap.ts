import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", changeFrequency: "monthly" },
    { path: "about", changeFrequency: "yearly" },
    { path: "services", changeFrequency: "monthly" },
    { path: "process", changeFrequency: "yearly" },
    { path: "projects", changeFrequency: "monthly" },
    { path: "team", changeFrequency: "yearly" },
    { path: "contact", changeFrequency: "yearly" },
  ] as const;

  return routes.map(({ path, changeFrequency }) => ({
    url: path ? `${siteUrl}/${path}` : siteUrl,
    lastModified: new Date(),
    changeFrequency,
    priority: path ? 0.8 : 1,
  }));
}
