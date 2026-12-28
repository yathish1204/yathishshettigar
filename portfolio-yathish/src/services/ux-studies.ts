import { connectToDatabase } from '@/lib/mongodb';
import { blankPicture, Study } from '@/lib/ux-study';

const starter: Study = {
  slug: 'policy-evaluator',
  title: 'Both lists had 12 vehicles. So what changed?',
  category: 'Commercial auto insurance · Independent concept',
  role: 'Product design · Policy Evaluator Dashboard',
  status: 'published',
  order: 1,
  cover: blankPicture,
  intro:
    'Imagine you’ve just finished checking a fleet renewal. The broker emails a new list. It still says 12 vehicles. I wanted to find out how much of that review you’d really have to do again.',
  sections: [
    {
      heading: 'I started with the green tick.',
      body: 'At 9:48, someone checks the last van. At 10:14, the broker sends a revised spreadsheet. I kept thinking about the person who opens the file after lunch. They see “12 of 12 checked” and move on. Fair enough. How would they know the list had changed?\n\nI wanted to keep the work they’d already done. So I put the file version beside the tick. “Reviewed · v3” still makes sense when version 4 lands.',
      visual: blankPicture,
      before: '09:48 · Version 3 · 12 of 12 checked',
      after: '10:14 · Version 4 · 3 changes to review',
    },
    {
      heading: 'Would I ask someone to check all 12 again?',
      body: 'One van had dropped off the list, another had been added and a third had changed use. If I kept the old tick, it would cover a van nobody had checked. Clearing every tick would send someone back through ten identical records.\n\nI chose to flag the three differences. That only works if I can match each vehicle by its identification number. If two rows share a number, I’d ask the reviewer to check the originals before carrying anything over.',
      visual: blankPicture,
    },
    {
      heading: 'Why was Van 07 listed as long haul?',
      body: 'Maybe the driver changed routes. Maybe someone corrected a typo. The spreadsheet couldn’t tell me. An earlier note said “local deliveries only”, so I kept that note beside the new entry.\n\nVan 07 also moved from row 8 to row 11. I linked each value to its original row. On a phone I stacked the values so you can still read both without swiping across a table.',
      visual: blankPicture,
      before: 'Row 8 · Local delivery',
      after: 'Row 11 · Long haul',
    },
    {
      heading: 'What if I picked this up tomorrow?',
      body: 'If all I saw was “Pending”, I’d probably ask a colleague whether anyone had emailed the broker. I wanted to see the question, when it went out and who was following up.\n\nOne detail I’d check with engineering is what happens if the connection drops after someone clicks Send. I’d keep the draft and check whether the message went through before offering a retry.',
      visual: blankPicture,
      before: 'Pending',
      after:
        '10:22 · Asked broker to confirm Van 07’s use. Renewal team to follow up.',
    },
    {
      heading: 'I’d leave one detail out of the test.',
      body: 'I wouldn’t tell anyone how many changes to look for. I’d give an underwriter both files and ask them to prepare the renewal for a colleague. Did they spot the missing van? Could their colleague pick up the open question without a call?\n\nI used a fictional fleet for this concept. I haven’t tested these screens with underwriters yet.',
      visual: blankPicture,
    },
  ],
};
type RecordDoc = Study & { _id: string };
export async function studies() {
  const db = await connectToDatabase();
  if (!db) throw Error('Database unavailable');
  return db.connection.collection<RecordDoc>('ux_studies');
}
// A stored draft supersedes the bundled example, including on public pages.
export async function study(slug: string, admin = false) {
  const saved = process.env.MONGODB_URI
    ? await (await studies()).findOne({ _id: slug })
    : null;
  const item = saved || (slug === starter.slug ? starter : null);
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
  if (!items.some((i) => i.slug === starter.slug)) {
    const { slug, title, category, status, order } = starter;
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
  const bySlug = new Map<string, Omit<Study, 'sections'>>([
    [starter.slug, starter],
  ]);
  for (const row of rows) bySlug.set(row.slug, row);
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((item) => item?.status === 'published');
}
