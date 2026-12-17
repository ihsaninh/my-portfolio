import Link from "next/link";

import {
  isInTopic,
  type Topic,
  topicHref,
  topics,
} from "@/src/features/portfolio/data/topics";

import type { Post } from "./PostCard";

interface TopicFilterProps {
  posts: Post[];
  current?: Topic;
}

export default function TopicFilter({
  posts,
  current,
}: Readonly<TopicFilterProps>) {
  const options = [
    { name: "All posts", href: "/blog", count: posts.length, isActive: !current },
    ...topics.map((topic) => ({
      name: topic.name,
      href: topicHref(topic),
      count: posts.filter((post) => isInTopic(post.tags, topic)).length,
      isActive: topic === current,
    })),
  ];

  return (
    <nav aria-label="Posts by topic" className="mb-8">
      <ul className="flex flex-wrap gap-2 font-bold">
        {options.map(({ name, href, count, isActive }) => (
          <li key={href}>
            <Link
              href={href}
              scroll={false}
              aria-current={isActive ? "page" : undefined}
              className="topic-link"
            >
              {name} ({count})
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
