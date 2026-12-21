import { describe, expect, it } from 'vitest';
import { generateMetadata, getCollectionPageState } from '@/app/collections/[slug]/page';
import { collectionSeoCopy } from '@/lib/seo/collections';

describe('collection shopping-intent metadata', () => {
  it('pairs Shitty Jobs with funny work and coworker graphic tees', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: 'shitty-jobs' }) });
    const state = await getCollectionPageState('shitty-jobs');

    expect(metadata.title).toBe('Shitty Jobs: Funny Work & Coworker Graphic Tees | Shitty Tees');
    expect(metadata.description).toContain('funny work and coworker graphic tees');
    expect(state.bodyCopy).toContain('Funny work and coworker graphic tees');
  });

  it('adds buyer-intent copy across the Shitty Tees family', () => {
    expect(collectionSeoCopy('shitty-politics', 'Shitty Politics', '').title).toContain('Funny Political Graphic Tees');
    expect(collectionSeoCopy('shitty-housing', 'Shitty Housing', '').title).toContain('Funny Landlord Graphic Tees');
    expect(collectionSeoCopy('shitty-relationships', 'Shitty Relationships', '').description).toContain('funny relationship graphic tees');
  });
});
