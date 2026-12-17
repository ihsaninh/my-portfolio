import { useEffect, useRef } from "react";

import { MAX_TEXTAREA_HEIGHT } from "@/src/shared/lib/constants";

/** Keeps the newest message in view. An empty chat stays at the top. */
export function useScrollToBottom(messages: unknown[], status: unknown) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messages.length === 0) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    bottomRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "end",
    });
  }, [messages, status]);

  return bottomRef;
}

// Custom hook to auto-resize textarea based on content
export function useTextareaAutoResize(input: string) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    // Smooth transition between heights
    const prevHeight = el.offsetHeight;
    el.style.height = "auto";
    const target = Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT);

    // Set back to previous height to create a transition start point
    el.style.height = `${prevHeight}px`;
    // Force reflow to apply the start height before transitioning
    void el.offsetHeight;
    // Animate to target height
    el.style.height = `${target}px`;
    el.style.overflowY =
      el.scrollHeight > MAX_TEXTAREA_HEIGHT ? "auto" : "hidden";
  }, [input]);

  return textareaRef;
}
