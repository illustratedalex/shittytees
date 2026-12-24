import { getCollectionPageState } from '@/app/collections/[slug]/page';
import { getPublicProducts } from '@/lib/catalog/service';
import { SHARE_CARD_CONTENT_TYPE, SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH, listingShareMockups } from '@/lib/seo/shareCard';
import { renderListingShareCard } from '@/lib/seo/shareCardImage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Shitty Tees collection';
export const size = { width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT };
export const contentType = SHARE_CARD_CONTENT_TYPE;

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const { collection, products } = await getCollectionPageState(slug);
  const source = products.length ? products : await getPublicProducts();
  return renderListingShareCard(collection?.name || 'Shitty Tees', listingShareMockups(source));
}
