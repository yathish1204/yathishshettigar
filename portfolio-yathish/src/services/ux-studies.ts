import { connectToDatabase } from '@/lib/mongodb';
import type { Study } from '@/lib/ux-study';
import { builtInStudies } from '@/content/ux-studies';

type RecordDoc = Study & { _id: string };
export async function studies() {
  const db = await connectToDatabase();
  if (!db) throw Error('Database unavailable');
  return db.connection.collection<RecordDoc>('ux_studies');
}
// A stored draft supersedes the bundled study, including on public pages.
export async function study(slug: string, admin = false) {
  const saved = process.env.MONGODB_URI
    ? await (await studies()).findOne({ _id: slug })
    : null;
  const item = saved ?? builtInStudies.get(slug);
  if (!item || (!admin && item.status !== 'published')) return null;
  const { _id, ...data } = { _id: slug, ...item };
  return data;
}
export async function catalog(admin = false) {
  const rows = process.env.MONGODB_URI
    ? await (
        await studies()
      )
        .find(
          {},
          {
            projection: {
              _id: 0,
              slug: 1,
              title: 1,
              category: 1,
              status: 1,
              order: 1,
            },
          },
        )
        .toArray()
    : [];
  const items = rows.map(({ slug, title, category, status, order }) => ({
    slug,
    title,
    category,
    status,
    order,
  }));
  const overrides = new Set(items.map((i) => i.slug));
  for (const {
    slug,
    title,
    category,
    status,
    order,
  } of builtInStudies.values()) {
    if (!overrides.has(slug))
      items.push({ slug, title, category, status, order });
  }
  return items
    .filter((i) => admin || i.status === 'published')
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

// Only load cover images for the requested page, never the chapter uploads.
export async function cards(slugs: string[]) {
  if (!slugs.length) return [];
  const rows = process.env.MONGODB_URI
    ? await (
        await studies()
      )
        .find({ _id: { $in: slugs } }, { projection: { sections: 0, _id: 0 } })
        .toArray()
    : [];
  const bySlug = new Map<string, Omit<Study, 'sections'>>(builtInStudies);
  for (const row of rows) bySlug.set(row.slug, row);
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((item) => item?.status === 'published');
}
