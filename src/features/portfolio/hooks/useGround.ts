import { useSyncExternalStore } from "react";

import { featured } from "@/src/features/portfolio/data/featured";
import type { FeaturedId } from "@/src/features/portfolio/types/featured";
import { GROUND_KEY } from "@/src/shared/lib/constants";

const DEFAULT_GROUND: FeaturedId = "axis";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function read(): FeaturedId {
  const value = document.documentElement.dataset.ground;
  return featured.find(({ id }) => id === value)?.id ?? DEFAULT_GROUND;
}

/** Every page shares the colour, so it stays on <html> until the tab closes. */
export function setGround(id: FeaturedId) {
  document.documentElement.dataset.ground = id;
  try {
    sessionStorage.setItem(GROUND_KEY, id);
  } catch {
    // Storage can be blocked. The colour then lasts until a reload.
  }
  listeners.forEach((listener) => listener());
}

/** The project picked in the hero headline. */
export function useGround(): FeaturedId {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_GROUND);
}
