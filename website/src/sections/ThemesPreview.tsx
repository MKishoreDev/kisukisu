"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PREVIEW_THEMES } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

const CUSTOM_ACCENTS = ["#8055E8", "#10B981", "#F59E0B", "#EC4899", "#38BDF8"];
const CUSTOM_BASES = [
  { label: "Slate", bg: "#0F172A", card: "#1E293B", text: "#F8FAFC", muted: "#94A3B8", dark: true },
  { label: "Espresso", bg: "#1C1411", card: "#291E1A", text: "#FAF3EE", muted: "#A6948A", dark: true },
  { label: "Mint Day", bg: "#F4FBF7", card: "#E4F5EC", text: "#102A1D", muted: "#557865", dark: false },
];

export const ThemesPreview = () => {
  const [selected, setSelected] = useState<number | "custom">(0);
  const [customBaseIdx, setCustomBaseIdx] = useState(0);
  const [customAccent, setCustomAccent] = useState("#8055E8");
  const [customBg, setCustomBg] = useState<string | null>(null);

  const base = CUSTOM_BASES[customBaseIdx];
  const t =
    selected === "custom"
      ? {
          name: "Custom",
          bg: customBg || base.bg,
          card: base.card,
          text: base.text,
          muted: base.muted,
          accent: customAccent,
          badgeBg: `${customAccent}26`,
          badgeText: base.dark ? "#FFFFFF" : base.text,
          dark: base.dark,
        }
      : PREVIEW_THEMES[selected];

  return (
    <section id="themes" className="bg-gradient-to-b from-paper to-white py-12 md:py-20">
      <div className="container">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:gap-10 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="tag">Appearance &amp; Custom Themes</div>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              6 built-in themes + <span className="text-violet">your own custom palette</span>
            </h2>
            <p className="mt-3 text-base leading-7 text-mist md:mt-4 md:text-lg">
              Choose from 6 crafted presets or <strong className="text-ink">build your own Custom theme</strong> in Appearance Studio — customize background, text, cue, and accent colours, and export or import JSON palettes to share.
            </p>

            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Preview reader themes">
              {PREVIEW_THEMES.map((theme, idx) => (
                <button
                  key={theme.name}
                  type="button"
                  role="tab"
                  aria-selected={selected === idx}
                  onClick={() => setSelected(idx)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 md:px-3.5 md:py-2 md:text-sm ${
                    selected === idx
                      ? "border-violet bg-ink text-white shadow-card"
                      : "border-ink/12 bg-white text-ink/80 hover:border-violet/45 hover:text-ink"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-ink/20 shadow-xs"
                    style={{ background: theme.bg }}
                  />
                  {theme.name}
                </button>
              ))}
              <button
                type="button"
                role="tab"
                aria-selected={selected === "custom"}
                onClick={() => setSelected("custom")}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 md:px-3.5 md:py-2 md:text-sm ${
                  selected === "custom"
                    ? "border-violet bg-violet text-white shadow-card"
                    : "border-violet/30 bg-wash/70 text-violet-deep hover:border-violet hover:bg-wash"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/50"
                  style={{ background: "conic-gradient(#8055E8, #EC4899, #10B981, #38BDF8, #8055E8)" }}
                />
                Custom
              </button>
            </div>

            <AnimatePresence>
              {selected === "custom" && (
                <motion.div
                  initial={{ opacity: 0, height: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
                  exit={{ opacity: 0, height: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-2xl border border-violet/20 bg-white p-4 shadow-card">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-mist">Base:</span>
                        {CUSTOM_BASES.map((b, i) => (
                          <button
                            key={b.label}
                            type="button"
                            onClick={() => { setCustomBaseIdx(i); setCustomBg(null); }}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                              customBaseIdx === i ? "bg-ink text-white" : "bg-paper text-ink/70 hover:text-ink"
                            }`}
                          >
                            {b.label}
                          </button>
                        ))}
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-mist">
                        BG:
                        <input
                          type="color"
                          value={customBg || base.bg}
                          onChange={e => setCustomBg(e.target.value)}
                          aria-label="Custom background colour"
                          className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                        />
                      </label>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-mist">Accent:</span>
                      {CUSTOM_ACCENTS.map(c => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCustomAccent(c)}
                          aria-label={`Set accent ${c}`}
                          className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 ${
                            customAccent === c ? "border-ink scale-110" : "border-white shadow-sm"
                          }`}
                          style={{ background: c }}
                        />
                      ))}
                      <label className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-violet-deep">
                        Pick any
                        <input
                          type="color"
                          value={customAccent}
                          onChange={e => setCustomAccent(e.target.value)}
                          aria-label="Custom accent colour"
                          className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                        />
                      </label>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.div
              layout
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-2xl border shadow-lift transition-colors duration-300 md:rounded-3xl"
              style={{ background: t.bg, borderColor: t.dark ? "rgba(255,255,255,0.14)" : "rgba(23,19,42,0.12)" }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-3 text-xs font-bold md:px-5"
                style={{ background: t.card, borderColor: t.dark ? "rgba(255,255,255,0.08)" : "rgba(23,19,42,0.08)", color: t.muted }}
              >
                <span style={{ color: t.text }}>Product Demo · Slide 2</span>
                <span className="tabular-nums" style={{ color: t.accent }}>04:18 / 15:00 · on pace</span>
              </div>
              <div className="space-y-3.5 p-5 md:space-y-4 md:p-8">
                <p className="text-xs leading-relaxed transition-colors duration-300 md:text-sm" style={{ color: t.muted }}>
                  Welcome everyone — today we are going from a blank screen to a working live prototype without juggling tabs.
                </p>
                <div
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider md:px-3 md:text-xs"
                  style={{ background: t.badgeBg, color: t.badgeText }}
                >
                  ▸ CUE: Switch to browser tab
                </div>
                <div className="border-l-4 pl-3.5 transition-all duration-300 md:pl-4" style={{ borderColor: t.accent }}>
                  <p className="text-base font-bold leading-snug transition-colors duration-300 md:text-xl" style={{ color: t.text }}>
                    Look at how clean the screen stays: you see the slides, while my notes stay whispered right under my camera.
                  </p>
                </div>
                <p className="text-xs leading-relaxed transition-colors duration-300 md:text-sm" style={{ color: t.muted }}>
                  Press Space to pause any time, or H to pull down the privacy curtain instantly.
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
