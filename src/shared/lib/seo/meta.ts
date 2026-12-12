import type { Metadata } from "next";

export type ArticleOpenGraph = Omit<
  Extract<NonNullable<Metadata["openGraph"]>, { type: "article" }>,
  "images"
> & {
  images?: { url: string; width?: number; height?: number; alt?: string }[];
};

export function ensureAbsoluteUrl(input: string, origin: string): string {
  if (!input) return input;
  if (/^https?:\/\//i.test(input)) return input;
  const path = input.startsWith("/") ? input : `/${input}`;
  return `${origin}${path}`;
}

export function buildPostOpenGraph(params: {
  title: string;
  description?: string;
  url: string;
  cover?: string;
  coverAlt?: string;
  origin: string;
  authorName?: string;
  published: string;
  modified?: string;
}): ArticleOpenGraph {
  const {
    title,
    description,
    url,
    cover,
    coverAlt,
    origin,
    authorName = "Ihsan Nurul Habib",
    published,
    modified,
  } = params;
  const coverAbs = cover ? ensureAbsoluteUrl(cover, origin) : undefined;
  return {
    title,
    description,
    url,
    type: "article" as const,
    publishedTime: published,
    modifiedTime: modified || published,
    authors: [authorName],
    images: coverAbs
      ? [{ url: coverAbs, width: 1200, height: 630, alt: coverAlt }]
      : undefined,
  };
}

export function buildTwitterCard(params: {
  title: string;
  description?: string;
  cover?: string;
  origin: string;
}): NonNullable<Metadata["twitter"]> {
  const { title, description, cover, origin } = params;
  const coverAbs = cover ? ensureAbsoluteUrl(cover, origin) : undefined;
  return {
    card: "summary_large_image",
    title,
    description,
    images: coverAbs ? [coverAbs] : undefined,
  };
}
