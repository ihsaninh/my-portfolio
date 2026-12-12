import { getAllPostSlugs } from "@/src/shared/lib/mdx";
import { renderPostImage } from "@/src/shared/lib/seo/post-image";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return renderPostImage(slug);
}
