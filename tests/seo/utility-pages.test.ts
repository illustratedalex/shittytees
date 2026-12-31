import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { metadata as aboutMetadata } from '@/app/about/page';
import { metadata as contactMetadata } from '@/app/contact/layout';
import { metadata as faqMetadata } from '@/app/faq/page';
import { metadata as privacyMetadata } from '@/app/privacy/page';
import { metadata as returnsMetadata } from '@/app/returns/page';
import { metadata as termsMetadata } from '@/app/terms/page';
import { DEFAULT_SHARE_IMAGE_PATH } from '@/lib/seo/site';

describe('utility page metadata', () => {
  it('gives FAQ and contact their own titles, descriptions, and canonicals', () => {
    expect(faqMetadata.title).toBe('FAQ | Shitty Tees');
    expect(faqMetadata.description).toContain('damaged shirts');
    expect(faqMetadata.alternates).toEqual({ canonical: '/faq' });
    expect(contactMetadata.title).toBe('Contact | Shitty Tees');
    expect(contactMetadata.description).toContain('damaged shirt');
    expect(contactMetadata.alternates).toEqual({ canonical: '/contact' });
  });

  it('gives about, returns, privacy, and terms unique titles, descriptions, and canonicals', () => {
    expect(aboutMetadata.title).toBe('About | Shitty Tees');
    expect(aboutMetadata.description).toContain('Print-on-demand');
    expect(aboutMetadata.alternates).toEqual({ canonical: '/about' });

    expect(returnsMetadata.title).toBe('Returns & Refunds | Shitty Tees');
    expect(returnsMetadata.description).toContain('30 days');
    expect(returnsMetadata.alternates).toEqual({ canonical: '/returns' });

    expect(privacyMetadata.title).toBe('Privacy Policy | Shitty Tees');
    expect(privacyMetadata.description).toContain('do not sell');
    expect(privacyMetadata.alternates).toEqual({ canonical: '/privacy' });

    expect(termsMetadata.title).toBe('Terms of Service | Shitty Tees');
    expect(termsMetadata.description).toContain('pricing');
    expect(termsMetadata.alternates).toEqual({ canonical: '/terms' });
  });

  it('ships a default share image built from the brand mark and homepage shirt', () => {
    const image = readFileSync(path.join(process.cwd(), 'public', DEFAULT_SHARE_IMAGE_PATH.replace(/^\//, '')));
    expect(image.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(faqMetadata.openGraph?.images).toEqual([expect.objectContaining({ url: DEFAULT_SHARE_IMAGE_PATH })]);
    expect(contactMetadata.openGraph?.images).toEqual([expect.objectContaining({ url: DEFAULT_SHARE_IMAGE_PATH })]);
  });
});