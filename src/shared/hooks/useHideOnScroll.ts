"use client";

import { useEffect, useState } from "react";

/** Ignores the small jitters of a finger or trackpad. */
const MIN_MOVE = 8;

/** True while scrolling down past `offset` pixels, false on the way back up. */
export function useHideOnScroll(offset: number): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (y <= offset) setHidden(false);
      else if (Math.abs(y - lastY) < MIN_MOVE) return;
      else setHidden(y > lastY);
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return hidden;
}
