import Image from "next/image";

import { experienceData } from "@/src/features/portfolio/data/resume";

function year(date: string) {
  return date === "Present" ? "now" : date.slice(-4);
}

export default function About() {
  return (
    <section
      id="about"
      className="scroll-cards page grid items-start gap-x-16 gap-y-10 pt-[clamp(5rem,10vw,9.5rem)] md:grid-cols-[1fr_1.6fr]"
    >
      <div className="sim w-full max-w-[440px] bg-[var(--ground)] transition-colors duration-300 motion-reduce:transition-none">
        <Image
          src="/images/work/portrait-suit.webp"
          alt="Ihsan Nurul Habib in a dark suit and tie"
          width={720}
          height={760}
          sizes="(min-width: 768px) 440px, 100vw"
          className="h-auto w-full"
        />
      </div>
      <div>
        <h2 className="mb-6 max-w-[16em] text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.15] font-extrabold tracking-[-0.03em]">
          I studied networks, then spent my career on the part people touch
        </h2>
        <p className="mb-8 max-w-[36em]">
          I trained in computer and network engineering in Bogor, did a
          full-stack bootcamp in 2019, and have worked on telco products since.
          Mostly Next.js, React and TypeScript on the web, React Native on
          phones, and Angular for internal tools.
        </p>
        <dl className="flex flex-col gap-4">
          {experienceData.map((job) => (
            <div
              key={`${job.company} ${job.startDate}`}
              className="sm:flex sm:gap-6"
            >
              <dt className="shrink-0 font-bold sm:w-36">
                {year(job.startDate)} to {year(job.endDate)}
              </dt>
              <dd>
                {job.title}, {job.company}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-7 font-bold">
          <a
            href="/document/CV-Ihsan-Nurul-Habib.pdf"
            download
            className="link inline-block py-2.5"
          >
            Download my CV
          </a>
        </p>
      </div>
    </section>
  );
}
