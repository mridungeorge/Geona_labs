import type { Metadata } from "next";
import { SITE } from "@/src/config/site";

/** Per-page metadata with canonical and og:url set together so they cannot disagree. */
export function pageMetadata(opts: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      url: opts.path,
      title: `${opts.title} — ${SITE.name}`,
      description: opts.description,
      // A page-level openGraph replaces the root one, so the card image is repeated here.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE.tagline }],
    },
    twitter: {
      title: `${opts.title} — ${SITE.name}`,
      description: opts.description,
      images: ["/opengraph-image"],
    },
  };
}
