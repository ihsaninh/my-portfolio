export interface Heading {
  id: string;
  text: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

/** Second-level headings of an MDX source, for the table of contents. */
export function getHeadings(source: string): Heading[] {
  const withoutCode = source.replace(/^```[\s\S]*?^```/gm, "");
  return [...withoutCode.matchAll(/^## +(.+)$/gm)].map(([, raw]) => {
    const text = raw.replace(/[`*]/g, "").trim();
    return { id: slugify(text), text };
  });
}
