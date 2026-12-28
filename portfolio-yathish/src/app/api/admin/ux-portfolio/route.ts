import { builtInStudies } from '@/content/ux-studies';
import { NextRequest } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { apiError, apiSuccess } from '@/lib/api-response';
import { studySchema } from '@/lib/ux-study';
import { studies } from '@/services/ux-studies';

async function save(request: NextRequest, create: boolean) {
  if (!getAdminSession(request))
    return apiError('UNAUTHORIZED', 'Please sign in.', 401);
  const raw = await request.text();
  if (Buffer.byteLength(raw) > 3500000)
    return apiError(
      'SIZE',
      'Please compress the images or use hosted URLs. The total limit is 3.5 MB including encoding.',
      413,
    );
  const result = studySchema.safeParse(
    await new Response(raw).json().catch(() => null),
  );
  if (!result.success) {
    const issue = result.error.issues[0];
    return apiError('INVALID', issue.path.join(' · ') + ': ' + issue.message);
  }
  const data = result.data;
  const id = data.slug;
  try {
    const db = await studies();
    if (create) {
      if (builtInStudies.has(id))
        return apiError('DUPLICATE', 'That URL is reserved.', 409);
      await db.insertOne({ _id: id, ...data });
    } else {
      const updated = await db.replaceOne({ _id: id }, data, {
        upsert: builtInStudies.has(id),
      });
      if (!updated.matchedCount && !updated.upsertedCount)
        return apiError('MISSING', 'Study not found.', 404);
    }
    return apiSuccess({ slug: id }, create ? 201 : 200);
  } catch (error) {
    if ((error as { code?: number }).code === 11000)
      return apiError('DUPLICATE', 'That URL is already in use.', 409);
    return apiError(
      'SAVE',
      'Could not save. Check the MongoDB connection and retry.',
      503,
    );
  }
}
export function POST(request: NextRequest) {
  return save(request, true);
}
export function PUT(request: NextRequest) {
  return save(request, false);
}
