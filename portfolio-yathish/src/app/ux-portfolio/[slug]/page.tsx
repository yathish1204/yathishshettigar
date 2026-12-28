import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { cards, catalog, study } from "@/services/ux-studies";
import { Story, accent, panel } from "@/components/ux/Story";
import { RelatedStudies } from "@/components/ux/RelatedStudies";
export const dynamic = "force-dynamic";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
};
const load = cache(async (slug: string) => (await study(slug)) ?? notFound());
const studyHref = (slug: string, index: number) => {
  const targetPage = Math.floor(index / 8) + 1;
  return `/ux-portfolio/${slug}${targetPage > 1 ? `?page=${targetPage}` : ""}`;
};
export async function generateMetadata({ params }: Props) {
  const item = await load((await params).slug);
  return { title: item.title, description: item.intro.slice(0, 160) };
}
export default async function Detail({ params, searchParams }: Props) {
  const slug = (await params).slug;
  const [item, list] = await Promise.all([load(slug), catalog()]);
  const page = Number((await searchParams).page);
  const currentIndex = list.findIndex((entry) => entry.slug === item.slug);
  const fallbackPage = currentIndex >= 0 ? Math.floor(currentIndex / 8) + 1 : 1;
  const backPage = Number.isInteger(page) && page > 1 ? page : fallbackPage;
  const href = "/ux-portfolio" + (backPage > 1 ? "?page=" + backPage : "");

  const prevIndex =
    currentIndex >= 0 && list.length > 1
      ? list.length > 2
        ? (currentIndex - 1 + list.length) % list.length
        : currentIndex > 0
          ? currentIndex - 1
          : -1
      : -1;
  const nextIndex =
    currentIndex >= 0 && list.length > 1
      ? list.length > 2
        ? (currentIndex + 1) % list.length
        : currentIndex < list.length - 1
          ? currentIndex + 1
          : -1
      : -1;

  const prev =
    prevIndex >= 0
      ? {
          title: list[prevIndex].title,
          href: studyHref(list[prevIndex].slug, prevIndex),
        }
      : null;
  const next =
    nextIndex >= 0
      ? {
          title: list[nextIndex].title,
          href: studyHref(list[nextIndex].slug, nextIndex),
        }
      : null;

  const relatedCount =
    currentIndex >= 0 ? Math.min(8, Math.max(0, list.length - 1)) : 0;
  const relatedTargets = Array.from({ length: relatedCount }, (_, offset) => {
    const idx = (currentIndex + 1 + offset) % list.length;
    return { entry: list[idx], idx };
  });
  const relatedDocs = await cards(
    relatedTargets.map(({ entry }) => entry.slug),
  );
  const relatedBySlug = new Map(
    relatedDocs
      .filter((doc): doc is NonNullable<typeof doc> => Boolean(doc))
      .map((doc) => [doc.slug, doc]),
  );
  const relatedItems = relatedTargets.flatMap(({ entry, idx }) => {
    const doc = relatedBySlug.get(entry.slug);
    if (!doc) return [];
    return [
      {
        slug: doc.slug,
        title: doc.title,
        category: doc.category,
        href: studyHref(doc.slug, idx),
        coverImage: doc.cover.image,
        coverAlt: doc.cover.alt || doc.title,
      },
    ];
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href={href} className={accent}>
        ← UX case studies
      </Link>
      <Story item={item} />

      {(prev || next) && (
        <nav
          aria-label="Case study navigation"
          className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-8 grid grid-cols-2 gap-3 lg:gap-4"
        >
          {prev && (
            <Link
              href={prev.href}
              aria-label={`Previous case study: ${prev.title}`}
              className={
                panel +
                " group flex flex-col justify-center lg:justify-start items-start text-left gap-1.5 px-4 py-3.5 lg:p-5 min-w-0 [overflow-wrap:anywhere] hover:border-amber-500 transition-colors"
              }
            >
              <span
                className={
                  accent + " text-xs font-mono uppercase tracking-wider"
                }
              >
                ← Previous
              </span>
              <span className="hidden lg:block font-semibold text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">
                {prev.title}
              </span>
            </Link>
          )}
          {next && (
            <Link
              href={next.href}
              aria-label={`Next case study: ${next.title}`}
              className={
                panel +
                " group flex flex-col justify-center lg:justify-start items-end text-right gap-1.5 px-4 py-3.5 lg:p-5 min-w-0 [overflow-wrap:anywhere] hover:border-amber-500 transition-colors" +
                (!prev ? " col-start-2" : "")
              }
            >
              <span
                className={
                  accent + " text-xs font-mono uppercase tracking-wider"
                }
              >
                Next →
              </span>
              <span className="hidden lg:block font-semibold text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      {relatedItems.length > 0 ? (
        <RelatedStudies
          key={item.slug}
          items={relatedItems}
          exploreHref={href}
        />
      ) : (
        <Link href={href} className={accent}>
          Explore more case studies →
        </Link>
      )}
    </div>
  );
}
