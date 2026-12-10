"use client";
import { motion } from "framer-motion";
import { APPS } from "@/lib/site";

export const AppTicker = () => (
  <div className="bg-white py-6 md:py-10">
    <div className="container">
      <p className="mb-4 text-center text-xs font-bold uppercase tracking-wider text-mist md:mb-6 md:text-sm md:normal-case md:tracking-normal">
        Sits beside the apps you already present from
      </p>
      <div className="flex overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)" }}>
        <motion.div
          className="flex flex-none gap-8 pr-8 md:gap-14 md:pr-14"
          animate={{ translateX: "-50%" }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        >
          {[...APPS, ...APPS].map((a, i) => (
            <span
              key={i}
              aria-hidden={i >= APPS.length}
              className="whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-ink/35 transition-colors duration-200 hover:text-violet md:text-2xl"
            >
              {a}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  </div>
);
