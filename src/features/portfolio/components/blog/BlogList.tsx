import PageLink from "@/src/shared/components/PageLink";

import FeaturedPost from "./FeaturedPost";
import PostCard, { type Post } from "./PostCard";

interface BlogListProps {
  posts: Post[];
  /** Set the first post large: used on the first page only. */
  featureFirst?: boolean;
}

export default function BlogList({
  posts,
  featureFirst = false,
}: Readonly<BlogListProps>) {
  if (posts.length === 0) {
    return (
      <p>
        No posts on this page.{" "}
        <PageLink href="/blog" className="link">
          Go to the first page
        </PageLink>
      </p>
    );
  }

  const [first, ...others] = posts;
  const grid = featureFirst ? others : posts;

  return (
    <>
      {featureFirst ? (
        <div className="mb-4">
          <FeaturedPost post={first} headingLevel="h2" />
        </div>
      ) : null}
      <ul className="grid gap-4 md:grid-cols-2">
        {grid.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} headingLevel="h2" showExcerpt compact />
          </li>
        ))}
      </ul>
    </>
  );
}
