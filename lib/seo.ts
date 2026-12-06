import type { Metadata } from "next";
import { siteOrigin } from "@/lib/server/seo";

/**
 * ONE SHAPE FOR EVERY INDEXABLE PAGE.
 *
 * The root layout used to declare `alternates.canonical: "/"`, which every route
 * without its own metadata inherited — so /curriculum, /subjects, /about and
 * /help all told a crawler they were the homepage. A canonical is a claim about
 * the page it appears on, so it belongs to the page, not the shell.
 *
 * This helper also keeps the Open Graph and Twitter objects complete when a page
 * overrides them: Next replaces the nested object rather than merging it, and a
 * page that lost `siteName` or the card type would still render, just worse.
 * The image itself is supplied by `app/opengraph-image.tsx`, so no page has to
 * name a file that can drift.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const base = siteOrigin();
  const image = `${base}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: "OpenMind",
      locale: "en_GB",
      title,
      description,
      url: `${base}${path}`,
      images: [{
        url: image,
        width: 1200,
        height: 630,
        alt: "OpenMind — free lessons that work without a signal",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/**
 * A breadcrumb trail a crawler can read without executing the app.
 *
 * Every path is absolute and built from the same origin as the canonical, so a
 * breadcrumb can never point at a different host from the page that carries it.
 */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const base = siteOrigin();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}
