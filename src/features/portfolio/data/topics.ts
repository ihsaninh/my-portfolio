export interface Topic {
  slug: string;
  name: string;
  /** A post belongs here when it has any of these tags. */
  tags: string[];
}

export const topics: Topic[] = [
  { slug: "case-studies", name: "Case studies", tags: ["Case Study"] },
  { slug: "ai-agents", name: "AI agents", tags: ["AI Agents"] },
  {
    slug: "react-nextjs",
    name: "React and Next.js",
    tags: ["React", "Next.js"],
  },
];

export function isInTopic(tags: string[] | undefined, topic: Topic): boolean {
  return tags?.some((tag) => topic.tags.includes(tag)) ?? false;
}

export function topicHref(topic: Topic): string {
  return `/blog?topic=${topic.slug}`;
}
