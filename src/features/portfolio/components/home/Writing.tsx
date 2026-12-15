import FeaturedPost from "@/src/features/portfolio/components/blog/FeaturedPost";
import PostCard from "@/src/features/portfolio/components/blog/PostCard";
import PageLink from "@/src/shared/components/PageLink";
import { getAllPostsMeta } from "@/src/shared/lib/mdx";

export default function Writing() {
  const all = getAllPostsMeta();
  const [latest, ...rest] = all;
  const recent = rest.slice(0, 3);

  if (!latest) return null;

  return (
    <section id="writing" className="page py-[clamp(5rem,10vw,9.5rem)]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.15] font-extrabold tracking-[-0.03em]">
          Things I wrote down
        </h2>
        <p className="flex flex-wrap gap-x-6 font-bold">
          <PageLink href="/blog" className="link inline-block py-2.5">
            All {all.length} posts
          </PageLink>
          <a href="/feed.xml" className="link inline-block py-2.5">
            RSS feed
          </a>
        </p>
      </div>
      <div className="scroll-cards grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <FeaturedPost post={latest} headingLevel="h3" />
        <ul className="flex flex-col gap-4">
          {recent.map((post) => (
            <li key={post.slug} className="flex-1">
              <PostCard post={post} headingLevel="h3" compact />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
