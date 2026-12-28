import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest } from 'next/server';

function signatureFor(encoded: string): Buffer {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error('Missing AUTH_SECRET');
  return createHmac('sha256', secret).update(encoded).digest();
}
export const ADMIN_COOKIE_NAME = 'admin_session_token';

// Simple lightweight HMAC/Token helper for admin session verification (2 hours timeout)
export function signAdminToken(username: string): string {
  const payload = { username, exp: Date.now() + 2 * 60 * 60 * 1000 }; // 2 hours expiration
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = signatureFor(encoded).toString('base64url');
  return `${encoded}.${signature}`;
}

export function verifyAdminToken(token?: string | null): { username: string } | null {
  if (!token) return null;

  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [encoded, signature] = parts;
    const expected = signatureFor(encoded);
    const actual = Buffer.from(signature, 'base64url');
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;

    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8'));
    if (!Number.isSafeInteger(payload.exp) || payload.exp <= Date.now()) return null;
    if (!process.env.ADMIN_USERNAME || payload.username !== process.env.ADMIN_USERNAME) return null;

    return { username: payload.username };
  } catch (error) {
    return null;
  }
}

export function getAdminSession(request: NextRequest): { username: string } | null {
  const cookieToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (cookieToken) {
    const session = verifyAdminToken(cookieToken);
    if (session) return session;
  }

  // Authorization header fallback
  const authHeader = request.headers.get('Authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    return verifyAdminToken(token);
  }

  return null;
}
