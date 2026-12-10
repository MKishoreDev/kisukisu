import Link from "next/link";
import { SLOGAN, TAMIL_NAME, asset } from "@/lib/site";

export default function NotFound() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center"
      style={{ background: "radial-gradient(ellipse 140% 90% at bottom left, #8055E833, #F4F1FB 70%)" }}
    >
      <div className="mx-auto max-w-lg rounded-3xl border border-white bg-white/90 p-8 shadow-lift backdrop-blur-md md:p-10">
        <img
          src={asset("/img/logo-192.png")}
          alt="Kisukisu logo"
          width={72}
          height={72}
          className="mx-auto mb-4 h-16 w-16"
        />
        <div className="tag">
          <span className="font-tamil text-violet">{TAMIL_NAME}</span>
          <span>·</span>
          <span>404 · {SLOGAN}</span>
        </div>
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
          This page stayed a little too secret.
        </h1>
        <p className="mt-3 text-base leading-7 text-mist">
          We couldn&apos;t find the link you followed. Head back to Kisukisu home, launch the browser teleprompter, or jump straight to downloads.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <a href={asset("/app/index.html")} className="btn btn-ghost">
            Open web app
          </a>
          <Link href="/#download" className="btn btn-text">
            Download v1.1.0
          </Link>
        </div>
      </div>
    </main>
  );
}
