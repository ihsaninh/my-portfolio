import Link from "next/link";

import { socials } from "@/src/features/portfolio/data/socials";

export default function Footer() {
  return (
    <footer id="contact" className="surface leading-relaxed">
      <div className="page pt-[clamp(3.5rem,8vw,7.5rem)] pb-12">
        <h2 className="text-[clamp(2.25rem,6.4vw,5.75rem)] leading-[1.05] font-extrabold tracking-[-0.04em]">
          Need a screen made?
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
          <Link href="/hire-me" className="link">
            Interview the AI version of me
          </Link>{" "}
          first.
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
          <Link href="/ai-features" className="link py-2.5">
            AI experiments
          </Link>
        </nav>
      </div>
    </footer>
  );
}
