"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GITHUB } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

type Category = "All" | "Privacy & Screen Share" | "Presenting & Cues" | "Download & Setup";

const QA: { cat: Exclude<Category, "All">; q: string; a: string }[] = [
  {
    cat: "Privacy & Screen Share",
    q: "Can people in the meeting see Kisukisu if I share my entire screen?",
    a: "On Windows 10 (version 2004 or later) and Windows 11, Kisukisu uses WDA_EXCLUDEFROMCAPTURE to ask Windows to exclude the reader window from every screen capture — so it stays hidden even if you share your entire screen. On macOS and Linux, the OS does not allow per-window capture exclusion, so share a specific slides window/tab or keep Kisukisu on a second monitor. Always do one quick test share first.",
  },
  {
    cat: "Privacy & Screen Share",
    q: "Does it upload, track, or touch my camera or microphone?",
    a: "No. The desktop app makes zero network calls, sends no analytics or crash logs, and never touches your camera or microphone. Everything stays inside a .kisukisu folder in your home directory. The browser web version stores scripts only in your local browser storage.",
  },
  {
    cat: "Privacy & Screen Share",
    q: "What is the Privacy Curtain (H key)?",
    a: "If someone walks up to your desk or you realise you picked the wrong share option, pressing H (or clicking the eye icon in the reader toolbar) covers your entire script immediately until you press H again.",
  },
  {
    cat: "Download & Setup",
    q: "Is Kisukisu really free?",
    a: "Yes — 100% free and open source under the MIT licence. There are no accounts, no paid tiers, no watermarks, and no trial expiry.",
  },
  {
    cat: "Download & Setup",
    q: "Why does Windows or macOS show a security warning on first open?",
    a: "Operating systems display a warning for apps whose publisher hasn't purchased a paid code-signing certificate. Kisukisu v1.1 builds remove self-extracting one-file packing and UPX compression to avoid false positives, and every file is compiled cleanly by GitHub Actions from public source code with SHA256 checksums. On Windows click More info → Run anyway; on Mac use System Settings → Privacy & Security → Open Anyway.",
  },
  {
    cat: "Download & Setup",
    q: "Should I pick the Windows Installer (.exe) or Portable (.zip)?",
    a: "Pick the Installer if you want a Start Menu shortcut and clean uninstaller (it installs per-user and does not need administrator rights). Pick the Portable zip if you want to run Kisukisu from a USB drive or extract-and-run without installing anything.",
  },
  {
    cat: "Download & Setup",
    q: "What is the difference between the Desktop app and the Web version?",
    a: "The browser version at kisukisu.pages.dev/app/ runs anywhere with zero install, supports Paper Light & Dark themes, mirror mode, cues, pace timers, and floating Picture-in-Picture in Chrome/Edge. The Desktop app adds Windows screen-capture exclusion, always-on-top over fullscreen apps, multi-display selection, Word/PDF import, saved script libraries with 30-day trash, presets, custom themes, and full offline execution.",
  },
  {
    cat: "Presenting & Cues",
    q: "Will it work alongside Google Slides or PowerPoint Presenter View?",
    a: "Yes. Share only the slideshow window or tab, keep brief speaker notes if you want them, and keep your full script in Kisukisu positioned right under your webcam. The Meeting apps section above shows step-by-step instructions for Meet, Zoom, Teams, WhatsApp, Webex, OBS Studio, Discord, Google Slides, PowerPoint, and Keynote.",
  },
  {
    cat: "Presenting & Cues",
    q: "Can I use my presentation clicker or wireless remote?",
    a: "Yes. Most wireless clickers send Page Up and Page Down keys. With Clicker mode turned on (the default in Settings), each press jumps cleanly between sections.",
  },
  {
    cat: "Presenting & Cues",
    q: "How fast does auto-scroll move, and does it work at large font sizes?",
    a: "In v1.1, auto-scroll moves smoothly pixel-by-pixel using Words Per Minute mode (140 WPM by default, configurable from 80 to 260 WPM). That means the script passes the reading line at a consistent speaking speed even if you zoom text way up or resize the window.",
  },
  {
    cat: "Presenting & Cues",
    q: "How do sections, [CUE: …] chips, and Word/PDF imports work?",
    a: "You can import .md, .txt, .docx, and .pdf files or paste text straight into the editor. Markdown headings (#, ##) become jumpable sections, while [CUE: Next slide], [SWITCH SLIDE], and **ACTION:** lines are automatically pulled out as bright highlighted badges so you never miss a transition.",
  },
  {
    cat: "Presenting & Cues",
    q: "Does Kisukisu support Tamil (தமிழ்), Hindi, Telugu, and other Unicode scripts?",
    a: "Yes. UTF-8 and multilingual scripts — including Tamil (கிசுகிசு), Hindi, Telugu, and emoji alongside English — work in both the desktop reader and the web version, and you can pair them with your preferred system fonts.",
  },
  {
    cat: "Presenting & Cues",
    q: "Can I customize themes, presets, and keyboard shortcuts?",
    a: "Every reader visual setting — 6 built-in themes (Midnight, OLED Black, Paper White, Warm Cream, Lavender, Terminal) plus custom color palettes you can export and import, font family, size, opacity, ruler line, and alignment — can be saved as named presets (like Workshop or Interview), and every keyboard shortcut can be rebound.",
  },
  {
    cat: "Presenting & Cues",
    q: "Does it follow my voice automatically?",
    a: "Not yet — scrolling uses WPM speaking pace, arrow keys, or your clicker remote. Fully offline voice-paced scrolling is on the roadmap; open an issue on GitHub if you'd like to help test or shape it.",
  },
];

