"use client";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { Reveal } from "@/components/Reveal";

/* Situations, not testimonials: how each kind of presenter uses the features. */
const USES = [
  { who: "Workshop host", how: "A two-hour session on Google Meet. Each section is one slide, clicker mode moves both, and the timer says when you're running long." },
  { who: "Team lead in the Monday sync", how: "Talking points as bullets in compact mode under the camera. Press H when someone walks into the room." },
  { who: "Interviewer", how: "Your question list imported from Word, one section per question. Arrow keys jump between them while you listen." },
  { who: "Student at a viva", how: "The countdown gives you a breath before you start; a big font and the focus line keep you on the sentence you're on." },
  { who: "Webinar speaker", how: "A “Webinar” preset with large text and 130 words per minute, switched on with one click before you go live." },
  { who: "Creator recording a video", how: "Speed in words per minute, a 3-second countdown, and the reading line set high, close to the lens." },
  { who: "Teacher on a class call", how: "Lesson notes beside the shared slides. Pause-at-section stops the scroll at each new slide until you're ready." },
  { who: "Founder pitching on Zoom", how: "A ten-minute pitch with a ten-minute target. If you're ahead, the header tells you to slow down." },
  { who: "Presenters in Tamil and Indic languages", how: "Scripts in தமிழ், Hindi or Telugu next to English, with the same cues and sections." },
];
const cols = [USES.slice(0, 3), USES.slice(3, 6), USES.slice(6, 9)];

const Column = ({ items, duration, className }: { items: typeof USES; duration: number; className?: string }) => (
  <div className={className}>
    <motion.div animate={{ translateY: "-50%" }} transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }} className="flex flex-col gap-4 pb-4 md:gap-6 md:pb-6">
      {[0, 1].map(r => (
        <div key={r} className="flex flex-col gap-4 md:gap-6" aria-hidden={r === 1}>
          {items.map(u => (
            <article key={u.who} className="card card-hover max-w-xs border-ink/8">
              <h3 className="text-base font-extrabold tracking-tight md:text-lg">{u.who}</h3>
              <p className="mt-2 text-sm leading-6 text-mist md:mt-3 md:text-base">{u.how}</p>
            </article>
          ))}
        </div>
      ))}
    </motion.div>
  </div>
);

export const UseCases = () => (
  <section id="uses" className="bg-white py-12 md:py-20">
    <div className="container">
      <Reveal className="section-heading">
        <div className="flex justify-center"><div className="tag">Who it&apos;s for</div></div>
        <h2 className="section-title mt-4 md:mt-5">Anyone who speaks to a camera</h2>
        <p className="section-des">Workshops, meetings, interviews, classes and recordings — the same quiet helper, set up a little differently for each.</p>
      </Reveal>
      <div className="mt-8 flex max-h-[460px] justify-center gap-5 overflow-hidden md:mt-12 md:max-h-[680px] md:gap-6" style={{ maskImage: "linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)" }}>
        <Column items={cols[0]} duration={22} />
        <Column items={cols[1]} duration={28} className={twMerge("hidden md:block")} />
        <Column items={cols[2]} duration={24} className="hidden lg:block" />
      </div>
    </div>
  </section>
);
