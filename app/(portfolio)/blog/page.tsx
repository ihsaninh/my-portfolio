import type { Metadata } from "next";
import Script from "next/script";

import BlogList from "@/src/features/portfolio/components/blog/BlogList";
import TopicFilter from "@/src/features/portfolio/components/blog/TopicFilter";
import { isInTopic, topics } from "@/src/features/portfolio/data/topics";
import PageBanner from "@/src/shared/components/PageBanner";
import ScrollToTop from "@/src/shared/components/ScrollToTop";
import { SITE_URL } from "@/src/shared/lib/constants";
import { getAllPostsMeta } from "@/src/shared/lib/mdx";
import { breadcrumbJsonLd, getBlogPageMetadata } from "@/src/shared/lib/seo";

type SearchProps = {
  searchParams?: Promise<{ topic?: string | string[] }>;
};

export const metadata: Metadata = getBlogPageMetadata();

export default async function BlogPage({
  searchParams,
}: Readonly<SearchProps>) {
  const sp = await searchParams;
  const all = getAllPostsMeta();
  const topic = topics.find(({ slug }) => slug === sp?.topic);
  const posts = topic ? all.filter((p) => isInTopic(p.tags, topic)) : all;
  return (
    <>
      <Script
        id="ld-breadcrumb-blog"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", item: `${SITE_URL}/` },
              { name: "Blog", item: `${SITE_URL}/blog` },
            ]),
          ),
        }}
      />
      <ScrollToTop />
      <PageBanner title="Things I wrote down">
        <p className="mt-5 max-w-[34em] text-lg font-medium lg:text-xl">
          Notes from work on React, Next.js, React Native and the AI tools I
          use to build with them.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 font-bold">
          <span className="py-2.5">{all.length} posts so far</span>
          <a href="/feed.xml" className="link inline-block py-2.5">
            Follow with RSS
          </a>
        </p>
      </PageBanner>
      <div className="page py-[clamp(4rem,8vw,7rem)]">
        <TopicFilter posts={all} current={topic} />
        <BlogList posts={posts} featureFirst={!topic} />
      </div>
    </>
  );
}
