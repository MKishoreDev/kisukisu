"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { DOWNLOADS, SLOGAN, TAMIL_NAME, VERSION, asset } from "@/lib/site";
import { ArrowRight, DownloadIcon } from "@/components/Icons";
import { useOS } from "@/components/useOS";
import { triggerDirectDownload } from "@/components/DirectDownload";

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const yHalf = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const os = useOS();
  const pick = os && os !== "mobile" ? DOWNLOADS[os] : null;
  const [dlNotice, setDlNotice] = useState<string | null>(null);

  const handleHeroDownload = (e: React.MouseEvent) => {
    if (!pick) return;
    e.preventDefault();
    triggerDirectDownload(pick.files[0], (name) => {
      setDlNotice(`Downloading ${name}… (${pick.tip})`);
      setTimeout(() => setDlNotice(null), 9000);
    });
  };

  return (
    <section ref={ref} id="main" className="overflow-x-clip pb-12 pt-6 md:pb-16 md:pt-8"
      style={{ background: "radial-gradient(ellipse 200% 100% at bottom left, #8055E8, #F4F1FB 100%)" }}>
      <div className="container">
        <div className="items-center gap-8 md:flex">
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:w-[535px]"
          >
            <div className="tag">
              <span className="font-tamil text-violet">{TAMIL_NAME}</span>
              <span>·</span>
              <span>{SLOGAN}</span>
              <span className="text-mist">v{VERSION}</span>
            </div>
            <h1 className="mt-4 bg-gradient-to-b from-ink to-violet-deep bg-clip-text text-[42px] font-extrabold leading-[1.03] tracking-tighter text-transparent md:mt-6 md:text-7xl">
              Your script stays with you.
            </h1>
            <p className="mt-4 text-base leading-7 tracking-tight text-ink/80 md:mt-6 md:text-xl md:leading-8">
              <strong className="font-bold text-ink">{SLOGAN}</strong> Kisukisu is a quiet teleprompter for online talks, workshops and meetings. Read your script right under your webcam while Meet, Zoom, Teams or WhatsApp show only your slides.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 md:mt-8">
              {pick ? (
                <button type="button" className="btn btn-primary" onClick={handleHeroDownload}>
                  <DownloadIcon className="h-5 w-5" />Download for {pick.name}
                </button>
              ) : (
                <a className="btn btn-primary" href="#download">
                  <DownloadIcon className="h-5 w-5" />Download Kisukisu
                </a>
              )}
              <a className="btn btn-ghost" href={asset("/app/index.html")}>
                Try in browser <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
              </a>
            </div>
            {dlNotice && (
              <motion.p
                initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="mt-3 rounded-xl border border-violet/25 bg-white/90 px-3.5 py-2 text-xs font-bold text-ink shadow-card backdrop-blur-sm"
              >
                {dlNotice}
              </motion.p>
            )}
            <p className="mt-3 text-xs text-ink/65 md:mt-4 md:text-sm">
              Free &amp; open source · No account, no tracking · <a className="font-bold underline hover:text-violet-deep" href="#download">All installers &amp; Mac/Linux</a>
            </p>
          </motion.div>

          {/* Mascot + live HUD badges */}
          <div className="relative mt-8 h-[300px] md:mt-0 md:h-[580px] md:flex-1">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.img
                src={asset("/img/logo.png")}
                alt="Kisukisu mascot: a speech bubble with a finger to its lips"
                className="w-[205px] cursor-pointer drop-shadow-2xl md:w-[440px]"
                animate={{ y: [-14, 14] }}
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ repeat: Infinity, repeatType: "mirror", duration: 3.2, ease: "easeInOut" }}
              />
            </div>
            <motion.div
              style={{ y }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="absolute left-0 top-2 cursor-default rounded-2xl bg-ink/95 px-3.5 py-2.5 text-white shadow-lift backdrop-blur-md transition-shadow hover:shadow-2xl md:left-4 md:top-6 md:px-5 md:py-4"
            >
              <div className="text-[11px] text-haze md:text-xs">Header while you talk</div>
              <div className="mt-0.5 text-sm font-bold tabular-nums md:mt-1 md:text-base">05:12 / 20:00 <span className="text-[#5BD6A0]">on pace</span></div>
            </motion.div>
            <motion.div
              style={{ y: yHalf }}
              whileHover={{ scale: 1.05, y: -3 }}
              className="absolute right-0 top-2 cursor-default rounded-xl bg-[#2C2253]/95 px-3 py-2 text-sm font-bold text-lilac shadow-lift backdrop-blur-md md:right-6 md:top-20 md:px-4 md:py-3 md:text-base"
            >
              ▸ Next slide
            </motion.div>
            <motion.div
              style={{ y }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="absolute bottom-16 right-0 hidden cursor-default items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lift backdrop-blur-md md:bottom-24 md:right-4 md:flex"
            >
              <span className="kbd">H</span>
              <span className="text-sm font-bold leading-tight">Privacy curtain<br /><span className="font-normal text-mist">hides every word</span></span>
            </motion.div>
            <motion.div
              style={{ y: yHalf }}
              whileHover={{ scale: 1.04, y: -3 }}
              className="absolute bottom-1 left-0 flex cursor-default items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-bold shadow-lift backdrop-blur-md md:bottom-10 md:left-2 md:px-4 md:py-2 md:text-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#2FB37C] md:h-2.5 md:w-2.5" /> Hidden from screen sharing
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
