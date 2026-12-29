import Link from "next/link";
import { getPostBySlug } from "@/lib/blogData";

interface NewsItem {
  title: string;
  /** Written out, as in blogData: "May 24, 2026". */
  date: string;
  href: string;
}

/** A blog post from lib/blogData.ts, optionally under a shorter title. */
function fromBlog(slug: string, title?: string): NewsItem {
  const post = getPostBySlug(slug);
  if (!post) throw new Error(`LatestNews: no blog post with slug "${slug}"`);
  return {
    title: title ?? post.title,
    date: post.date,
    href: `/blog/${post.slug}`,
  };
}

// Hand-picked, newest first. Add new posts here to show them on the homepage.
const news: NewsItem[] = [
  fromBlog("new-tutorial-videos", "New YouTube tutorial videos"),
  // Research is hidden for now: uncomment to bring the item back.
  // {
  //   title: "Research paper: Bero backup system",
  //   date: "January 10, 2026",
  //   href: "/research/bero?mode=light",
  // },
  fromBlog("how-foxomy-uses-mxroute", "How Foxomy uses MXRoute"),
];

/** "May 24, 2026" to "2026-05-24", without a timezone shift. */
function isoDate(date: string) {
  const d = new Date(date);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function LatestNews() {
  return (
    <div id="news">
      <h3 className="mt-1.5 font-display text-[17px] font-semibold text-home-ink">
        Latest news
      </h3>
      <ul className="mt-2.5 grid gap-3">
        {news.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-home-link underline hover:text-home-ink"
            >
              {item.title}
            </Link>
            <time dateTime={isoDate(item.date)} className="block">
              {item.date}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}
