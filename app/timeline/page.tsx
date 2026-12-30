import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { HomeFooter } from "@/components/HomeFooter";
import { MainNavbar } from "@/components/MainNavbar";
import { CustomerChart } from "@/components/timeline/CustomerChart";
import { YearSection } from "@/components/timeline/YearSection";
import { Button } from "@/components/ui/button";
import { SectionEdge } from "@/components/ui/section-edge";
import { SectionTitle } from "@/components/ui/section-title";
import { timeline } from "@/lib/timeline";

// Same display face as the homepage (app/page.tsx).
const mulish = Mulish({
  subsets: ["latin"],
  weight: ["200", "300", "600"],
  variable: "--font-mulish",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Timeline",
  description:
    "How Foxomy went from 24 customers in 2020 to 4,532 in 2026. Thank you for sticking with us.",
};

const [y2020, y2021, y2022, y2023, y2024, y2025, y2026] = timeline;

// Room for the uneven edge at the bottom of a band.
const bandClass =
  "home-container pt-[60px] pb-[calc(8vw+70px)] min-[860px]:pt-20 min-[860px]:pb-[calc(6.6vw+72px)]";

// Same shell as the homepage: see the comments in app/page.tsx.
export default function TimelinePage() {
  return (
    <>
      <div className="font-sans">
        <MainNavbar />
      </div>
      <div
        className={`${mulish.variable} home hide-global-footer relative flex min-h-screen flex-col overflow-x-clip bg-home-page font-verdana text-[14px]/[1.55] text-home-text subpixel-antialiased`}
      >
        <main className="flex grow flex-col">
          <section className="home-soil relative pt-[84px] pb-[calc(6.6vw+34px)]">
            <SectionEdge shape="a" className="fill-home-page" />
            {/* The first four bars are so short that the title fits over them.
                On phones it goes above the chart instead. */}
            <div className="home-container relative grid gap-y-8 pt-[34px]">
              <div className="min-[860px]:col-start-1 min-[860px]:row-start-1 min-[860px]:w-[calc(100%*4/7-20px)]">
                <h1 className="font-display text-[clamp(32px,3.6vw,52px)]/[1.12] font-extralight tracking-[-0.01em] text-balance text-white">
                  Thank you for sticking with us
                </h1>
                <p className="mt-4 max-w-[520px] text-[15px]/[1.65] text-pretty">
                  Foxomy had 24 customers at the end of 2020. Six years later,
                  it has 4,532. This is how we got here, including the parts
                  that went badly.
                </p>
              </div>
              <CustomerChart className="min-[860px]:col-start-1 min-[860px]:row-start-1 min-[860px]:pt-6" />
            </div>
          </section>

          <div className="relative">
            <div className={bandClass}>
              <YearSection year={y2020} scribble="services" />
              <YearSection year={y2021} scribble="locations" />
              <YearSection year={y2022} scribble="panel" />
            </div>
            <SectionEdge shape="b" className="fill-white" />
          </div>

          {/* Light from the year the growth starts */}
          <div className="home-light relative bg-white">
            <div className={bandClass}>
              <YearSection year={y2023} scribble="hardware" />
              <YearSection year={y2024} scribble="faq" />
            </div>
            <SectionEdge shape="c" className="fill-home-page" />
          </div>

          <div className="relative">
            <div className={bandClass}>
              <YearSection year={y2025} scribble="support" />
              <YearSection year={y2026} scribble="services" />
            </div>
            <SectionEdge shape="d" className="fill-white" />
          </div>

          <section className="home-light relative bg-white">
            <div className="home-container grid items-end gap-x-[60px] gap-y-[30px] pt-[52px] pb-2 min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,600px)] min-[860px]:pb-[calc(3.3vw-10px)]">
              <div className="min-[860px]:self-center">
                <SectionTitle
                  scribble="locations"
                  className="text-[clamp(28px,2.6vw,36px)]/[1.2] font-extralight"
                >
                  We&rsquo;re still here because of&nbsp;you
                </SectionTitle>
                <p className="max-w-[520px] text-[15px]/[1.65] text-pretty">
                  To everyone who bought a server when we were tiny, everyone
                  who stayed through the drama, and the friends who told Reddit
                  about us: thank you.
                </p>
              </div>
              {/* Stands on the uneven edge of the section below */}
              <Image
                src="/imgs/home/fox-jump.webp"
                alt="The Foxomy fox throwing its arms up beside a desk with a computer"
                width={1200}
                height={743}
                className="block w-full"
              />
            </div>
            <SectionEdge shape="e" className="fill-home-teal" />
          </section>

          <section className="bg-home-teal text-home-on-teal">
            <div className="home-container flex flex-wrap items-center justify-between gap-x-8 gap-y-3.5 pt-[22px] pb-3.5">
              <p className="font-display text-[23px]/[1.35] font-light text-pretty">
                See what we&rsquo;ve been building in the live demo.
              </p>
              <Button variant="ink" size="home" asChild>
                <Link href="/#panel">Try the panel</Link>
              </Button>
            </div>
          </section>
        </main>
        <HomeFooter />
      </div>
    </>
  );
}
