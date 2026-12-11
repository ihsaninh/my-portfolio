"use client";

import { useMemo } from "react";

import { useActiveSection } from "@/src/shared/hooks/useActiveSection";
import type { Heading } from "@/src/shared/lib/mdx/headings";
import { cn } from "@/src/shared/lib/utils";

/** A section counts as current once its heading is this close to the top. */
const ACTIVE_OFFSET = 160;

export default function TableOfContents({
  headings,
}: Readonly<{ headings: Heading[] }>) {
  const ids = useMemo(() => headings.map(({ id }) => id), [headings]);
  const activeId = useActiveSection(ids, ACTIVE_OFFSET);

  return (
    <nav
      aria-labelledby="toc-title"
      className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-2"
    >
      <p id="toc-title" className="px-3 font-bold">
        In this post
      </p>
      <ul className="mt-2 text-base leading-snug">
        {headings.map(({ id, text }) => {
          const isActive = id === activeId;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "block px-3 py-1.5 decoration-2 underline-offset-4 focus-visible:-outline-offset-4!",
                  isActive
                    ? "bg-[var(--pick-bg)] text-[var(--pick-ink)] focus-visible:outline-current!"
                    : "hover:underline",
                )}
              >
                {text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
