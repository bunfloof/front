import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";

interface Service {
  title: string;
  /** Text on the teal tag over the picture. */
  price: string;
  /** Picture over the title; "size" is its height inside the picture area. */
  art: { src: string; width: number; height: number; size: string };
  linkText: string;
  href: string;
}

const services: Service[] = [
  {
    title: "Minecraft servers",
    price: "from $1 / month",
    art: { src: "/minecraftgrass.png", width: 256, height: 256, size: "h-[70%]" },
    linkText: "View plans",
    href: "/game",
  },
  {
    title: "Game/app servers",
    price: "from $1 / month",
    art: { src: "/discordbot.png", width: 1000, height: 1000, size: "h-[70%]" },
    linkText: "View plans",
    href: "/game",
  },
  {
    title: "Website hosting",
    price: "from $2 / month",
    art: { src: "/web.png", width: 549, height: 547, size: "h-[62%]" },
    linkText: "View plans",
    href: "/web",
  },
  {
    title: "Private cloud",
    price: "custom pricing",
    art: { src: "/cloud.png", width: 1500, height: 1500, size: "h-[78%]" },
    linkText: "Contact us",
    href: "https://foxomy.com/billing/submitticket.php?step=2&deptid=2",
  },
];

// The whole tile is the link, so a click anywhere on it works. Its last line
// still reads as a link, and lights up when the pointer is anywhere on the tile.
const tileClass = "home-tile-link group relative block h-full";
const linkClass = "text-home-link underline group-hover:text-home-ink";

function ServiceTile({ service }: { service: Service }) {
  const tile = (
    <>
      <div className="relative flex aspect-[16/10] items-center justify-center bg-home-slot">
        {/* Decorative: the title right below names the service */}
        <Image
          src={service.art.src}
          alt=""
          width={service.art.width}
          height={service.art.height}
          className={`${service.art.size} w-auto`}
        />
        <span className="absolute bottom-0 left-0 home-cut-tag bg-home-teal pt-1 pr-[13px] pb-[5px] pl-2.5 font-display text-[13px]/[18px] font-semibold text-home-on-teal">
          {service.price}
        </span>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3 pt-2.5 pb-3 text-[12.5px]">
        <h3 className="font-display text-[15px]/[1.3] font-semibold text-home-ink">
          {service.title}
        </h3>
        <span className={linkClass}>{service.linkText}</span>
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
    // No background of its own: the carousel picture hangs over this padding.
    <section
      id="plans"
      className="mx-auto w-full max-w-[1120px] scroll-mt-16 px-5 pt-[30px]"
    >
      <SectionTitle scribble="services">Our services</SectionTitle>
      <ul className="home-drop grid grid-cols-1 gap-[18px] min-[480px]:grid-cols-2 min-[900px]:grid-cols-4">
        {services.map((service, i) => (
          <li
            key={service.title}
            className={`home-cut-tile-${i + 1} bg-home-box [--home-slot:#34373C]`}
          >
            <ServiceTile service={service} />
          </li>
        ))}
      </ul>
    </section>
  );
}
