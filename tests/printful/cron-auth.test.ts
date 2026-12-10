import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { isPrintfulCronRequestAuthorized } from '@/lib/printful/cronAuth';

afterEach(() => vi.unstubAllEnvs());

function requestWithBearer(token?: string): NextRequest {
  return new NextRequest('https://shittytees.com/api/cron/printful-sync', {
    headers: token ? { authorization: `Bearer ${token}` } : undefined,
  });
}

describe('printful cron authorization', () => {
  it('accepts either CRON_SECRET or PRINTFUL_SYNC_SECRET', () => {
    vi.stubEnv('CRON_SECRET', 'vercel-cron-secret');
    vi.stubEnv('PRINTFUL_SYNC_SECRET', 'manual-sync-secret');

    expect(isPrintfulCronRequestAuthorized(requestWithBearer('vercel-cron-secret'))).toBe(true);
    expect(isPrintfulCronRequestAuthorized(requestWithBearer('manual-sync-secret'))).toBe(true);
  });

  it('rejects a missing header, a blank secret, and a different length token', () => {
    vi.stubEnv('CRON_SECRET', 'vercel-cron-secret');
    vi.stubEnv('PRINTFUL_SYNC_SECRET', '   ');

    expect(isPrintfulCronRequestAuthorized(requestWithBearer())).toBe(false);
    expect(isPrintfulCronRequestAuthorized(requestWithBearer(''))).toBe(false);
    expect(isPrintfulCronRequestAuthorized(requestWithBearer('short'))).toBe(false);
    expect(isPrintfulCronRequestAuthorized(requestWithBearer('vercel-cron-secret-extra'))).toBe(false);
  });

  it('does not authorize a request when neither secret is configured', () => {
    vi.stubEnv('CRON_SECRET', '');
    vi.stubEnv('PRINTFUL_SYNC_SECRET', '');

    expect(isPrintfulCronRequestAuthorized(requestWithBearer('vercel-cron-secret'))).toBe(false);
  });
});