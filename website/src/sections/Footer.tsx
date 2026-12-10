import { GITHUB, SLOGAN, TAMIL_NAME, VERSION, asset } from "@/lib/site";

export const Footer = () => (
  <footer className="bg-ink py-10 text-center text-sm text-haze md:py-14">
    <div className="container flex flex-col items-center gap-5 md:gap-6">
      <a href="#" className="group flex items-center gap-2 font-display text-2xl font-extrabold text-white">
        <img src={asset("/img/logo-192.png")} alt="" width={36} height={36} className="transition-transform duration-200 group-hover:scale-105" />
        <span>kisukisu<span className="text-violet-hi">.</span></span>
      </a>
      <p>
        <span className="font-tamil text-base text-white">{TAMIL_NAME}</span> · <strong className="text-lilac">{SLOGAN}</strong> Tamil for a whisper.
      </p>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2.5 md:gap-6">
        <a href="#story" className="transition-colors hover:text-white">Story</a>
        <a href="#features" className="transition-colors hover:text-white">Features</a>
        <a href="#themes" className="transition-colors hover:text-white">Themes</a>
        <a href="#apps" className="transition-colors hover:text-white">Meeting apps</a>
        <a href="#download" className="transition-colors hover:text-white">Download</a>
        <a href={asset("/app/index.html")} className="transition-colors hover:text-white">Web version</a>
        <a href="#faq" className="transition-colors hover:text-white">FAQ</a>
        <a href={`${GITHUB}/blob/main/docs/INSTALL.md`} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">Install help</a>
        <a href={`${GITHUB}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">Security</a>
      </nav>
      <p className="text-white/55">Version {VERSION} · MIT licence · © 2026 Kishore M</p>
    </div>
  </footer>
);
