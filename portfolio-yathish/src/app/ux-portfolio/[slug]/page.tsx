import Link from 'next/link';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { study } from '@/services/ux-studies';
import { Story, accent } from '@/components/ux/Story';
export const dynamic = 'force-dynamic';
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
};
const load = cache(async (slug: string) => (await study(slug)) ?? notFound());
export async function generateMetadata({ params }: Props) {
  const item = await load((await params).slug);
  return { title: item.title, description: item.intro.slice(0, 160) };
}
export default async function Detail({ params, searchParams }: Props) {
  const item = await load((await params).slug);
  const page = Number((await searchParams).page);
  const href =
    '/ux-portfolio' +
    (Number.isInteger(page) && page > 1 ? '?page=' + page : '');
  return (
    <div className="max-w-4xl mx-auto px-5 py-8">
      <Link href={href} className={accent}>
        ← UX case studies
      </Link>
      <Story item={item} />
      <Link href={href} className={accent}>
        Explore more case studies →
      </Link>
    </div>
  );
}
