import Image from "next/image";
import Link from "next/link";
import { LoopingClip } from "@/components/home/LoopingClip";
import { StatsSection } from "@/components/StatsSection";
import { SectionEdge } from "@/components/ui/section-edge";
import { SectionTitle } from "@/components/ui/section-title";

interface Service {
  title: string;
  text: string;
  /** Text on the teal tag over the picture. */
  price: string;
  picture: { src: string; alt: string; width: number; height: number };
  /** A short MP4 that plays over the picture, which is its first frame. */
  clip?: string;
  linkText: string;
  href: string;
  /** Seven of the twelve columns instead of five. */
  wide?: boolean;
}

const services: Service[] = [
  {
    title: "Minecraft servers",
    text: "Modpacks from Modrinth, CurseForge and Feed The Beast.",
    price: "from $1 / month",
    picture: {
      src: "/imgs/home/service-minecraft.webp",
      alt: "Minecraft characters walking out of a cave into a forest",
      width: 1400,
      height: 620,
    },
    linkText: "View plans",
    href: "/game",
    wide: true,
  },
  {
    title: "Game/app servers",
    text: "Palworld, Hytale, Discord bots and more.",
    price: "from $1 / month",
    picture: {
      src: "/imgs/blogs/new-tutorial-videos/20251104_225601.jpg",
      alt: "Someone playing on a PC with a lit keyboard",
      width: 1000,
      height: 620,
    },
    linkText: "View plans",
    href: "/game",
  },
  {
    title: "Website hosting",
    text: "cPanel, free SSL and daily offsite backups.",
    price: "from $2 / month",
    picture: {
      src: "/imgs/home/service-web.webp",
      alt: "Someone browsing website designs on a laptop",
      width: 1000,
      height: 620,
    },
    linkText: "View plans",
    href: "/web",
  },
  {
    title: "Other services",
    text: "Tell us what you need.",
    price: "custom pricing",
    picture: {
      src: "/imgs/home/service-cloud.webp",
      alt: "Rows of server cabinets in a data center",
      width: 1280,
      height: 720,
    },
    clip: "/imgs/home/service-cloud.mp4",
    linkText: "Contact us",
    href: "https://foxomy.com/billing/submitticket.php?step=2&deptid=2",
    wide: true,
  },
];

// The whole tile is the link, so a click anywhere on it works. Its last line
// still reads as a link, and lights up when the pointer is anywhere on the tile.
const tileClass =
  "home-tile-link home-cut-tile group relative flex h-full flex-col bg-home-box";

function ServiceTile({ service }: { service: Service }) {
  const tile = (
    <>
      <div className="relative overflow-hidden">
        <div className="relative h-[190px] transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none min-[860px]:h-[292px]">
          <Image
            src={service.picture.src}
            alt={service.picture.alt}
            width={service.picture.width}
            height={service.picture.height}
            className="block h-full w-full object-cover"
          />
          {service.clip && (
            <LoopingClip src={service.clip} className="object-cover" />
          )}
        </div>
        <span className="home-cut-tag absolute bottom-0 left-0 bg-home-teal pr-4 pl-5 font-display text-[15px]/[32px] font-semibold text-home-on-teal">
          {service.price}
        </span>
      </div>
      <div className="flex flex-1 flex-wrap items-baseline gap-x-5 gap-y-1 px-5 pt-4 pb-[22px]">
        <h3 className="basis-full font-display text-[20px]/[1.3] font-semibold text-home-ink">
          {service.title}
        </h3>
        <p className="flex-[1_1_200px]">{service.text}</p>
        <span className="text-home-link underline group-hover:text-home-ink">
          {service.linkText}
        </span>
      </div>
    </>
  );

  return service.href.startsWith("http") ? (
    <a
      href={service.href}
      target="_blank"
      rel="noopener noreferrer"
      className={tileClass}
    >
      {tile}
    </a>
  ) : (
    <Link href={service.href} className={tileClass}>
      {tile}
    </Link>
  );
}

export function ServicesSection() {
  return (
    // The carousel picture hangs over the padding at the top.
    <section id="plans" className="relative scroll-mt-4">
      <div className="home-container pt-[76px] pb-[calc(8vw+48px)] min-[860px]:pt-24 min-[860px]:pb-[calc(6.6vw+30px)]">
        <SectionTitle scribble="services">Our services</SectionTitle>
        <ul className="grid gap-[18px] min-[860px]:grid-cols-12">
          {services.map((service) => (
            <li
              key={service.title}
              className={
                service.wide
                  ? "min-[860px]:col-span-7"
                  : "min-[860px]:col-span-5"
              }
            >
              <ServiceTile service={service} />
            </li>
          ))}
        </ul>
        <StatsSection />
      </div>
      <SectionEdge shape="b" className="fill-home-deep" />
    </section>
  );
}
