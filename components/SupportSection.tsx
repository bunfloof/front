import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";

const points = [
  { title: "24/7 support", text: "Tickets and an emergency contact" },
  { title: "Personal contact", text: "A dedicated contact on Discord" },
  { title: "Project support", text: "From idea to completion" },
];

export function SupportSection() {
  return (
    <section className="home-edge-support relative -mt-4 bg-home-page pt-3.5">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-x-12 gap-y-6 px-5 pt-10 pb-[58px] min-[768px]:grid-cols-[230px_minmax(0,1fr)]">
        <div className="home-cut-mascot flex aspect-square w-full max-w-[230px] items-center justify-center bg-home-slot">
          <Image
            src="/PALLEDICOCCODRILLoNEfoxomy.png"
            alt="The Foxomy fox mascot jumping beside a desk with a computer"
            width={1920}
            height={1080}
            className="h-auto w-full"
          />
        </div>
        <div>
          <SectionTitle
            scribble="support"
            className="mb-7 text-[30px]/[1.2] font-extralight sm:text-[36px]/[1.2]"
          >
            We&apos;re here to help, not lecture.
          </SectionTitle>
          <ul className="grid max-w-[760px] grid-cols-1 gap-x-7 gap-y-5 min-[640px]:grid-cols-3">
            {points.map((point) => (
              <li key={point.title}>
                <h3 className="font-display text-[15px]/[1.3] font-semibold text-home-ink">
                  {point.title}
                </h3>
                <p className="mt-[3px] text-[12.5px] text-home-muted">
                  {point.text}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-[22px]">
            <Button variant="teal" size="compact" asChild>
              <a
                href="https://foxomy.com/billing/submitticket.php?step=2&deptid=2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open a ticket
              </a>
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}
