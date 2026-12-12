import { readFile } from "fs/promises";
import { ImageResponse } from "next/og";
import path from "path";

import { getPostBySlug } from "@/src/shared/lib/mdx";
import { formatDateUTC } from "@/src/shared/lib/utils/date";

export const POST_IMAGE_SIZE = { width: 1200, height: 630 };

/** Served by app/og/blog/[slug]/route.tsx. */
export function postImagePath(slug: string) {
  return `/og/blog/${slug}`;
}

const INK = "#25103d";
const LIME = "#dde64a";
const FONT_DIR = path.join(process.cwd(), "src/shared/assets/fonts");

function titleSize(title: string) {
  if (title.length <= 48) return 80;
  if (title.length <= 80) return 66;
  return 54;
}

/** Share image for one post: lime card, the SIM logo and the title. */
export async function renderPostImage(slug: string) {
  const post = getPostBySlug(slug);
  const title = post?.meta.title ?? "Things I wrote down";
  const date = post?.meta.date ? formatDateUTC(post.meta.date) : "";
  const meta = [date, post?.meta.readingTime].filter(Boolean).join(", ");

  const [regular, extraBold] = await Promise.all([
    readFile(path.join(FONT_DIR, "plus-jakarta-sans-latin-500-normal.woff")),
    readFile(path.join(FONT_DIR, "plus-jakarta-sans-latin-800-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: LIME,
          color: INK,
          padding: "64px 72px",
          fontFamily: "Jakarta",
          position: "relative",
        }}
      >
        {/* The cut corner of a SIM card, as on the site. */}
        <svg
          width="150"
          height="150"
          viewBox="0 0 150 150"
          style={{ position: "absolute", top: 0, right: 0 }}
        >
          <path d="M0 0H150V150Z" fill={INK} />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <path
              d="M3 0h18l11 11v18a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"
              fill={INK}
            />
            <path d="M6 8h20v6h-6v6h6v6H6v-6h6v-6H6z" fill={LIME} />
          </svg>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>
            Ihsan Nurul Habib
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: titleSize(title),
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -2.5,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            fontWeight: 500,
          }}
        >
          <div>{meta}</div>
          <div style={{ fontWeight: 800 }}>ihsaninh.dev/blog</div>
        </div>
      </div>
    ),
    {
      ...POST_IMAGE_SIZE,
      fonts: [
        { name: "Jakarta", data: regular, weight: 500, style: "normal" },
        { name: "Jakarta", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
