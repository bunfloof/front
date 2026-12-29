import Link from "next/link";
import { SectionEdge } from "@/components/ui/section-edge";
import { footerSections, socialLinks } from "@/config/navigation";

const titleClass =
  "mb-1 block font-display text-[15px] font-semibold text-white";
const linkClass = "block text-[#C5CAD1] hover:text-white hover:underline";

/**
 * Footer for the homepage. The homepage hides the global footer from
 * app/layout.tsx (class "hide-global-footer") and renders this instead.
 */
export function HomeFooter() {
  return (
    <footer className="home-soil relative pt-[calc(6.6vw+40px)] pb-11 text-[14px]/[28px]">
      <div aria-hidden className="absolute inset-0 bg-[#17191D]/50" />
      <SectionEdge shape="top" className="fill-home-teal" />
      <div className="home-container relative grid grid-cols-2 gap-7 min-[860px]:grid-cols-5">
        {footerSections.map((section) => (
          <nav key={section.title} aria-label={section.title}>
            <strong className={titleClass}>{section.title}</strong>
            {section.links.map((link) =>
              link.href.startsWith("http") ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              )
            )}
          </nav>
        ))}
        <div>
          <strong className={titleClass}>Find us</strong>
          {/* Icons at the size of the text beside them. The padding only
              widens the area that can be clicked or tapped. */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1.5">
            {socialLinks
              .filter((social) => !social.disabled)
              .map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="-m-1.5 p-1.5 text-[#C5CAD1] hover:text-white [&>svg]:size-[1em]"
                >
                  {social.icon}
                </a>
              ))}
          </div>
        </div>
      </div>
      <p className="home-container relative mt-[34px] leading-[1.6] text-[#A3A9B1]">
        © {new Date().getFullYear()} Foxomy. All rights reserved. Panel icons:{" "}
        <a
          href="https://github.com/markjames/famfamfam-silk-icons"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white hover:underline"
        >
          Silk, by Mark James
        </a>
        . Not an official Minecraft product. Not approved by or associated with
        Mojang or Microsoft. Other names belong to their owners.
      </p>
    </footer>
  );
}
