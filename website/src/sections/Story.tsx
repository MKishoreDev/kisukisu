"use client";
import { motion } from "framer-motion";
import { SLOGAN, STORY_CHAPTERS, TAMIL_NAME } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export const Story = () => (
  <section id="story" className="bg-white py-12 md:py-20">
    <div className="container">
      <Reveal className="section-heading">
        <div className="flex justify-center">
          <div className="tag">
            <span>Our story</span>
            <span className="font-tamil text-violet">{TAMIL_NAME}</span>
          </div>
        </div>
        <h2 className="section-title mt-4 md:mt-5">How a workshop workaround became your little secret</h2>
        <p className="section-des">
          Named after the Tamil word for a whisper (<span className="font-tamil text-ink">{TAMIL_NAME}</span>), built so you can speak naturally without juggling windows or hiding a phone under your screen.
        </p>
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
        {STORY_CHAPTERS.map((ch, idx) => (
          <motion.article
            key={ch.step}
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.44, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group card border-ink/8 bg-paper/45 hover:border-violet/30 hover:bg-white hover:shadow-lift"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-lg bg-wash px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-violet-deep transition-colors group-hover:bg-violet group-hover:text-white">
                {ch.tag}
              </span>
              <span className="font-display text-sm font-extrabold text-ink/30 transition-colors group-hover:text-violet">
                {ch.step}
              </span>
            </div>
            <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-ink md:mt-4 md:text-xl">{ch.title}</h3>
            <p className="mt-2 text-[15px] leading-6 text-mist md:mt-2.5 md:text-[16px] md:leading-7">{ch.body}</p>
          </motion.article>
        ))}
      </div>

      <Reveal delay={0.1}>
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="mx-auto mt-7 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl border border-violet/15 bg-gradient-to-r from-wash via-paper to-wash px-5 py-5 text-center transition-shadow hover:shadow-card md:mt-10 md:flex-row md:rounded-3xl md:px-7 md:py-6 md:text-left"
        >
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-deep md:text-sm">
              <span className="font-tamil text-sm md:text-base">{TAMIL_NAME}</span> · {SLOGAN}
            </p>
            <p className="mt-1 text-sm leading-6 text-mist md:text-base">
              A tiny whisper beside your camera that stays completely out of your audience&apos;s sight.
            </p>
          </div>
          <a href="#download" className="btn btn-primary w-full shrink-0 md:w-auto">Get Kisukisu free</a>
        </motion.div>
      </Reveal>
    </div>
  </section>
);
