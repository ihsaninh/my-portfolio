import { SITE_AUTHOR, SITE_URL } from "@/src/shared/lib/constants";
import { getAllPostsMeta } from "@/src/shared/lib/mdx";

export const dynamic = "force-static";

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(date: string): string {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toUTCString();
}

export function GET() {
  const posts = getAllPostsMeta().slice(0, 50);

  const items = posts.map((post) => {
    const url = `${SITE_URL}/blog/${post.slug}`;
    const summary = post.excerpt || post.description || "";
    const categories = (post.tags ?? [])
      .map((tag) => `<category>${escapeXml(tag)}</category>`)
      .join("");
    return [
      "<item>",
      `<title>${escapeXml(post.title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${toRfc822(post.date)}</pubDate>`,
      `<description>${escapeXml(summary)}</description>`,
      categories,
      "</item>",
    ].join("");
  });

  const lastBuild = posts[0] ? toRfc822(posts[0].date) : "";

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(`${SITE_AUTHOR}: Things I wrote down`)}</title>
<link>${SITE_URL}/blog</link>
<description>Notes from work on React, Next.js, React Native and AI coding tools.</description>
<language>en</language>
<lastBuildDate>${lastBuild}</lastBuildDate>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
