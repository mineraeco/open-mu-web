import type { MetadataRoute } from "next";
import { languages, localizedPath } from "@/lib/language";
import { languageAlternates, publicSeoPaths, siteUrl } from "@/lib/seo";
import { guideArticles } from "./guides/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...publicSeoPaths, ...guideArticles("en").map(guide => `/guides/${guide.slug}`)];
  return paths.flatMap(path => languages.map(language => ({
    url: siteUrl + localizedPath(path, language),
    alternates: { languages: languageAlternates(path) },
  })));
}