const CATS: Category[] = ["All", "Privacy & Screen Share", "Presenting & Cues", "Download & Setup"];

export const FAQ = () => {
  const [cat, setCat] = useState<Category>("All");
  const [openQ, setOpenQ] = useState<string | null>(QA[0].q);
  const visible = cat === "All" ? QA : QA.filter(item => item.cat === cat);

  const pickCategory = (next: Category) => {
    setCat(next);
    const nextItems = next === "All" ? QA : QA.filter(item => item.cat === next);
    if (openQ && !nextItems.some(item => item.q === openQ)) {
      setOpenQ(nextItems[0]?.q ?? null);
    }
  };

  return (
    <section id="faq" className="bg-white py-12 md:py-20">
      <div className="container">
        <Reveal className="section-heading">
          <div className="flex justify-center"><div className="tag">FAQ</div></div>
          <h2 className="section-title mt-4 md:mt-5">Questions before your next talk</h2>
          <p className="section-des">Straight answers about screen-sharing privacy, installers, scripts, and live presenting.</p>
        </Reveal>

        <div className="mt-6 flex flex-wrap justify-center gap-2 md:mt-8" role="tablist" aria-label="Filter FAQ categories">
          {CATS.map(c => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => pickCategory(c)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 md:px-4 md:py-2 md:text-sm ${
                cat === c
                  ? "border-ink bg-ink text-white shadow-sm"
                  : "border-ink/10 bg-paper text-ink/70 hover:border-violet/40 hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-7 flex max-w-3xl flex-col gap-2.5 md:mt-10 md:gap-3">
          {visible.map(({ q, a }) => {
            const isOpen = openQ === q;
            return (
              <div
                key={q}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-violet/35 bg-white shadow-card"
                    : "border-ink/10 bg-paper/60 hover:border-violet/30 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQ(isOpen ? null : q)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left text-base font-bold md:p-5 md:text-lg"
                >
                  <span>{q}</span>
                  <span
                    aria-hidden
                    className={`shrink-0 text-xl text-violet transition-transform duration-200 md:text-2xl ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
                      exit={{ opacity: 0, height: 0, filter: "blur(4px)" }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm leading-relaxed text-mist md:px-5 md:pb-5 md:text-base">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <p className="mt-4 text-center text-sm text-mist md:text-base">
            Something else? <a className="font-bold text-violet underline hover:text-violet-deep" href={`${GITHUB}/issues/new/choose`} target="_blank" rel="noreferrer">Ask on GitHub</a>
          </p>
        </div>
      </div>
    </section>
  );
};
