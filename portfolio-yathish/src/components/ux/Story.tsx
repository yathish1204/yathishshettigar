import type { Study } from '@/lib/ux-study';
export const accent = 'font-semibold text-amber-800 dark:text-amber-400';
export const panel =
  'rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900';
function Fleet({ compact = false }) {
  return (
    <figure className="bg-gradient-to-br from-indigo-300 via-blue-200 to-indigo-500 p-3 sm:p-6 rounded-xl text-slate-900">
      <div className="overflow-hidden rounded-lg bg-white shadow-lg">
        <div className="flex flex-wrap justify-between gap-2 bg-[#192543] text-white px-4 py-3 text-sm">
          <b>Policy Evaluator</b>
          <span>FL-2048 · v3 → v4</span>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <b>Northline Freight</b>
            <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">
              3 items to review
            </span>
          </div>
          {['Van 07', 'Van 12', 'Van 13'].map((van, i) => (
            <div
              key={van}
              className="mt-3 border-t border-slate-200 pt-3 text-sm grid gap-2 sm:grid-cols-[1fr_2fr_1fr]"
            >
              <b>{van}</b>
              <span>
                {
                  [
                    'Local delivery → Long haul',
                    'On file → Missing',
                    'Absent → On file',
                  ][i]
                }
              </span>
              <span className="text-indigo-800 font-medium">
                {['Use changed', 'Verify removal', 'New vehicle'][i]}
              </span>
            </div>
          ))}
          {!compact && (
            <p className="mt-5 text-sm text-slate-600">
              10 other vehicles match the previous list.
            </p>
          )}
        </div>
      </div>
    </figure>
  );
}
export function Cover({
  item,
  compact = false,
}: {
  item: Pick<Study, 'slug' | 'cover'>;
  compact?: boolean;
}) {
  if (item.cover.image) {
    const image = (
      <img
        src={item.cover.image}
        alt={item.cover.alt}
        className="rounded-xl w-full h-auto"
      />
    );
    return compact || !item.cover.image.startsWith('/ux-studies/') ? (
      image
    ) : (
      <a
        className="block cursor-zoom-in"
        href={item.cover.image}
        target="_blank"
        rel="noreferrer"
        aria-label={'Open full image: ' + item.cover.alt}
      >
        {image}
      </a>
    );
  }
  if (item.slug === 'policy-evaluator') return <Fleet compact={compact} />;
  return null;
}
export function Story({ item }: { item: Study }) {
  return (
    <article className="mx-auto max-w-4xl py-8 sm:py-12 [overflow-wrap:anywhere]">
      <p className="text-gradient-accent font-mono text-xs uppercase tracking-wider font-bold">
        {item.category}
      </p>
      <h1 className="my-4 text-4xl sm:text-6xl font-bold tracking-tight text-balance">
        {item.title}
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.role}</p>
      <p className="my-7 max-w-3xl text-lg sm:text-xl leading-relaxed">
        {item.intro}
      </p>
      <Cover item={item} />
      {item.sections.map(({ heading, body, visual, before, after }, i) => (
        <section
          className="mx-auto max-w-3xl mt-12 border-t border-zinc-200 dark:border-zinc-800 pt-8"
          key={i}
        >
          <span className={accent + ' font-mono text-sm'}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h2 className="mt-2 mb-5 text-2xl sm:text-3xl font-bold tracking-tight">
            {heading}
          </h2>
          <p className="whitespace-pre-line leading-8 text-lg text-zinc-700 dark:text-zinc-300">
            {body}
          </p>
          {(before || after) && (
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {[before, after].map(
                (value, index) =>
                  value && (
                    <div className={panel + ' p-5'} key={index}>
                      <dt
                        className={
                          index ? accent : 'text-zinc-500 dark:text-zinc-400'
                        }
                      >
                        {index ? 'After' : 'Before'}
                      </dt>
                      <dd className="mt-2 font-semibold">{value}</dd>
                    </div>
                  ),
              )}
            </dl>
          )}
          {visual.image &&
            (visual.image.startsWith('/ux-studies/') ? (
              <a
                className="block cursor-zoom-in"
                href={visual.image}
                target="_blank"
                rel="noreferrer"
                aria-label={'Open full image: ' + visual.alt}
              >
                <img
                  className="mt-6 rounded-xl w-full"
                  loading="lazy"
                  src={visual.image}
                  alt={visual.alt}
                />
              </a>
            ) : (
              <img
                className="mt-6 rounded-xl w-full"
                loading="lazy"
                src={visual.image}
                alt={visual.alt}
              />
            ))}
        </section>
      ))}
    </article>
  );
}
