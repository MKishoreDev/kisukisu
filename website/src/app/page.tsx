import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { AppTicker } from "@/sections/AppTicker";
import { ProductShowcase } from "@/sections/ProductShowcase";
import { Story } from "@/sections/Story";
import { Features } from "@/sections/Features";
import { ThemesPreview } from "@/sections/ThemesPreview";
import { MeetingGuide } from "@/sections/MeetingGuide";
import { UseCases } from "@/sections/UseCases";
import { Download } from "@/sections/Download";
import { FAQ } from "@/sections/FAQ";
import { CallToAction } from "@/sections/CallToAction";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AppTicker />
        <ProductShowcase />
        <Story />
        <Features />
        <ThemesPreview />
        <MeetingGuide />
        <UseCases />
        <Download />
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
