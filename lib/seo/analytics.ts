const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

/** Live GA4 web stream for https://shittytees.com. Env var overrides this when set. */
export const DEFAULT_GA_MEASUREMENT_ID = 'G-7FWR0W7FMQ';

export function gaMeasurementId(
  value = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID,
): string | undefined {
  const measurementId = value?.trim();
  if (!measurementId || !GA_MEASUREMENT_ID_PATTERN.test(measurementId)) return undefined;
  return measurementId;
}
