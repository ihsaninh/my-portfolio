export type FeaturedId = "axis" | "setargame" | "corporate" | "solearn";

export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FeaturedProject {
  id: FeaturedId;
  title: string;
  /** Completes the hero headline: "I make the screens where people ..." */
  phrase: string;
  summary: string;
  /** What you built and what got better. Hidden on the page until it is filled in. */
  story?: string;
  link?: { label: string; href: string };
  screens: Screenshot[];
}
