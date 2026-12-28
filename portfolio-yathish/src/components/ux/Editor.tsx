'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { blankChapter, Study, studySchema } from '@/lib/ux-study';
import { Story, panel, accent } from './Story';
const input =
  'block w-full my-2 p-3 rounded-lg border border-zinc-400 dark:border-zinc-600 bg-white dark:bg-zinc-950 font-normal';
function Picture({
  value,
  change,
}: {
  value: Study['cover'];
  change: (v: Study['cover']) => void;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="space-y-2">
      <label>
        Image URL
        <input
          className={input}
          type="url"
          value={
            value.image.startsWith('data:') ||
            value.image.startsWith('/ux-studies/')
              ? ''
              : value.image
          }
          placeholder="https://"
          onChange={(e) => change({ ...value, image: e.target.value })}
        />
      </label>
      <label>
        Or upload a PNG, WebP or JPEG (up to 2 MB)
        <input
          className="block max-w-full py-2"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          disabled={busy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            if (
              file.size > 2000000 ||
              !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)
            )
              return alert('Choose a PNG, WebP or JPEG under 2 MB.');
            const reader = new FileReader();
            setBusy(true);
            reader.onload = () =>
              change({ ...value, image: String(reader.result) });
            reader.onerror = () => alert('Could not read this file.');
            reader.onloadend = () => setBusy(false);
            reader.readAsDataURL(file);
          }}
        />
      </label>
      {value.image && (
        <>
          <img className="max-h-44" alt={value.alt} src={value.image} />
          <button type="button" onClick={() => change({ image: '', alt: '' })}>
            Remove image
          </button>
          <label className="block">
            Image description
            <input
              className={input}
              required
              value={value.alt}
              onChange={(e) => change({ ...value, alt: e.target.value })}
            />
          </label>
        </>
      )}
    </div>
  );
}
export default function Editor({
  initial,
  create,
}: {
  initial: Study;
  create: boolean;
}) {
  const [item, set] = useState(initial);
  const [preview, toggle] = useState(false);
  const [message, report] = useState('');
  const [busy, lock] = useState(false);
  const router = useRouter();
  function change(patch: Partial<Study>) {
    set((prev) => ({ ...prev, ...patch }));
  }
  function move(i: number, by: number) {
    const next = item.sections.slice();
    const [chapter] = next.splice(i, 1);
    if (by) next.splice(i + by, 0, chapter);
    change({ sections: next });
  }
  async function save() {
    const parsed = studySchema.safeParse(item);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      report(issue.path.join(' · ') + ': ' + issue.message);
      return;
    }
    lock(true);
    report('');
    try {
      const result = await fetch('/api/admin/ux-portfolio', {
        method: create ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!result.ok) {
        report(
          result.status === 413
            ? 'Images too large. Try smaller files or hosted URLs.'
            : (await result.json()).error.message,
        );
        return;
      }
      router.replace('/admin/ux-portfolio?saved=' + item.slug);
    } catch {
      report('Unable to save. Check your connection and try again.');
    } finally {
      lock(false);
    }
  }
  return (
    <div className="mx-auto max-w-4xl py-10 space-y-5">
      <div className="flex justify-between gap-4">
        <Link href="/admin/ux-portfolio">← All studies</Link>
        <button className={accent} onClick={() => toggle(!preview)}>
          {preview ? 'Back to editor' : 'Preview study'}
        </button>
      </div>
      {preview ? (
        <Story item={item} />
      ) : (
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <h1 className="text-3xl font-bold">
            {create ? 'New case study' : 'Edit case study'}
          </h1>
          {(['title', 'slug', 'category', 'role', 'intro'] as const).map(
            (key, i) => (
              <label className="block" key={key}>
                {
                  [
                    'Title',
                    'URL slug (fixed after saving)',
                    'Industry and project type',
                    'Your role',
                    'Introduction',
                  ][i]
                }
                {key === 'intro' ? (
                  <textarea
                    className={input}
                    rows={4}
                    required
                    value={item.intro}
                    onChange={(e) => change({ intro: e.target.value })}
                  />
                ) : (
                  <input
                    required
                    disabled={!create && key === 'slug'}
                    className={input}
                    value={item[key]}
                    onChange={(e) => change({ [key]: e.target.value })}
                  />
                )}
              </label>
            ),
          )}
          <label>
            Display order
            <input
              className={input}
              type="number"
              min="0"
              max="99999"
              value={item.order}
              onChange={(e) => change({ order: Number(e.target.value) })}
            />
          </label>
          <fieldset className={panel + ' p-5'}>
            <legend>Cover image</legend>
            <Picture value={item.cover} change={(cover) => change({ cover })} />
          </fieldset>
          {item.sections.map((s, i) => {
            const update = (patch: Partial<typeof s>) =>
              set((prev) => ({
                ...prev,
                sections: prev.sections.map((section, j) =>
                  j === i ? { ...section, ...patch } : section,
                ),
              }));
            return (
              <fieldset key={i} className={panel + ' min-w-0 p-5 space-y-4'}>
                <legend>Section {i + 1}</legend>
                <label>
                  Heading
                  <input
                    required
                    className={input}
                    value={s.heading}
                    onChange={(e) => update({ heading: e.target.value })}
                  />
                </label>
                <label>
                  Story
                  <textarea
                    required
                    rows={7}
                    className={input}
                    value={s.body}
                    onChange={(e) => update({ body: e.target.value })}
                  />
                </label>
                {(['before', 'after'] as const).map((key) => (
                  <label className="block" key={key}>
                    {key === 'before' ? 'Before' : 'After'} (optional)
                    <input
                      className={input}
                      maxLength={300}
                      value={s[key] || ''}
                      onChange={(e) => update({ [key]: e.target.value })}
                    />
                  </label>
                ))}
                <Picture
                  value={s.visual}
                  change={(visual) => update({ visual })}
                />
                <div className="flex flex-wrap gap-5 [&>button:disabled]:opacity-40">
                  <button
                    type="button"
                    disabled={!i}
                    onClick={() => move(i, -1)}
                  >
                    ↑ Move up
                  </button>
                  <button
                    type="button"
                    disabled={i === item.sections.length - 1}
                    onClick={() => move(i, 1)}
                  >
                    ↓ Move down
                  </button>
                  <button
                    type="button"
                    disabled={item.sections.length === 1}
                    onClick={() =>
                      confirm('Remove this section?') && move(i, 0)
                    }
                  >
                    Remove
                  </button>
                </div>
              </fieldset>
            );
          })}
          <button
            className={accent}
            type="button"
            disabled={item.sections.length >= 35}
            onClick={() =>
              change({ sections: [...item.sections, blankChapter] })
            }
          >
            + Add section
          </button>
          <label className="block">
            Visibility
            <select
              className={input}
              value={item.status}
              onChange={(e) =>
                change({ status: e.target.value as Study['status'] })
              }
            >
              <option value="draft">Draft (hidden from visitors)</option>
              <option value="published">Published</option>
            </select>
          </label>
          <p>
            Saving as draft also hides a previously published story. Total
            upload limit is 3.5 MB including encoding.
          </p>
          {message && <p role="alert">{message}</p>}
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-amber-400 text-black px-6 py-3 font-bold"
          >
            {busy
              ? 'Saving…'
              : item.status === 'draft'
                ? 'Save draft'
                : 'Publish changes'}
          </button>
        </form>
      )}
    </div>
  );
}
