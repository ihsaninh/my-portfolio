import { SITE_AUTHOR, SITE_URL } from "@/src/shared/lib/constants";
import { getAllPostsMeta } from "@/src/shared/lib/mdx";

export const dynamic = "force-static";

function formatDate(date: string): string {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? String(date)
    : parsed.toISOString().slice(0, 10);
}

function escapeLinkText(text: string): string {
  return text.replace(/[[\]]/g, "");
}

export function GET() {
  const posts = getAllPostsMeta();

  const postLines = posts.map((post) => {
    const summary = post.excerpt || post.description;
    const suffix = summary ? `: ${summary}` : "";
    return `- [${escapeLinkText(post.title)}](${SITE_URL}/blog/${post.slug}) (${formatDate(post.date)})${suffix}`;
  });

  const body = [
    `# ${SITE_AUTHOR}`,
    "",
    `> Portfolio and blog of ${SITE_AUTHOR}, a frontend and mobile software engineer working with Next.js, React, React Native, and TypeScript. The blog covers practical engineering notes, including using AI coding agents in real production work.`,
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): Portfolio, experience, and selected work.`,
    `- [Blog](${SITE_URL}/blog): All articles, newest first.`,
    "",
    "## Blog posts",
    "",
    ...postLines,
    "",
    "## Optional",
    "",
    "- [GitHub](https://github.com/ihsaninh): Open source projects and code.",
    "- [LinkedIn](https://www.linkedin.com/in/ihsaninh): Professional profile.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
