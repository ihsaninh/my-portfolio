import type { Metadata } from "next";

export const BLOG_TITLE_BASE =
  "Blog – Next.js, Tooling, and Engineering Guides";
export const BLOG_DESC_BASE =
  "Practical articles on modern web development: Next.js/React, performance, testing, tooling, cloud, UX, accessibility, architecture, and more.";

/** Rendered from the homepage; see app/opengraph-image.png. */
const SITE_IMAGE = "/opengraph-image.png";

export function getBlogPageMetadata(): Metadata {
  const title = BLOG_TITLE_BASE;
  const description = BLOG_DESC_BASE;
  const canonical = "/blog";

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: [{ url: SITE_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_IMAGE],
    },
  };
}
