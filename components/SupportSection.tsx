import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";

// The zero-price add-ons in lib/gameData.ts.
const freeWithServer = [
  {
    title: "Moving in",
    text: "We transfer your server from your old host.",
  },
  {
    title: "Setup",
    text: "We help you set up the server, mods and plugins.",
  },
  {
    title: "Website hosting",
    text: "Yours for as long as you keep the game server.",
  },
  {
    title: "Plugin development",
    text: "Best effort. Tell us what you want to build.",
  },
];

export function SupportSection() {
  return (
    <section
      id="support"
      className="mt-[84px] grid scroll-mt-24 items-end gap-x-[60px] gap-y-[30px] min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,600px)]"
    >
      <div className="pb-0 min-[860px]:pb-[60px]">
        <SectionTitle
          scribble="support"
          className="text-[clamp(28px,2.6vw,36px)]/[1.2] font-extralight"
        >
          We&rsquo;re here to help, not lecture.
        </SectionTitle>
        <p className="mb-5 text-[15px]">
          Support is open 24/7 through tickets and an emergency contact. These
          are free with a game server:
        </p>
        <ul className="grid gap-3.5">
          {freeWithServer.map((item) => (
            <li key={item.title} className="relative pl-7">
              <svg
                aria-hidden="true"
                width="17"
                height="15"
                viewBox="0 0 17 15"
                fill="none"
                stroke="#00A892"
                strokeWidth="2.6"
                className="absolute top-[5px] left-0"
              >
                <path d="M1.5 8 6 12.5 15.5 2" />
              </svg>
              <h3 className="font-display text-[16px] font-semibold text-home-ink">
                {item.title}
              </h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-7">
          <Button variant="teal" size="home" asChild>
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
      {/* Stands on the uneven edge of the section below */}
      <Image
        src="/imgs/home/fox-jump.webp"
        alt="The Foxomy fox throwing its arms up beside a desk with a computer"
        width={1200}
        height={743}
        className="block w-full"
      />
    </section>
  );
}
