import Link from "next/link";

import { NavLinks } from "@/src/features/portfolio/data/navLinks";
import { socials } from "@/src/features/portfolio/data/socials";

import PageLink from "./PageLink";

export default function Footer() {
  return (
    <footer id="contact" className="surface leading-relaxed">
      <div className="page pt-[clamp(3.5rem,8vw,7.5rem)] pb-8">
        <h2 className="max-w-[14em] text-balance text-[clamp(2.25rem,6.4vw,5.75rem)] leading-[1.05] font-extrabold tracking-[-0.04em]">
          Building something people use every day?
        </h2>
        <p className="mt-6 text-[clamp(1.25rem,2.4vw,2rem)] font-bold">
          <a
            href="mailto:ihsan.inh@gmail.com"
            className="link inline-block py-2"
          >
            ihsan.inh@gmail.com
          </a>
        </p>
        <p className="mt-3 max-w-[34em] text-lg">
          Hiring?{" "}
          <a
            href="/document/CV-Ihsan-Nurul-Habib.pdf"
            download
            className="link"
          >
            Download my CV
          </a>{" "}
          or{" "}
          <Link href="/hire-me" className="link">
            interview the AI version of me
          </Link>
          .
        </p>
        <nav
          aria-label="Elsewhere"
          className="mt-14 flex flex-wrap gap-x-7 font-medium"
        >
          {socials
            .filter((social) => social.label !== "Email")
            .map((social) => (
              <a key={social.label} href={social.link} className="link py-2.5">
                {social.label}
              </a>
            ))}
          <Link href="/quiz" className="link py-2.5">
            Play the quiz
          </Link>
          <PageLink href="/ai-features" className="link py-2.5">
            AI experiments
          </PageLink>
        </nav>

        <div className="mt-12 flex flex-col gap-x-10 gap-y-2 border-t-2 border-current/20 pt-6 text-base md:flex-row md:items-center md:justify-between">
          <p className="font-bold">
            &copy; {new Date().getFullYear()} Ihsan Nurul Habib
          </p>
          <nav aria-label="Site" className="flex flex-wrap gap-x-6">
            {NavLinks.filter((item) => item.name !== "Contact").map((item) => (
              <PageLink
                key={item.href}
                href={item.href}
                className="link py-2.5"
              >
                {item.name}
              </PageLink>
            ))}
            <a href="/feed.xml" className="link py-2.5">
              RSS feed
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
