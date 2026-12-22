import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { it: `${profile.siteUrl}/it`, en: `${profile.siteUrl}/en` };
  return [
    { url: languages.it, alternates: { languages }, priority: 1 },
    { url: languages.en, alternates: { languages }, priority: 0.9 },
  ];
}
