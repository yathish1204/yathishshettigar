import { catalog, study } from '@/services/ux-studies';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blankStudy } from '@/lib/ux-study';
import Editor from '@/components/ux/Editor';
import { accent, panel } from '@/components/ux/Story';
export const dynamic = 'force-dynamic';
export default async function Manage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; create?: string; saved?: string }>;
}) {
  const { edit, create, saved } = await searchParams;
  if (edit || create)
    return (
      <Editor
        initial={edit ? ((await study(edit, true)) ?? notFound()) : blankStudy}
        create={!edit}
      />
    );
  const items = await catalog(true);
  return (
    <div className="space-y-4 py-10">
      <h1 className="text-3xl font-bold">UX case studies</h1>
      <div className="flex flex-wrap gap-6">
        <Link className={accent} href="?create=1">
          + New case study
        </Link>
        <Link href="/ux-portfolio">View portfolio →</Link>
      </div>
      {saved && <p role="status">Saved changes to {saved}.</p>}
      {items.map((i) => (
        <Link
          key={i.slug}
          href={'?edit=' + i.slug}
          className={
            panel +
            ' flex flex-wrap justify-between gap-3 p-5 [overflow-wrap:anywhere]'
          }
        >
          <b>{i.title}</b>
          <span className={accent}>{i.status} · Edit →</span>
        </Link>
      ))}
    </div>
  );
}
