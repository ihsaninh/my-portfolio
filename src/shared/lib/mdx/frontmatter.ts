import { z } from "zod";

/** YAML turns an unquoted date into a Date, so both forms end up as YYYY-MM-DD. */
const postDate = z.preprocess(
  (value) =>
    value instanceof Date && !Number.isNaN(value.getTime())
      ? value.toISOString().slice(0, 10)
      : value,
  z.string().date("must be a real date written as YYYY-MM-DD"),
);

const frontmatterSchema = z.object({
  title: z.string().trim().min(1, "must not be empty"),
  date: postDate,
  description: z.string().trim().min(1, "must not be empty"),
  excerpt: z.string().trim().min(1, "must not be empty").optional(),
  tags: z.array(z.string().trim().min(1, "must not be empty")).optional(),
  cover: z.string().optional(),
  draft: z.boolean().optional(),
});

export type BlogFrontmatter = z.infer<typeof frontmatterSchema> & {
  readingTime?: string;
};

/**
 * YAML rolls an impossible date over (2026-02-30 becomes March 2), so the date
 * is checked as it was typed.
 */
function typedDate(yaml: string): string | undefined {
  return /^date:\s*["']?(\d{4}-\d{1,2}-\d{1,2})["']?\s*(?:#.*)?$/m.exec(yaml)?.[1];
}

/** Throws with the file name and every bad field, which fails the build. */
export function parseFrontmatter(
  data: Record<string, unknown>,
  yaml: string,
  fileName: string,
): BlogFrontmatter {
  const result = frontmatterSchema.safeParse({
    ...data,
    date: typedDate(yaml) ?? data.date,
  });
  if (result.success) return result.data;

  const problems = result.error.issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(`Invalid frontmatter in src/blogs/${fileName}:\n${problems}`);
}
