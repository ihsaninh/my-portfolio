import Link from "next/link";

import PostCard, { type Post } from "./PostCard";

export default function BlogList({ posts }: Readonly<{ posts: Post[] }>) {
  if (posts.length === 0) {
    return (
      <p>
        No posts on this page.{" "}
        <Link href="/blog" className="link">
          Go to the first page
        </Link>
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} headingLevel="h2" showExcerpt />
        </li>
      ))}
    </ul>
  );
}
