import type { Metadata } from "next";
import { DemoRedirect } from "./DemoRedirect";

// foxomy.com/demo is a link made for sharing. It carries its own preview
// (picture, title and text) and then sends the visitor to the demo section of
// the homepage.
//
// It has to be a real page. Discord and other apps read the preview from the
// address that was shared and do not run scripts, so they stay here and read
// the tags below. A server redirect would hand them the homepage's preview.
const TARGET = "/#panel";

const TITLE = "Foxomy Panel Demo";
const DESCRIPTION =
  "Try the Foxomy game panel right in your browser. It is the real panel with a real server behind it, already logged in: no sign-up, just click around.";
const IMAGE = {
  url: "https://foxomy.com/imgs/horizon-client_pf8WSeMDQ6.png",
  width: 1319,
  height: 852,
  alt: "The Foxomy panel demo, showing the console of a running Minecraft server",
};

// The owner wants this preview to name only Foxomy and the demo, with none of
// the site-wide tagline. Setting openGraph and twitter here replaces the
// layout's versions whole (Next.js does not merge them field by field), so
// nothing of the site-wide preview carries over.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://foxomy.com/demo",
    siteName: "Foxomy",
    locale: "en_US",
    type: "website",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function DemoPage() {
  return (
    <main className="hide-global-footer flex min-h-screen items-center justify-center bg-home-page px-5 font-sans text-[15px] text-[#c5cad1]">
      {/* Runs while the browser is still reading the page, so the visitor is
          on their way before anything here is drawn. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(TARGET)})`,
        }}
      />
      <DemoRedirect to={TARGET} />
      {/* Only seen with scripts turned off. */}
      <p>
        <a href={TARGET} className="text-[#7ac2eb] underline hover:text-white">
          Open the Foxomy panel demo
        </a>
      </p>
    </main>
  );
}
