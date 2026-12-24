import { describe, expect, it } from 'vitest';
import { DEFAULT_GA_MEASUREMENT_ID, gaMeasurementId } from '@/lib/seo/analytics';

describe('GA4 measurement ID', () => {
  it('defaults to the live Shitty Tees GA4 stream and accepts a valid override', () => {
    expect(DEFAULT_GA_MEASUREMENT_ID).toBe('G-7FWR0W7FMQ');
    expect(gaMeasurementId()).toBe('G-7FWR0W7FMQ');
    expect(gaMeasurementId(' G-ABC123XYZ ')).toBe('G-ABC123XYZ');
    expect(gaMeasurementId('')).toBeUndefined();
    expect(gaMeasurementId('   ')).toBeUndefined();
    expect(gaMeasurementId('UA-123')).toBeUndefined();
  });
});
