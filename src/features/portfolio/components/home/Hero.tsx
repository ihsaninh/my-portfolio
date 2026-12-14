"use client";

import Image from "next/image";
import { Fragment, useEffect, useState } from "react";

import { featured } from "@/src/features/portfolio/data/featured";
import { FeaturedId } from "@/src/features/portfolio/types/featured";
import { useHydrated } from "@/src/shared/hooks/useHydrated";
import { cn } from "@/src/shared/lib/utils";

/** Punctuation stays glued to the phrase; the joiner may wrap. */
function punctuationAfter(index: number) {
  const last = featured.length - 1;
  if (index === last) return { mark: ".", joiner: "" };
  if (index === last - 1) return { mark: "", joiner: " and " };
  return { mark: ",", joiner: " " };
}

export default function Hero() {
  const [active, setActive] = useState<FeaturedId>("axis");
  const preload = useHydrated();

  // The header and footer sit outside this component but share its color.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ground = active;
    return () => {
      delete root.dataset.ground;
    };
  }, [active]);

  return (
    <section className="surface">
      <div className="page flex flex-col items-stretch gap-x-12 gap-y-6 pt-8 md:flex-row">
        <div className="flex min-w-0 flex-col justify-between gap-8 pb-4 md:flex-[1.35] md:pb-12">
          <h1 className="text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.2] font-extrabold tracking-[-0.035em]">
            I make the screens where people{" "}
            {featured.map((project, i) => (
              <Fragment key={project.id}>
                <span className="whitespace-nowrap">
                  <button
                    type="button"
                    className="phrase"
                    aria-pressed={project.id === active}
                    onClick={() => setActive(project.id)}
                  >
                    {project.phrase}
                  </button>
                  {punctuationAfter(i).mark}
                </span>
                {punctuationAfter(i).joiner}
              </Fragment>
            ))}
          </h1>
          <p className="max-w-[34em] text-lg leading-normal font-medium lg:text-xl">
            I&apos;m Ihsan Nurul Habib, a frontend and mobile engineer at
            XLSMART, the group behind XL, AXIS and Smartfren. Before that, four
            years at Axonect, on the Boost app and internal tools like NewXLife.
          </p>
          <p className="-mt-4 flex flex-wrap gap-x-8 font-bold">
            <a
              href="/document/CV-Ihsan-Nurul-Habib.pdf"
              download
              className="link inline-block py-2.5"
            >
              Download my CV
            </a>
            <a href="#contact" className="link inline-block py-2.5">
              Get in touch
            </a>
          </p>
        </div>

        <div className="flex h-[clamp(25rem,46vw,40rem)] min-w-0 items-start justify-center overflow-hidden md:flex-1">
          {featured.map((project) => {
            const isActive = project.id === active;
            if (!isActive && !preload) return null;
            const isWide = project.screens.length === 1;
            return (
              <div
                key={project.id}
                className={cn(
                  "swap w-full gap-[5%]",
                  isWide ? "mt-[12%]" : "max-w-[500px]",
                  isActive ? "flex" : "hidden",
                )}
              >
                {project.screens.map((screen, i) => (
                  <Image
                    key={screen.src}
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    loading="eager"
                    fetchPriority={
                      project.id === "axis" && i === 0 ? "high" : "auto"
                    }
                    sizes={
                      isWide
                        ? "(min-width: 768px) 42vw, 100vw"
                        : "(min-width: 768px) 240px, 48vw"
                    }
                    className={cn(
                      "h-auto self-start",
                      isWide ? "sim w-full" : "phone w-[47.5%]",
                      i === 1 && "mt-[18%]",
                    )}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
