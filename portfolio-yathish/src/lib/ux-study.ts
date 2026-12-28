import { z } from 'zod';

const text = (limit: number) => z.string().trim().min(1).max(limit);
export const slugSchema = text(90).regex(
  /^[a-z0-9]+(-[a-z0-9]+)*$/,
  'Use lowercase letters, numbers and hyphens for the URL.',
);
const picture = z
  .object({
    image: z
      .string()
      .max(3300000)
      .refine(
        (v) =>
          !v ||
          /^\/ux-studies\/[a-z0-9-]+\.png$/.test(v) ||
          /^https:\/\/[^\s]+$/.test(v) ||
          /^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(v),
        'Choose a PNG, JPEG, WebP or HTTPS image.',
      ),
    alt: z.string().trim().max(300),
  })
  .refine(
    (v) => !v.image || v.alt.length > 0,
    'Add a description for each image.',
  );
export const studySchema = z.object({
  slug: slugSchema,
  title: text(150),
  category: text(70),
  intro: text(650),
  role: text(160),
  status: z.enum(['draft', 'published']),
  order: z.number().int().min(0).max(99999),
  cover: picture,
  sections: z
    .array(
      z.object({
        heading: text(160),
        body: text(8000),
        visual: picture,
        before: z.string().max(300).optional(),
        after: z.string().max(300).optional(),
      }),
    )
    .min(1)
    .max(35),
});
export type Study = z.infer<typeof studySchema>;
export const blankPicture = { image: '', alt: '' };
export const blankChapter = { heading: '', body: '', visual: blankPicture };
export const blankStudy: Study = {
  slug: '',
  title: '',
  category: '',
  intro: '',
  role: '',
  order: 10,
  status: 'draft',
  cover: blankPicture,
  sections: [blankChapter],
};
