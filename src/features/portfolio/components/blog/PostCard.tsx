import Link from "next/link";

import type { getAllPostsMeta } from "@/src/shared/lib/mdx";

import PostMeta from "./PostMeta";

export type Post = ReturnType<typeof getAllPostsMeta>[number];

interface PostCardProps {
  post: Post;
  headingLevel: "h2" | "h3";
  showExcerpt?: boolean;
}

export default function PostCard({
  post,
  headingLevel: Heading,
  showExcerpt = false,
}: Readonly<PostCardProps>) {
  const excerpt = post.excerpt || post.description;

  return (
    <Link href={`/blog/${post.slug}`} className="post-card sim">
      <Heading className="post-card-title max-w-[32em] text-balance text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.2] font-extrabold tracking-[-0.025em]">
        {post.title}
      </Heading>
      {showExcerpt && excerpt ? (
        <p className="mt-3 max-w-[40em]">{excerpt}</p>
      ) : null}
      <p className="mt-3">
        <PostMeta date={post.date} readingTime={post.readingTime} />
      </p>
    </Link>
  );
}
