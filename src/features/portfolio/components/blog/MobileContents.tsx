import type { Heading } from "@/src/shared/lib/mdx/headings";

/** The table of contents for screens too narrow for the sidebar. */
export default function MobileContents({
  headings,
}: Readonly<{ headings: Heading[] }>) {
  return (
    <details className="contents-card sim group mb-10 lg:hidden">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 py-3 pr-20 pl-5 font-bold [&::-webkit-details-marker]:hidden">
        In this post
        <span aria-hidden="true" className="link">
          <span className="group-open:hidden">Show</span>
          <span className="hidden group-open:inline">Hide</span>
        </span>
      </summary>
      <nav aria-label="In this post" className="pb-4">
        <ul className="leading-snug">
          {headings.map(({ id, text }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block px-5 py-3 decoration-2 underline-offset-4 hover:underline"
              >
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
