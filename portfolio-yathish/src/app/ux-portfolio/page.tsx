import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { catalog, cards } from '@/services/ux-studies';
import { Cover, accent, panel } from '@/components/ux/Story';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'UX case studies',
  description:
    'How I approach product design decisions, from the first question to the details I’d test.',
};
export default async function Portfolio({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const list = await catalog();
  const pages = Math.ceil(list.length / 8);
  const page = Math.max(
    1,
    Math.min(pages, Math.floor(Number((await searchParams).page) || 1)),
  );
  const items = await cards(
    list.slice((page - 1) * 8, page * 8).map((i) => i.slug),
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="UX case studies"
        eyebrow="Product design"
        backHref="/projects"
        backTooltip="Back to projects"
      />
      {!list.length && <p>New case studies coming soon.</p>}
      <div className="grid lg:grid-cols-2 gap-7">
        {items.map(
          (item) =>
            item && (
              <Link
                key={item.slug}
                href={
                  '/ux-portfolio/' +
                  item.slug +
                  (page > 1 ? '?page=' + page : '')
                }
                className={
                  panel +
                  ' flex flex-col p-5 gap-4 min-w-0 [overflow-wrap:anywhere] hover:border-amber-500'
                }
              >
                <Cover item={item} compact />
                <span className="text-xs font-mono uppercase text-gradient-accent font-bold">
                  {item.category}
                </span>
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="line-clamp-4">{item.intro}</p>
                <span className={accent + ' mt-auto'}>
                  Explore case study →
                </span>
              </Link>
            ),
        )}
      </div>
      {pages > 1 && (
        <nav
          aria-label="Case study pages"
          className="flex flex-wrap justify-center gap-2 mt-10"
        >
          {Array.from({ length: pages }, (_, i) => (
            <Link
              key={i}
              className={
                'px-4 py-2 rounded-lg ' +
                (page === i + 1 ? 'bg-amber-400 text-black' : panel)
              }
              aria-current={page === i + 1 ? 'page' : undefined}
              href={'/ux-portfolio?page=' + (i + 1)}
            >
              {i + 1}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
