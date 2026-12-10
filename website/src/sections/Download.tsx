"use client";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import { DOWNLOADS, GITHUB, asset, type DownloadFile, type OS } from "@/lib/site";
import { Check, DownloadIcon } from "@/components/Icons";
import { useOS } from "@/components/useOS";
import { triggerDirectDownload } from "@/components/DirectDownload";
import { Reveal } from "@/components/Reveal";

const Copy = ({ text }: { text: string }) => {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="rounded-lg px-2.5 py-1 text-xs font-bold text-lilac transition-colors hover:bg-white/10 hover:text-white" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch {}
    }}>{done ? "Copied ✓" : "Copy"}</button>
  );
};

export const Download = () => {
  const detected = useOS();
  const [os, setOs] = useState<OS>("windows");
  const [downloading, setDownloading] = useState<string | null>(null);
  useEffect(() => { if (detected && detected !== "mobile") setOs(detected); }, [detected]);

  const pip = "pip install kisukisu\npython -m kisukisu";
  const git = `git clone ${GITHUB}.git\ncd kisukisu\npip install -r requirements.txt\npython -m kisukisu`;

  const onDownload = (f: DownloadFile) => {
    triggerDirectDownload(f, (name) => {
      setDownloading(name);
      setTimeout(() => setDownloading(null), 9000);
    });
  };

  return (
    <section id="download" className="bg-gradient-to-b from-white to-wash py-12 md:py-20">
      <div className="container">
        <Reveal className="section-heading">
          <div className="flex justify-center"><div className="tag">Download</div></div>
          <h2 className="section-title mt-4 md:mt-5">Free, three ways</h2>
          <p className="section-des">One click starts your file download right here — no redirects, no account, no trial.</p>
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-5 md:mt-12 lg:flex-row lg:items-stretch lg:justify-center lg:gap-6">
          {/* web */}
          <Reveal delay={0.04} className="flex w-full max-w-sm">
            <article className="card card-hover flex w-full flex-col">
              <h3 className="text-base font-bold text-mist md:text-lg">In your browser</h3>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tighter md:mt-3 md:text-4xl">Web</p>
              <p className="mt-2 text-sm text-mist md:text-base">Paste a script and present instantly. In Chrome and Edge the reader can float above your meeting.</p>
              <a href={asset("/app/index.html")} className="btn btn-primary mt-5 w-full md:mt-6">Open the web version</a>
              <ul className="mt-5 flex flex-col gap-2.5 text-sm md:mt-6 md:gap-3">
                {["Smooth scrolling, focus line, cues", "Privacy curtain and clicker keys", "Talk timer with pace", "Mirror mode for teleprompter glass", "Saved only in your browser"].map(x =>
                  <li key={x} className="flex gap-3"><Check className="h-5 w-5 flex-none text-violet" />{x}</li>)}
              </ul>
            </article>
          </Reveal>

          {/* desktop — the full app */}
          <Reveal delay={0.08} className="flex w-full max-w-sm">
            <article className="card flex w-full flex-col border-ink bg-ink text-white shadow-lift transition-transform duration-200 hover:-translate-y-1 lg:-my-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white/60 md:text-lg">The full app</h3>
                <motion.span animate={{ backgroundPositionX: "100%" }} transition={{ duration: 1.2, repeat: Infinity, ease: "linear", repeatType: "loop" }}
                  className="rounded-xl border border-white/20 bg-[linear-gradient(to_right,#C9B8FF,#8055E8,#F5C3FF,#C9B8FF)] bg-[length:200%] bg-clip-text px-3 py-1 text-xs font-bold text-transparent md:text-sm">
                  Recommended
                </motion.span>
              </div>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tighter md:mt-3 md:text-4xl">Desktop</p>
              <div role="tablist" aria-label="Your system" className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1">
                {(Object.keys(DOWNLOADS) as OS[]).map(k => (
                  <button key={k} type="button" role="tab" aria-selected={os === k} onClick={() => setOs(k)}
                    className={twMerge("rounded-lg py-2 text-xs font-bold transition-all duration-150 md:text-sm", os === k ? "bg-white text-ink shadow-sm" : "text-white/70 hover:text-white")}>
                    {DOWNLOADS[k].name}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/75 md:mt-4 md:text-sm">{DOWNLOADS[os].note}</p>
              <div className="mt-3.5 flex flex-col gap-2 md:mt-4">
                {DOWNLOADS[os].files.map((f, j) => (
                  <button key={f.href} type="button" onClick={() => onDownload(f)}
                    className={twMerge("btn w-full justify-between text-sm md:text-[15px]", j === 0 ? "btn-violet" : "border border-white/20 text-white hover:border-lilac hover:bg-white/5")}>
                    <span className="inline-flex items-center gap-2"><DownloadIcon className="h-4 w-4 md:h-5 md:w-5" />{f.label}</span>
                    <span className="text-xs font-normal opacity-80 md:text-sm">{f.ext}</span>
                  </button>
                ))}
              </div>
              {downloading && (
                <motion.div
                  initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  className="mt-3 rounded-xl border border-lilac/30 bg-white/10 px-3.5 py-2.5 text-xs text-white"
                >
                  <p className="font-bold text-lilac">Downloading {downloading}…</p>
                  <p className="mt-1 text-white/80">{DOWNLOADS[os].tip}</p>
                </motion.div>
              )}
              <ul className="mt-5 flex flex-col gap-2.5 text-sm md:mt-6 md:gap-3">
                {["Hidden from screen sharing (Windows 10/11)", "Always on top of every app", "Library, backups, Word & PDF import", "6 themes + Custom palette builder", "Works fully offline"].map(x =>
                  <li key={x} className="flex gap-3"><Check className="h-5 w-5 flex-none text-lilac" />{x}</li>)}
              </ul>
            </article>
          </Reveal>

          {/* source */}
          <Reveal delay={0.12} className="flex w-full max-w-sm">
            <article className="card card-hover flex w-full flex-col">
              <h3 className="text-base font-bold text-mist md:text-lg">For developers</h3>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tighter md:mt-3 md:text-4xl">Python</p>
              <p className="mt-2 text-sm text-mist md:text-base">Any system with Python 3.10 or later.</p>
              <div className="mt-4 rounded-2xl bg-ink text-white md:mt-5">
                <div className="flex items-center justify-between px-4 pt-2 text-xs text-white/60 md:text-sm">pip <Copy text={pip} /></div>
                <pre className="overflow-x-auto px-4 pb-3.5 pt-1 text-xs leading-6 md:pb-4 md:text-sm">{pip}</pre>
              </div>
              <div className="mt-3 rounded-2xl bg-ink text-white">
                <div className="flex items-center justify-between px-4 pt-2 text-xs text-white/60 md:text-sm">From source <Copy text={git} /></div>
                <pre className="overflow-x-auto px-4 pb-3.5 pt-1 text-xs leading-6 md:pb-4 md:text-sm">{git}</pre>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-ink/8 bg-white/80 p-4 text-center text-sm text-mist shadow-card backdrop-blur-sm md:mt-12 md:p-5 md:text-base">
            <b className="text-ink">A warning the first time you open it?</b> Windows and macOS warn about apps from publishers without a paid certificate — it isn&apos;t about anything found in the app.
            Windows: <b className="text-ink">More info → Run anyway</b>. Mac: <b className="text-ink">System Settings → Privacy &amp; Security → Open Anyway</b>.
            Every release binary is built cleanly from the public source with <code className="rounded bg-wash px-1.5 py-0.5 text-xs font-bold text-violet-deep">SHA256SUMS.txt</code>.{" "}
            <a className="font-bold text-violet underline hover:text-violet-deep" href={`${GITHUB}/blob/main/docs/INSTALL.md`} target="_blank" rel="noreferrer">Step-by-step help</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};
