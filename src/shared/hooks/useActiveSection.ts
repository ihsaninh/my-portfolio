"use client";

import { useEffect, useState } from "react";

/**
 * Id of the section being read: the last one whose top has passed `offset`
 * pixels from the top of the window. `ids` must keep its identity between
 * renders and be in page order.
 */
export function useActiveSection(ids: string[], offset: number): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const tops = ids.flatMap((id) => {
        const element = document.getElementById(id);
        return element
          ? [{ id, top: element.getBoundingClientRect().top }]
          : [];
      });
      const passed = tops.filter(({ top }) => top <= offset);
      // A short last section can't scroll far enough up to reach the offset.
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      setActiveId((atEnd ? tops : passed).at(-1)?.id ?? null);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, offset]);

  return activeId;
}
