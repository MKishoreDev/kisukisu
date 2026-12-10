"use client";
import { useState, KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GUIDES, asset } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export const MeetingGuide = () => {
  const [i, setI] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const move = (e: KeyboardEvent, j: number) => {
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (j + d + GUIDES.length) % GUIDES.length;
    setI(n);
    document.getElementById(`gtab-${n}`)?.focus();
  };
  const g = GUIDES[i];
  const toggleCheck = (label: string) => setChecked(prev => ({ ...prev, [label]: !prev[label] }));

  return (
    <section id="apps" className="bg-gradient-to-b from-white to-wash py-12 md:py-20">
      <div className="container">
        <Reveal className="section-heading">
          <div className="flex justify-center"><div className="tag">Meeting apps</div></div>
          <h2 className="section-title mt-4 md:mt-5">Share only your slides, in any app</h2>
          <p className="section-des">
            On Windows 10 (2004+) &amp; 11, Kisukisu&apos;s reader is excluded even if you share your entire screen. On Mac and Linux, sharing one window or tab keeps everything else private.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-8 grid max-w-[1040px] overflow-hidden rounded-2xl border border-white bg-white shadow-card transition-shadow duration-300 hover:shadow-lift md:mt-12 md:grid-cols-[240px_1fr] md:rounded-3xl">
            <div role="tablist" aria-label="Meeting apps" className="flex gap-1.5 overflow-x-auto border-b border-ink/5 p-2.5 md:flex-col md:border-b-0 md:border-r md:p-3">
              {GUIDES.map((x, j) => (
                <button key={x.app} id={`gtab-${j}`} role="tab" aria-selected={i === j} aria-controls="gpanel" tabIndex={i === j ? 0 : -1}
                  onClick={() => setI(j)} onKeyDown={e => move(e, j)}
                  className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-left text-xs font-bold transition-all duration-150 md:px-4 md:py-2.5 md:text-sm ${
                    i === j ? "bg-ink text-white shadow-sm" : "text-ink/65 hover:translate-x-0.5 hover:bg-paper hover:text-ink"
                  }`}>
                  {x.app}
                </button>
              ))}
            </div>
            <div role="tabpanel" id="gpanel" aria-labelledby={`gtab-${i}`} tabIndex={0} className="p-5 md:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={g.app}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-ink/8 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-ink">{g.app}</h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-violet-deep">
                        <span className="h-2 w-2 rounded-full bg-[#2FB37C]" />
                        {g.badge}
                      </p>
                    </div>
                    {g.testUrl && (
                      <a
                        href={g.testUrl.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-violet/25 bg-wash/70 px-3 py-1.5 text-xs font-bold text-violet-deep transition-colors hover:bg-violet hover:text-white"
                      >
                        {g.testUrl.label} ↗
                      </a>
                    )}
                  </div>

                  <ol className="flex flex-col gap-3 md:gap-3.5">
                    {g.steps.map((s, k) => (
                      <li key={k} className="group grid grid-cols-[30px_1fr] gap-3 rounded-xl p-1 text-sm transition-colors hover:bg-paper/70 md:grid-cols-[34px_1fr] md:text-base">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-wash text-xs font-bold text-violet-deep transition-colors group-hover:bg-violet group-hover:text-white md:h-8 md:w-8 md:text-sm">{k + 1}</span>
                        <span className="pt-0.5 leading-relaxed">{s}</span>
                      </li>
                    ))}
                  </ol>

                  <p className="mt-5 rounded-2xl border border-violet/10 bg-paper p-3.5 text-sm text-mist md:p-4">
                    <strong className="text-ink">Tip:</strong> {g.tip}
                  </p>

                  {/* Pre-talk quick checklist */}
                  <div className="mt-5 border-t border-ink/8 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-mist">30-second pre-talk check</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[
                        "Tested share preview alone",
                        "Checked H key (Privacy curtain)",
                        "Compact strip under webcam (M)",
                        "Silence notifications / DND on",
                      ].map(item => {
                        const on = !!checked[item];
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleCheck(item)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all duration-150 ${
                              on
                                ? "border-[#2FB37C]/40 bg-[#EBFBF3] text-[#116B45]"
                                : "border-ink/10 bg-paper/70 text-ink/70 hover:border-violet/35 hover:text-ink"
                            }`}
                          >
                            <span>{on ? "✓" : "○"}</span>
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-6 flex max-w-[1040px] flex-col items-center justify-between gap-3 rounded-2xl border border-ink/8 bg-white/80 px-5 py-4 text-center backdrop-blur-sm md:flex-row md:text-left">
            <p className="text-sm text-mist">
              <strong className="text-ink">In a hurry without installing?</strong> Use Chrome or Edge with the web app&apos;s <strong className="text-violet-deep">Pop out</strong> button to float above your browser tab.
            </p>
            <a href={asset("/app/index.html")} className="btn btn-ghost shrink-0">Open web version</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
