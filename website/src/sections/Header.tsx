"use client";
import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { GITHUB, SLOGAN, VERSION, asset } from "@/lib/site";
import { ArrowRight, GitHubIcon, Menu, StarIcon } from "@/components/Icons";
import { useStars } from "@/components/useStars";

const NAV = [
  ["Story", "#story"],
  ["Features", "#features"],
  ["Themes", "#themes"],
  ["Meeting apps", "#apps"],
  ["Download", "#download"],
  ["FAQ", "#faq"],
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const stars = useStars();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md">
      <a href="#download" className="group flex items-center justify-center gap-2 bg-ink px-4 py-2 text-xs text-white transition-colors hover:bg-[#1E1938] md:gap-3 md:py-2.5 md:text-sm">
        <span className="hidden text-white/70 md:inline">
          Kisukisu {VERSION} — <strong className="text-lilac">{SLOGAN}</strong> Now on Windows, macOS, Linux &amp; web.
        </span>
        <span className="font-semibold text-white/80 md:hidden">Kisukisu {VERSION} · {SLOGAN}</span>
        <span className="inline-flex items-center gap-1 font-bold text-white">
          Download free <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 md:h-4 md:w-4" />
        </span>
      </a>
      <div className="relative border-b border-ink/5 bg-paper/75 py-3 md:py-4">
        <div className="container flex items-center justify-between">
          <a href="#" className="group flex items-center gap-2 font-display text-xl font-extrabold tracking-tight md:gap-2.5 md:text-2xl" aria-label="Kisukisu home">
            <img src={asset("/img/logo-192.png")} alt="" width={36} height={36} className="h-8 w-8 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 md:h-10 md:w-10" />
            <span>kisukisu<span className="text-violet">.</span></span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-medium text-ink/65 lg:gap-7 lg:text-base md:flex">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="relative py-1 transition-colors duration-150 hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-violet after:transition-all after:duration-200 hover:after:w-full">
                {l}
              </a>
            ))}
            <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2 font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-deep hover:shadow-lift">
              <GitHubIcon className="h-4 w-4" /> Star{stars && <span className="inline-flex items-center gap-1 text-lilac"><StarIcon className="h-3.5 w-3.5" />{stars}</span>}
            </a>
          </nav>
          <button className="grid h-10 w-10 place-items-center rounded-xl transition-colors hover:bg-white md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Main"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="container overflow-hidden md:hidden"
            >
              <div className="mt-2 flex flex-col gap-1 border-t border-ink/5 pb-3 pt-2">
                {NAV.map(([l, h]) => (
                  <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-base font-semibold transition-colors hover:bg-white/80">{l}</a>
                ))}
                <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-primary mt-2"><GitHubIcon className="h-4 w-4" /> Star on GitHub</a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-violet via-lilac to-violet-deep"
        />
      </div>
    </header>
  );
};
