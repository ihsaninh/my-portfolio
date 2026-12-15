import PageLink from "@/src/shared/components/PageLink";
import type { getAllPostsMeta } from "@/src/shared/lib/mdx";
import { cn } from "@/src/shared/lib/utils";

import PostMeta from "./PostMeta";

export type Post = ReturnType<typeof getAllPostsMeta>[number];

interface PostCardProps {
  post: Post;
  headingLevel: "h2" | "h3";
  showExcerpt?: boolean;
  /** Smaller title, and the card stretches to fill its slot. */
  compact?: boolean;
}

export default function PostCard({
  post,
  headingLevel: Heading,
  showExcerpt = false,
  compact = false,
}: Readonly<PostCardProps>) {
  const excerpt = post.excerpt || post.description;

  return (
    <PageLink
      href={`/blog/${post.slug}`}
      className={cn("post-card sim", compact && "h-full")}
    >
      <Heading
        className={cn(
          "post-card-title max-w-[32em] leading-[1.2] font-extrabold tracking-[-0.025em] text-balance",
          compact
            ? "text-[clamp(1.125rem,1.6vw,1.375rem)]"
            : "text-[clamp(1.25rem,2.2vw,2rem)]",
        )}
      >
        {post.title}
      </Heading>
      {showExcerpt && excerpt ? (
        <p className="mt-3 max-w-[40em]">{excerpt}</p>
      ) : null}
      <p className="mt-3">
        <PostMeta date={post.date} readingTime={post.readingTime} />
      </p>
    </PageLink>
  );
}
