import { Mulish } from "next/font/google";
import { MainNavbar } from "@/components/MainNavbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ServerLocationsSection } from "@/components/ServerLocationsSection";
import { PanelDemoSection } from "@/components/PanelDemoSection";
import { PanelDemoProvider } from "@/components/home/PanelDemo";
import { WorldsSection } from "@/components/home/WorldsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import {
  EverythingElseSection,
  MinecraftSection,
  ServerToolsSection,
} from "@/components/home/PanelFeatureSections";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { SupportSection } from "@/components/SupportSection";
import { FAQSection } from "@/components/FAQSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { HomeFooter } from "@/components/HomeFooter";
import { SectionEdge } from "@/components/ui/section-edge";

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
        className={`${mulish.variable} home hide-global-footer relative flex min-h-screen flex-col overflow-x-clip bg-home-page font-verdana text-[14px]/[1.55] text-home-text subpixel-antialiased`}
      >
        <main className="flex grow flex-col">
          <HeroSection />
          <ServicesSection />
          <ServerLocationsSection />
          {/* The links in the feature sections open in the demo's window */}
          <PanelDemoProvider>
            <PanelDemoSection />
            <WorldsSection />
            <div className="home-light relative bg-white">
              <div className="home-container pt-[52px] pb-2 min-[860px]:pt-[50px] min-[860px]:pb-[calc(3.3vw-10px)]">
                <ProgramsSection />
                <MinecraftSection />
                <ServerToolsSection />
                <EverythingElseSection />
                {/* <ReviewsSection /> */}
                <FAQSection />
                <SupportSection />
              </div>
              <SectionEdge shape="e" className="fill-home-teal" />
            </div>
          </PanelDemoProvider>
          <GuaranteeSection />
        </main>
        <HomeFooter />
      </div>
    </>
  );
}
