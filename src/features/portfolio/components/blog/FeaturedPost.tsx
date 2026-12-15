import PageLink from "@/src/shared/components/PageLink";

import type { Post } from "./PostCard";
import PostMeta from "./PostMeta";

interface FeaturedPostProps {
  post: Post;
  headingLevel: "h2" | "h3";
}

/** The newest post, set large so a fresh entry is the first thing seen. */
export default function FeaturedPost({
  post,
  headingLevel: Heading,
}: Readonly<FeaturedPostProps>) {
  const excerpt = post.excerpt || post.description;
  const tags = post.tags?.slice(0, 4) ?? [];

  return (
    <PageLink
      href={`/blog/${post.slug}`}
      className="featured-post sim-lg flex h-full flex-col"
    >
      <p className="text-sm font-bold">
        Latest post, <PostMeta date={post.date} readingTime={post.readingTime} />
      </p>
      <Heading className="featured-post-title mt-5 max-w-[20em] text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-balance">
        {post.title}
      </Heading>
      {excerpt ? (
        <p className="mt-5 max-w-[38em] text-lg leading-normal">{excerpt}</p>
      ) : null}
      {tags.length > 0 ? (
        <ul className="mt-auto flex flex-wrap gap-2 pt-8 text-sm font-bold">
          {tags.map((tag) => (
            <li key={tag} className="featured-post-tag">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </PageLink>
  );
}
