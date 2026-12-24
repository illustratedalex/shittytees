import { mainSlugForBlackProduct } from '@/lib/catalog/blackSibling';
import { getPublicProductBySlug } from '@/lib/catalog/service';
import { isStorefrontProductReady } from '@/lib/products/storefrontReadiness';
import { SHARE_CARD_CONTENT_TYPE, SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH, shareMockupForProduct, shareMockupForSlug } from '@/lib/seo/shareCard';
import { renderProductShareCard } from '@/lib/seo/shareCardImage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Shitty Tees shirt';
export const size = { width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT };
export const contentType = SHARE_CARD_CONTENT_TYPE;

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);
  const mainSlug = mainSlugForBlackProduct(slug);
  const mainProduct = mainSlug ? await getPublicProductBySlug(mainSlug) : undefined;
  const listing = mainProduct && isStorefrontProductReady(mainProduct) ? mainProduct : product;
  const name = listing?.name || product?.name || 'Shitty Tees';
  const mockup = (listing && shareMockupForProduct(listing))
    || shareMockupForSlug(listing?.slug || slug)
    || (product ? shareMockupForProduct(product) : undefined);

  return renderProductShareCard(name, mockup);
}
