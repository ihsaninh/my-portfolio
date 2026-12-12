import type { Metadata } from "next";
import Script from "next/script";

import BlogList from "@/src/features/portfolio/components/blog/BlogList";
import Pagination from "@/src/features/portfolio/components/blog/Pagination";
import PageBanner from "@/src/shared/components/PageBanner";
import ScrollToTop from "@/src/shared/components/ScrollToTop";
import { BLOG_PAGE_SIZE, SITE_URL } from "@/src/shared/lib/constants";
import { getAllPostsMeta } from "@/src/shared/lib/mdx";
import { breadcrumbJsonLd, getBlogPageMetadata } from "@/src/shared/lib/seo";

type SearchProps = { searchParams?: Promise<{ page?: string }> };

export async function generateMetadata({
  searchParams,
}: SearchProps): Promise<Metadata> {
  const sp = await searchParams;
  const p = Math.max(1, Number(sp?.page ?? "1"));
  const totalPages = Math.max(
    1,
    Math.ceil(getAllPostsMeta().length / BLOG_PAGE_SIZE),
  );
  return getBlogPageMetadata({ page: p, totalPages });
}

export default async function BlogPage({
  searchParams,
}: Readonly<SearchProps>) {
  const sp = await searchParams;
  const all = getAllPostsMeta();
  const totalPages = Math.max(1, Math.ceil(all.length / BLOG_PAGE_SIZE));
  const current = Math.max(1, Number(sp?.page ?? "1"));
  const start = (current - 1) * BLOG_PAGE_SIZE;
  const posts = all.slice(start, start + BLOG_PAGE_SIZE);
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
        <BlogList posts={posts} featureFirst={current === 1} />
        <Pagination current={current} totalPages={totalPages} />
      </div>
    </>
  );
}
