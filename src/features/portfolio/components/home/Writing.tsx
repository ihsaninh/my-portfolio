import Link from "next/link";

import PostCard from "@/src/features/portfolio/components/blog/PostCard";
import { getAllPostsMeta } from "@/src/shared/lib/mdx";

export default function Writing() {
  const posts = getAllPostsMeta().slice(0, 3);

  return (
    <section id="writing" className="page py-[clamp(5rem,10vw,9.5rem)]">
      <h2 className="mb-6 text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em]">
        Things I wrote down
      </h2>
      <ul className="flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} headingLevel="h3" />
          </li>
        ))}
      </ul>
      <p className="mt-5 font-bold">
        <Link href="/blog" className="link inline-block py-2.5">
          All posts
        </Link>
      </p>
    </section>
  );
}
