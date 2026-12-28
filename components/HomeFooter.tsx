import Image from "next/image";
import Link from "next/link";
import { footerSections, socialLinks } from "@/config/navigation";

const linkClass = "text-[#C5CAD1] hover:text-white hover:underline";

/**
 * Footer for the homepage's v4 look. The homepage hides the global footer
 * from app/layout.tsx (class "hide-global-footer") and renders this instead.
 */
export function HomeFooter() {
  return (
    <footer className="home-edge-footer relative -mt-4 bg-home-deep pt-3.5 text-[12.5px]/[1.5] text-[#8D939B]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap gap-x-7 gap-y-[18px] px-5 py-6">
        <div className="flex-[1.4_1_220px]">
          <Link href="/" className="inline-flex items-center gap-2 text-white">
            <Image
              src="/logotail.svg"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 select-none"
            />
            <span className="font-display text-[18px]/[28px] font-semibold tracking-tight">
              Foxomy
            </span>
          </Link>
          <p className="mt-1">
            © {new Date().getFullYear()} Foxomy. All rights reserved.
          </p>
          {/* Icons at the size of the text beside them. The padding only
              widens the area that can be clicked or tapped. */}
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2">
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
          {/* Credit the Silk icons' licence asks for (they are in the panel
              section). The author's own page for them no longer loads, so
              this goes to his repository for the set. */}
          <p className="mt-2.5">
            
          </p>
        </div>

        {footerSections.map((section) => (
          <nav
            key={section.title}
            aria-label={section.title}
            className="flex-[1_1_150px]"
          >
            <strong className="mb-1 block font-display text-[14px]/[19.5px] font-semibold text-white">
              {section.title}
            </strong>
            {section.links.map((link) =>
              link.href.startsWith("http") ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block ${linkClass}`}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`block ${linkClass}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
        ))}
      </div>
    </footer>
  );
}
