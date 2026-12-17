import { Fragment } from "react";

import { topicHref, topics } from "@/src/features/portfolio/data/topics";
import PageBanner from "@/src/shared/components/PageBanner";
import PageLink from "@/src/shared/components/PageLink";
import type { Heading } from "@/src/shared/lib/mdx/headings";

import MobileContents from "./MobileContents";
import PostCard, { type Post } from "./PostCard";
import PostMeta from "./PostMeta";
import TableOfContents from "./TableOfContents";

interface Props {
  title: string;
  date?: string;
  tags?: string[];
  readingTime?: string;
  headings: Heading[];
  nextPosts: Post[];
  children: React.ReactNode;
}

export default function BlogPostLayout({
  title,
  date,
  tags,
  readingTime,
  headings,
  nextPosts,
  children,
}: Readonly<Props>) {
  return (
    <>
      <PageBanner title={title}>
        <p className="mt-6 font-medium">
          <PostMeta date={date} readingTime={readingTime} />
        </p>
      </PageBanner>

      <div className="page grid gap-x-16 py-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <aside className="hidden lg:-ml-3 lg:block">
          {headings.length > 1 ? <TableOfContents headings={headings} /> : null}
        </aside>

        <div className="min-w-0 max-w-[46rem]">
          {headings.length > 1 ? <MobileContents headings={headings} /> : null}
          <article className="mdx-content">{children}</article>
          {tags?.length ? (
            <p className="mt-12">
              Filed under{" "}
              {tags.map((tag, i) => {
                const topic = topics.find((t) => t.tags.includes(tag));
                return (
                  <Fragment key={tag}>
                    {i > 0 ? ", " : null}
                    {topic ? (
                      <PageLink
                        href={topicHref(topic)}
                        className="link font-medium"
                      >
                        {tag}
                      </PageLink>
                    ) : (
                      tag
                    )}
                  </Fragment>
                );
              })}
              .
            </p>
          ) : null}
        </div>
      </div>

      {nextPosts.length > 0 ? (
        <section className="page pb-[clamp(4rem,8vw,7rem)]">
          <h2 className="mb-4 text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em]">
            Read next
          </h2>
          <ul className="flex flex-col gap-4">
            {nextPosts.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} headingLevel="h3" />
              </li>
            ))}
          </ul>
          <p className="mt-5 font-bold">
            <PageLink href="/blog" className="link inline-block py-2.5">
              All posts
            </PageLink>
          </p>
        </section>
      ) : null}
    </>
  );
}
