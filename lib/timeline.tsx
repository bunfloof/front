import type { ReactNode } from "react";
import Link from "next/link";

// Everything the timeline page (/timeline) says about each year. The chart at
// the top of the page is drawn from the same customer counts.

export interface TimelineEntry {
  /** Shown above the text and marked on the line, for things with a date. */
  date?: { label: string; iso: string };
  text: ReactNode;
  /** Things someone said, listed under the text. */
  quotes?: string[];
}

export interface TimelinePerson {
  name: string;
  picture: string;
}

export interface TimelineYear {
  year: number;
  /** Customers at the end of the year. */
  customers: number;
  title: string;
  entries: TimelineEntry[];
  people?: TimelinePerson[];
  /** Screenshot under the text, leading to `href`. */
  picture?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Shape to crop to, from the top of the picture. */
    frame: string;
    href: string;
    linkText: string;
  };
}

const linkClass = "text-home-link underline hover:text-home-ink";
const discordPost = "/blog/foxomy-will-no-longer-have-a-discord-server";
const springRacksReview =
  "https://lowendtalk.com/discussion/208643/springracks-review-bad-experience-and-downtime";

export const timeline: TimelineYear[] = [
  {
    year: 2020,
    customers: 21,
    title: "A side hustle to pay the server bill",
    entries: [
      {
        date: { label: "September 2020", iso: "2020-09" },
        text: (
          <>
            Foxomy was founded by former server owners who were still in high
            school. We ran EquinoxMC, and Foxomy was our side hustle to pay off
            the dedicated server bill. We&rsquo;re incredibly thankful to David
            Tucker, who supported us.
          </>
        ),
      },
      {
        text: (
          <>
            Our first advertisment post went up on MC-Market (now BuiltByBit)
            and barely got any customers.
          </>
        ),
      },
    ],
  },
  {
    year: 2021,
    customers: 78,
    title: "Told we would never be successful",
    entries: [
      {
        date: { label: "February 2021", iso: "2021-02" },
        text: <>We started offering cPanel web hosting from StylenHost.</>,
      },
      {
        text: (
          <>
            A former manager on EquinoxMC wanted Foxomy gone, so they took away
            our only dedicated server. They spread false rumors about us and
            said we would never be successful. We were so small that it never
            really mattered.
          </>
        ),
      },
      {
        text: (
          <>
            Month after month, David Tucker helped us with the dedicated server
            bill. Thank you, David.
          </>
        ),
      },
    ],
  },
  {
    year: 2022,
    customers: 107,
    title: "A hard year for us, and a worse one for Bun",
    entries: [
      {
        text: (
          <>
            We gained 29 customers all year. Our growth was so slow that we
            thought about shutting down.
          </>
        ),
      },
      {
        text: (
          <>
            This was the same year thatBun was sexually assaulted as a freshman in
            college. That may seem out of place on a hosting company&rsquo;s
            timeline, but it matters to him, and the community who knows him at Foxomy, that his
            story is recognized.
          </>
        ),
      },
      {
        text: (
          <>
            The person who did it also manipulated him, to the point where it
            was like being brainwashed. Bun still remembers what they told him:
          </>
        ),
        // Word for word
        quotes: [
          "Your friends probably don’t even want you because you’re not white",
          "Please don’t talk to your old friends anymore. It’s ruining your life",
          "You don’t think reasonably, you are not being SMART, you are being STUPID, and people don’t wanna be friends with you",
          "You just lie yourself out of depression",
          "You are poisoned by the right wing",
        ],
      },
      {
        text: (
          <>
            The same person made serious allegations against him. They spread
            rumors about things Bun had told only them, and got him banned
            everywhere, including from the UCSC Furry Club. He was labeled a
            racist bigot who would never change. We think he was perfect the way
            he was.
          </>
        ),
      },
      {
        text: (
          <>
            That same year he met Cozmo, someone he could relate to. After
            everything that happened, Bun became an advocate for social justice.
          </>
        ),
      },
    ],
  },
  {
    year: 2023,
    customers: 183,
    title: "Our friends told Reddit about us",
    entries: [
      {
        text: (
          <>
            We used to be extremely afraid of touching Pterodactyl Panel. We
            didn&rsquo;t feel qualified, and if something broke, we didn&rsquo;t
            know enough to fix it. In 2023 we finally tried, and built things
            like a modpack installer.
          </>
        ),
      },
      {
        date: { label: "September 2023", iso: "2023-09" },
        text: (
          <>
            A couple of our friends started telling people on Reddit about
            Foxomy. Our growth took off from there.
          </>
        ),
      },
    ],
  },
  {
    year: 2024,
    customers: 2568,
    title: "Explosive growth, and all the drama",
    entries: [
      {
        text: (
          <>
            We went from 183 customers to 2,568 in one year. It was probably our
            most important year. A lot of people were suddenly looking at us,
            and not all of them were friendly.
          </>
        ),
      },
      {
        text: (
          <>
            Our Discord server made us look terrible. We didn&rsquo;t know how
            to moderate it, there were scams and impostors everywhere, and
            people who joined it judged all of Foxomy by it. That&rsquo;s not
            how you should judge a host. Some hosts put so much effort into a
            nice-looking Discord server while their actual service is bad. We
            cared more about the service, and our Discord server was chaos.
          </>
        ),
      },
      {
        text: (
          <>
            It also cost us. We asked a Minecraft subreddit to make us a
            verified host, and were turned down because of how our Discord
            server looked. SpringRacks and STEL Hosting were verified there.
            They already had what we didn&rsquo;t, and they still came after us,
            probably because they were jealous. We believe the harassment
            started in that group of verified hosts. Both companies have since
            shut down or been sold.
          </>
        ),
      },
      {
        date: { label: "May 2024", iso: "2024-05" },
        text: (
          <>
            Brandon Doan from SpringRacks started attacking us. The details are
            in{" "}
            <Link href={discordPost} className={linkClass}>
              our post about closing the Discord server
            </Link>
            .
          </>
        ),
      },
      {
        date: { label: "June 2024", iso: "2024-06" },
        text: (
          <>
            Dean Vo from STEL Hosting got us blacklisted from that same
            subreddit. Our customers weren&rsquo;t allowed to advertise their
            servers there anymore.
          </>
        ),
      },
      {
        text: (
          <>
            We were accused of being a bad host, of DDoSing other hosts, of
            pedophilia and of plenty more. The accusations were false, but there
            were so many that we didn&rsquo;t handle it well.
          </>
        ),
      },
      {
        text: (
          <>
            It reached Bun in real life, too. The harassers contacted his
            school, doxxed him and made accusations to try to get him suspended.
            They won, and he was suspended. By the time he graduated, he had 11
            student misconduct cases or reports. But he did graduate, and he was
            out of there.
          </>
        ),
      },
      {
        text: (
          <>
            Bun started his graduate studies somewhere else and found the love
            of his life. He&rsquo;s retired from the drama and the social
            justice work. All he wants now is a quiet life and a clean record.
          </>
        ),
      },
    ],
  },
  {
    year: 2025,
    customers: 3622,
    title: "Our own backups and a new panel",
    entries: [
      {
        text: (
          <>
            We built our own backup solution and a new panel. Its frontend
            replaced Pterodactyl Panel&rsquo;s, but underneath it was still
            Pterodactyl and yucky PHP.
          </>
        ),
      },
      {
        text: (
          <>
            The drama went into its second year. It was the same old Brandon
            from SpringRacks, and a few others, bullying us with the same
            tactics.
          </>
        ),
      },
      {
        date: { label: "August 2025", iso: "2025-08" },
        text: (
          <>
            A former SpringRacks customer{" "}
            <a
              href={springRacksReview}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              reviewed them on LowEndTalk
            </a>
            . One line shows why a Discord server tells you so little about a
            host:
          </>
        ),
        // Word for word
        quotes: [
          "Ironically, their discord server is more reliable than their website and hosting service itself.",
        ],
      },
    ],
  },
  {
    year: 2026,
    customers: 4532,
    title: "PHP has been replaced with Rust",
    entries: [
      {
        date: { label: "June 2026", iso: "2026-06" },
        text: (
          <>
            We{" "}
            <Link href={discordPost} className={linkClass}>
              shut down our Discord server
            </Link>
            , because we would rather put that time into our service. You can
            still reach us for support on Discord through direct messages and
            friend requests.
          </>
        ),
      },
      {
        text: (
          <>
            The drama finally died, and you can probably guess why. In the end
            it may even have been worth it: all that attention brought us a lot
            of customers.
          </>
        ),
      },
      {
        text: (
          <>
            Meanwhile, our panel had gone stale, much like Pterodactyl Panel
            itself after Dane Everitt left it to Matthew Penner. It was getting
            hard to maintain, we didn&rsquo;t enjoy working with PHP, and we had
            basically been neglecting it.
          </>
        ),
      },
      {
        date: { label: "November 2026", iso: "2026-11" },
        text: (
          <>
            So we got rid of Pterodactyl Panel completely. None of its code is
            left, and to prove it, we uninstalled PHP, which Pterodactyl
            can&rsquo;t run without. The backend now runs on Rust, our favorite
            language.
          </>
        ),
      },
      {
        date: { label: "December 2026", iso: "2026-12" },
        text: (
          <>
            We spent the whole month adding features to the panel. Working in
            Rust is extremely enjoyable, and we&rsquo;re back on track!
          </>
        ),
      },
    ],
    picture: {
      src: "/imgs/home/panel-ampere.webp",
      alt: "The Foxomy panel showing two running servers",
      width: 1600,
      height: 900,
      frame: "1600 / 806",
      href: "/#panel",
      linkText: "Try the live demo",
    },
  },
];
