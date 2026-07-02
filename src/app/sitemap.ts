import type { MetadataRoute } from "next";
import { getServiceSlugs } from "@/sanity/content";
import { client } from "@/sanity/client";
import { POST_SLUGS_QUERY } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

const STATIC_PATHS = ["", "/about", "/services", "/blog", "/contact"];

function entry(path: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}/ar${path}`,
    lastModified: new Date(),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])
      ),
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const serviceSlugs = await getServiceSlugs();

  let postSlugs: { slug: string }[] = [];
  if (isSanityConfigured) {
    try {
      postSlugs = await client.fetch(POST_SLUGS_QUERY);
    } catch {
      postSlugs = [];
    }
  }

  return [
    ...STATIC_PATHS.map(entry),
    ...serviceSlugs.map((s) => entry(`/services/${s.slug}`)),
    ...postSlugs.map((p) => entry(`/blog/${p.slug}`)),
  ];
}
