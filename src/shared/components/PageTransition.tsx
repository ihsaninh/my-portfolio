"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

const stack = { "sim-stack": "page-marker", default: "none" };

/**
 * React only starts a view transition when a <ViewTransition> enters or exits.
 * This marker swaps on every path change; globals.css animates the page itself.
 */
export default function PageTransition() {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter={stack} exit={stack} default="none">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 size-px"
      />
    </ViewTransition>
  );
}
