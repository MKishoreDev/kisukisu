"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { asset } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export const ProductShowcase = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="overflow-x-clip bg-gradient-to-b from-white to-wash py-12 md:py-20">
      <div className="container">
        <Reveal className="section-heading">
          <div className="flex justify-center"><div className="tag">The app</div></div>
          <h2 className="section-title mt-4 md:mt-5">One library, one calm reader</h2>
          <p className="section-des">
            Keep every talk in one place. Press Present and the reader opens beside your slides — a real window you can move, resize, pin on top, or shrink to a strip under your camera.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-8 max-w-[1040px] md:mt-12 md:pb-24">
          <Reveal delay={0.08} className="overflow-hidden rounded-2xl border border-white shadow-lift transition-transform duration-300 hover:scale-[1.006]">
            <img
              src={asset("/img/library.webp")}
              width={1280}
              height={800}
              alt="The Kisukisu library: a list of scripts with Present and Edit buttons, search and tag filters"
              className="w-full"
            />
          </Reveal>

          {/* Mobile: cleanly overlapped below without giant blank margin; Desktop: parallax float */}
          <figure className="relative z-10 mx-auto -mt-6 w-[92%] md:hidden">
            <img
              src={asset("/img/reader.webp")}
              width={760}
              height={600}
              alt="The reader mid-talk: current paragraph bright, a ‘Next slide’ cue, the timer saying ‘running long’"
              className="rounded-2xl border border-white/60 shadow-lift"
            />
            <figcaption className="mt-2.5 text-center text-xs font-medium text-mist">
              The reader — the timer turns amber when you run long
            </figcaption>
          </figure>

          <motion.figure
            style={{ y }}
            whileHover={{ scale: 1.02 }}
            className="hidden md:block md:absolute md:-bottom-4 md:right-[-3%] md:w-[46%]"
          >
            <img
              src={asset("/img/reader.webp")}
              width={760}
              height={600}
              alt="The reader mid-talk: current paragraph bright, a ‘Next slide’ cue, the timer saying ‘running long’"
              className="rounded-2xl border border-white/50 shadow-lift"
            />
            <figcaption className="mt-2 text-center text-sm text-mist">
              The reader — the timer turns amber when you run long
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};
