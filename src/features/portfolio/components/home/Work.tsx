import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import {
  axis,
  axisJourney,
  corporate,
  otherWork,
  setargame,
  solearn,
} from "@/src/features/portfolio/data/featured";
import { projects } from "@/src/features/portfolio/data/projects";
import { FeaturedProject } from "@/src/features/portfolio/types/featured";

function Details({ project }: Readonly<{ project: FeaturedProject }>) {
  return (
    <>
      <p>{project.summary}</p>
      {project.story ? <p className="mt-4">{project.story}</p> : null}
      {project.link ? (
        <p className="mt-3 font-bold">
          <Link href={project.link.href} className="link inline-block py-2.5">
            {project.link.label}
          </Link>
        </p>
      ) : null}
    </>
  );
}

function ProjectName({ title }: Readonly<{ title: string }>) {
  const project = projects.find((p) => p.title === title);
  const href = project?.liveUrl || project?.githubUrl;
  if (!href) return <>{title}</>;
  return (
    <a href={href} className="link">
      {title}
    </a>
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-cards">
      <div className="page pt-[clamp(4.5rem,9vw,8.5rem)]">
        <h2 className="mb-10 text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-extrabold tracking-[-0.03em]">
          Four I would show you first
        </h2>

        <article className="panel sim-lg flex flex-col gap-x-16 gap-y-8 bg-[#dde64a] px-[clamp(1.5rem,5vw,4.5rem)] pt-[clamp(1.75rem,5vw,4.5rem)] md:flex-row md:items-end">
          <div className="min-w-0 flex-1 md:pb-[clamp(1.75rem,5vw,4.5rem)]">
            <h3 className="mb-4 max-w-[90%] text-[clamp(2.5rem,6.4vw,5.75rem)] leading-none font-extrabold tracking-[-0.04em] md:max-w-none">
              {axis.title}
            </h3>
            <div className="max-w-[32em] lg:text-xl">
              <Details project={axis} />
            </div>
          </div>
          <div className="flex h-[clamp(23rem,42vw,35rem)] min-w-0 justify-center gap-[5%] overflow-hidden md:flex-1">
            {axisJourney.map((screen, i) => (
              <Image
                key={screen.src}
                {...screen}
                alt={screen.alt}
                sizes="(min-width: 768px) 280px, 45vw"
                className={`phone h-auto w-[47%] max-w-[280px] self-start ${i === 1 ? "mt-[72px]" : ""}`}
              />
            ))}
          </div>
        </article>

        <div className="mt-[clamp(4rem,8vw,7rem)] grid gap-x-10 gap-y-12 md:grid-cols-2">
          <article>
            <div className="panel sim flex h-[32.5rem] justify-center overflow-hidden bg-[#7fe0be] pt-14">
              <Image
                {...setargame.screens[0]}
                alt={setargame.screens[0].alt}
                sizes="280px"
                className="phone h-auto w-[280px] max-w-[72%] self-start"
              />
            </div>
            <h3 className="mt-6 mb-2 text-[clamp(1.625rem,2.6vw,2.25rem)] leading-[1.15] font-extrabold tracking-[-0.025em]">
              {setargame.title}
            </h3>
            <div className="max-w-[34em]">
              <Details project={setargame} />
            </div>
          </article>

          <article className="md:pt-[clamp(0rem,8vw,8rem)]">
            <div className="panel sim flex h-[32.5rem] items-end justify-center overflow-hidden bg-[#7cc4ff] pb-14">
              <Image
                {...solearn.screens[1]}
                alt={solearn.screens[1].alt}
                sizes="280px"
                className="phone h-auto w-[280px] max-w-[68%]"
              />
            </div>
            <h3 className="mt-6 mb-2 text-[clamp(1.625rem,2.6vw,2.25rem)] leading-[1.15] font-extrabold tracking-[-0.025em]">
              {solearn.title}
            </h3>
            <div className="max-w-[34em]">
              <Details project={solearn} />
            </div>
          </article>
        </div>

        <article className="panel sim-lg mt-[clamp(4rem,8vw,7rem)] grid items-center gap-x-14 gap-y-8 bg-[#ffb95e] p-[clamp(1.5rem,5vw,4.5rem)] md:grid-cols-[2.2fr_1fr]">
          <Image
            {...corporate.screens[0]}
            alt={corporate.screens[0].alt}
            sizes="(min-width: 768px) 55vw, 100vw"
            className="sim h-auto w-full"
          />
          <div className="md:pr-[clamp(0rem,4vw,3rem)]">
            <h3 className="mb-3 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">
              {corporate.title}
            </h3>
            <Details project={corporate} />
          </div>
        </article>
      </div>

      <div className="page grid gap-x-16 gap-y-6 pt-[clamp(4rem,8vw,7rem)] md:grid-cols-[1fr_3fr]">
        <h3 className="text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em]">
          And eleven more
        </h3>
        <dl className="flex flex-col gap-7">
          {otherWork.map(({ audience, titles }) => (
            <div key={audience}>
              <dt className="font-bold">{audience}</dt>
              <dd>
                {titles.map((title, i) => (
                  <Fragment key={title}>
                    {i > 0 ? ", " : null}
                    <ProjectName title={title} />
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
