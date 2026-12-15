"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NavLinks } from "@/src/features/portfolio/data/navLinks";
import { useHideOnScroll } from "@/src/shared/hooks/useHideOnScroll";
import { cn } from "@/src/shared/lib/utils";

import LogoMark from "./LogoMark";
import PageLink from "./PageLink";
import ThemeToggle from "./ThemeToggle";

const HIDE_OFFSET = 120;

export default function Header() {
  const pathname = usePathname();
  const scrolledAway = useHideOnScroll(HIDE_OFFSET);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close the menu when the route changes (adjusting state during render).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* No height of its own, so the page shows on both sides of the bar. */}
      <header
        className={cn(
          "sticky -top-3 z-40 h-0 transition-transform duration-300 ease-out has-focus-visible:translate-y-0 motion-reduce:transition-none",
          scrolledAway && !open && "-translate-y-24",
        )}
      >
        <div className="page pt-3">
          <div className="nav-bar flex flex-wrap items-center gap-x-1 py-2.5 pr-5 pl-3 md:pr-8">
            <PageLink
              href="/"
              className="mr-auto flex min-h-11 items-center gap-3 px-1 text-xl font-extrabold tracking-[-0.03em]"
              aria-label="Ihsan, home"
            >
              <LogoMark className="size-9" />
              Ihsan
            </PageLink>

            <nav
              id="site-nav"
              aria-label="Main"
              className={cn(
                "order-last w-full pt-3 pb-1 md:order-none md:block md:w-auto md:p-0",
                !open && "hidden",
              )}
            >
              <ul className="flex flex-col gap-1 text-2xl font-bold md:flex-row md:text-base md:font-medium">
                {NavLinks.map(({ name, href }) => {
                  const isActive =
                    name === "Writing" && pathname.startsWith("/blog");
                  return (
                    <li key={href}>
                      <PageLink
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn("nav-link", isActive && "is-active")}
                      >
                        {name}
                      </PageLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <ThemeToggle />

            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((value) => !value)}
              className="nav-link mr-1 font-bold md:hidden!"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <div className="surface h-[5.5rem] shrink-0" />
    </>
  );
}
