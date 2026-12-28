import { Mulish } from "next/font/google";
import { MainNavbar } from "@/components/MainNavbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StatsSection } from "@/components/StatsSection";
import { ServerLocationsSection } from "@/components/ServerLocationsSection";
import { PanelDemoSection } from "@/components/PanelDemoSection";
import { SupportSection } from "@/components/SupportSection";
import { FAQSection } from "@/components/FAQSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { HomeFooter } from "@/components/HomeFooter";

// Display face for the thin headings; small text stays in the Verdana stack.
const mulish = Mulish({
  subsets: ["latin"],
  weight: ["200", "300", "600"],
  variable: "--font-mulish",
  display: "swap",
});

// The "home" class carries the homepage palette (see globals.css) and
// "hide-global-footer" swaps the layout's footer for HomeFooter.
export default function Home() {
  return (
    <>
      {/* The site's navbar, wrapped as on every other page so it looks the
          same here: it stays outside the homepage's own type and palette. */}
      <div className="font-sans">
        <MainNavbar />
      </div>
      <div
        className={`${mulish.variable} home hide-global-footer flex min-h-screen flex-col bg-home-page font-verdana text-[14px]/[1.5] text-home-text subpixel-antialiased`}
      >
        <main className="flex grow flex-col">
          <HeroSection />
          <ServicesSection />
          <StatsSection />
          <ServerLocationsSection />
          <PanelDemoSection />
          <SupportSection />
          <FAQSection />
          <GuaranteeSection />
        </main>
        <HomeFooter />
      </div>
    </>
  );
}
