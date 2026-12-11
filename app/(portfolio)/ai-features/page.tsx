import { Metadata } from "next";
import Link from "next/link";

import PageBanner from "@/src/shared/components/PageBanner";
import { HR_PRESETS, TECH_PRESETS } from "@/src/shared/lib/constants";

export const metadata: Metadata = {
  title: "AI experiments | Ihsan Nurul Habib",
  description:
    "Interview an AI version of Ihsan Nurul Habib, or take a quiz that AI marks for you.",
  alternates: { canonical: "/ai-features" },
};

const sampleQuestions = [
  { asker: "If you're from HR", question: HR_PRESETS[1] },
  { asker: "If you're an engineer", question: TECH_PRESETS[0] },
];

const headingClass =
  "text-[clamp(2.25rem,5vw,4.5rem)] leading-none font-extrabold tracking-[-0.04em]";
const panelPadding = "p-[clamp(1.75rem,5vw,4.5rem)]";

export default function AiFeaturesPage() {
  return (
    <>
      <PageBanner title="Two AI experiments to try">
        <p className="mt-5 max-w-[36em] text-lg font-medium text-pretty lg:text-xl">
          Both run on Gemini. One pretends to be me, the other marks your
          answers.
        </p>
      </PageBanner>

      <div className="page flex flex-col gap-[clamp(2.5rem,5vw,4.5rem)] py-[clamp(4rem,8vw,7rem)]">
        <section
          className={`panel sim-lg grid gap-x-16 gap-y-10 bg-[#7cc4ff] lg:grid-cols-2 ${panelPadding}`}
        >
          <div>
            <h2 className={`max-w-[85%] lg:max-w-none ${headingClass}`}>
              Interview me
            </h2>
            <p className="mt-5 max-w-[32em]">
              It answers as me, from my CV, projects and blog posts. Ask about
              something that isn&apos;t in there and it should say so instead of
              making it up. It speaks Indonesian.
            </p>
            <p className="mt-3 font-bold">
              <Link href="/hire-me" className="link inline-block py-2.5">
                Start the interview
              </Link>
            </p>
          </div>
          <dl className="flex flex-col gap-8 lg:pt-16">
            {sampleQuestions.map(({ asker, question }) => (
              <div key={asker}>
                <dt>{asker}</dt>
                <dd
                  lang="id"
                  className="mt-1 text-[clamp(1.375rem,2.4vw,2rem)] leading-tight font-bold tracking-[-0.02em]"
                >
                  {question}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
          <p className="order-last max-w-[18em] lg:order-none">
            Live quiz battles against another person are planned, but not built
            yet.
          </p>
          <section className={`panel sim-lg bg-[#ffb95e] ${panelPadding}`}>
            <h2 className={`max-w-[85%] ${headingClass}`}>Let it mark you</h2>
            <p className="mt-5 max-w-[32em]">
              Up to five questions a round. Type your answers in English or
              Indonesian and get a score out of 100, with what was strong and
              what was missing.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-8 font-bold">
              <Link href="/quiz" className="link inline-block py-2.5">
                Take the quiz
              </Link>
              <Link
                href="/quiz/leaderboard"
                className="link inline-block py-2.5"
              >
                See the leaderboard
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
