import { timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { getPrintfulEnv } from '@/lib/printful/env';

function bearerToken(authorization: string | null): string {
  if (!authorization?.startsWith('Bearer ')) return '';
  return authorization.slice('Bearer '.length);
}

function secretMatches(provided: string, expected: string | undefined): boolean {
  if (!expected || expected.trim().length === 0 || provided.length === 0) return false;

  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);
  if (providedBuffer.length !== expectedBuffer.length) return false;

  return timingSafeEqual(providedBuffer, expectedBuffer);
}

export function isPrintfulCronRequestAuthorized(request: NextRequest): boolean {
  const token = bearerToken(request.headers.get('authorization'));
  const cronSecret = process.env.CRON_SECRET;
  const syncSecret = getPrintfulEnv().syncSecret;

  return secretMatches(token, cronSecret) || secretMatches(token, syncSecret);
}
