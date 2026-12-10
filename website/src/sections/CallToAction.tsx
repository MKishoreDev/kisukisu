"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GITHUB, SLOGAN, TAMIL_NAME, asset } from "@/lib/site";
import { GitHubIcon, StarIcon } from "@/components/Icons";
import { useStars } from "@/components/useStars";
import { Reveal } from "@/components/Reveal";

export const CallToAction = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const stars = useStars();
  return (
    <section ref={ref} className="overflow-x-clip bg-gradient-to-b from-white to-wash py-14 md:py-20">
      <div className="container">
        <Reveal className="section-heading relative">
          <div className="mb-4 flex justify-center">
            <span className="tag"><span className="font-tamil text-violet">{TAMIL_NAME}</span> · {SLOGAN}</span>
          </div>
          <h2 className="section-title">Help other presenters find it</h2>
          <p className="section-des">Built by Kishore M, free and open source forever. A star on GitHub helps other speakers and workshop hosts discover it.</p>
          <motion.img src={asset("/img/logo.png")} alt="" width={260} style={{ y }} className="absolute -left-[300px] -top-[90px] hidden lg:block" />
          <motion.div style={{ y }} whileHover={{ scale: 1.04 }} className="absolute -right-[300px] top-0 hidden rounded-2xl bg-ink px-5 py-4 text-white shadow-lift lg:block">
            <span className="kbd mr-3 border-white/20 bg-white/10 text-white">H</span> Text hidden
          </motion.div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5 md:mt-10">
            <a className="btn btn-primary" href={GITHUB} target="_blank" rel="noreferrer">
              <GitHubIcon className="h-5 w-5" /> Star kisukisu{stars && <span className="inline-flex items-center gap-1 text-lilac"><StarIcon className="h-4 w-4" />{stars}</span>}
            </a>
            <a className="btn btn-ghost" href="#download">Download v1.1.0</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
