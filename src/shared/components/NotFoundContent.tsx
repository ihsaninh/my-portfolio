import PageBanner from "./PageBanner";
import PageLink from "./PageLink";

const exits = [
  {
    href: "/",
    name: "Go to the home page",
    description: "What I have built, where I have worked and how to reach me.",
  },
  {
    href: "/blog",
    name: "Browse the blog",
    description: "Notes from work on React, Next.js and React Native.",
  },
];

export default function NotFoundContent() {
  return (
    <>
      <PageBanner title="There is no page at this address">
        <p className="mt-5 max-w-[34em] text-lg font-medium lg:text-xl">
          Error 404. The link may be old, or the address may have a typo.
        </p>
      </PageBanner>
      <ul className="page grid gap-4 py-[clamp(3rem,6vw,5.5rem)] md:grid-cols-2">
        {exits.map(({ href, name, description }) => (
          <li key={href}>
            <PageLink href={href} className="post-card sim h-full">
              <span className="post-card-title text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.2] font-extrabold tracking-[-0.025em]">
                {name}
              </span>
              <span className="mt-3 block max-w-[40em]">{description}</span>
            </PageLink>
          </li>
        ))}
      </ul>
    </>
  );
}
