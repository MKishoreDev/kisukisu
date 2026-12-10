import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/Providers";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = localFont({ src: "../fonts/schibsted.woff2", variable: "--font-display", weight: "400 900", display: "swap" });
const body = localFont({
  src: [{ path: "../fonts/atkinson-400.woff2", weight: "400" }, { path: "../fonts/atkinson-700.woff2", weight: "700" }],
  variable: "--font-body", display: "swap",
});
const tamil = localFont({ src: "../fonts/tamil-700.woff2", variable: "--font-tamil", weight: "700", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Kisukisu (கிசுகிசு) — Your little secret. Private teleprompter for online talks",
  description: "Your little secret. A free, offline-first teleprompter for workshops, meetings and talks. Read your script under your webcam while your audience sees only your slides.",
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/manifest.webmanifest`,
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/favicon.png` },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kisukisu",
    title: "Kisukisu (கிசுகிசு) — Your little secret.",
    description: "Read your notes quietly under your webcam. Share only your slides. Free and open source for Windows, macOS, Linux and the web.",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/logo.png`],
  },
};
export const viewport: Viewport = { themeColor: "#F4F1FB", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${tamil.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
