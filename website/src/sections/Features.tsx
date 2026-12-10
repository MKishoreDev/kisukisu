"use client";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { Reveal } from "@/components/Reveal";

type F = { k?: string; title: string; text: string; big?: boolean };
const FEATURES: F[] = [
  { k: "Space", big: true, title: "Scrolls at your speaking pace", text: "Speed is set in words per minute — 140 by default — so the text never runs ahead of you, whatever the font size or window width. The paragraph you're on stays bright; the rest fades back." },
  { k: "H", title: "Privacy curtain", text: "Someone walks in, or you shared the wrong window? One key hides every word until you press it again." },
  { k: "PgDn", title: "Works with your clicker", text: "Presentation remotes send Page Up / Page Down. Each click moves your script to the next section." },
  { k: "M", title: "A strip under the webcam", text: "Compact mode shrinks the reader to a slim bar right below your camera, so people feel you're looking at them." },
  { title: "Knows if you're running long", text: "Set a talk length: the header says “on pace”, “running long” or “over by 2 min” while you speak." },
  { title: "Hidden from screen sharing", text: "On Windows 10 (2004+) and 11, the reader is excluded from every capture — even if you share your entire screen. On Mac and Linux, the built-in Meeting guide walks you through sharing a window or tab." },
  { k: "3·2·1", title: "Countdown before you start", text: "A short countdown gives you time to look up at the camera before the first line moves." },
  { title: "Presets for each kind of talk", text: "Save your setup as “Workshop”, “Interview” or “Recording” and switch with one click: size, speed, timer, colours." },
  { k: "?", title: "Every shortcut on one sheet", text: "Forgot a key mid-talk? Press ? — and every key can be changed in Settings." },
  { big: true, title: "Bring the script you already have", text: "Import Word, PDF, Markdown or text. Headings become sections, [CUE: …] lines become highlighted cues, and Tamil, Hindi, Telugu and other scripts sit alongside English." },
];

export const Features = () => (
  <section id="features" className="bg-white pb-12 pt-6 md:py-20">
    <div className="container">
      <Reveal className="section-heading">
        <div className="flex justify-center"><div className="tag">Features</div></div>
        <h2 className="section-title mt-4 md:mt-5">Built for the minutes when you&apos;re live</h2>
        <p className="section-des">Everything is one key away, so you never hunt through menus in front of an audience.</p>
      </Reveal>
      <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {FEATURES.map((f, idx) => (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className={twMerge("group card card-hover flex flex-col gap-2.5 md:gap-3", f.big && "lg:col-span-2 bg-gradient-to-br from-white to-wash")}
          >
            {f.k && <span className="kbd self-start group-hover:-translate-y-0.5 group-hover:border-violet/50 group-hover:text-violet">{f.k}</span>}
            <h3 className="text-lg font-extrabold tracking-tight md:text-xl">{f.title}</h3>
            <p className="text-[15px] leading-6 text-mist md:text-base">{f.text}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
