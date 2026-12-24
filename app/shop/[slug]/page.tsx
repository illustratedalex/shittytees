import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { blackSiblingRedirectPath, blackSlugForMainProduct, mainSlugForBlackProduct } from '@/lib/catalog/blackSibling';
import { getFeaturedProducts, getPublicProductBySlug } from '@/lib/catalog/service';
import { isStorefrontProductReady } from '@/lib/products/storefrontReadiness';
import { productJsonLd, searchableProductTitle, serializeJsonLd } from '@/lib/seo/product';
import { productShareImage, shareMockupForProduct } from '@/lib/seo/shareCard';
import type { Product } from '@/lib/types/product';
import ProductDetailClient, { ProductViewModel } from './ProductDetailClient';

interface Props {
  params: Promise<{
    slug: string;
  }>;
  searchParams?: Promise<{
    color?: string;
  }>;
}

function toProductViewModel(product: Product): ProductViewModel {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    shortDescription: product.shortDescription,
    category: product.category,
    collectionSlug: product.collectionSlug,
    retailPrice: product.retailPrice,
    currency: product.currency,
    images: product.images.map((image) => ({
      id: image.id,
      src: image.src,
      alt: image.alt,
    })),
    variants: product.variants.map((variant) => ({
      id: variant.id,
      printfulVariantId: variant.printfulVariantId,
      size: variant.size,
      color: variant.color,
      retailPrice: variant.retailPrice,
      available: variant.available,
    })),
  };
}

const loadPublicProduct = cache(async (slug: string) => getPublicProductBySlug(slug));

async function loadBlackSibling(product: Product): Promise<Product | undefined> {
  if (mainSlugForBlackProduct(product.slug)) return undefined;
  const sibling = await loadPublicProduct(blackSlugForMainProduct(product.slug));
  if (!sibling || !isStorefrontProductReady(sibling)) return undefined;
  return sibling;
}

function seoProduct(product: Product, blackSibling?: Product): Product {
  const imageProduct = blackSibling || product;
  const mockup = shareMockupForProduct(imageProduct);
  const images = mockup
    ? [{ id: 'share-mockup', src: mockup, alt: `${product.name} shirt` }, ...imageProduct.images, ...product.images]
    : [...imageProduct.images, ...product.images];

  if (!blackSibling) {
    return { ...product, images };
  }
  return {
    ...product,
    images,
    variants: [...blackSibling.variants, ...product.variants],
    retailPrice: blackSibling.retailPrice,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await loadPublicProduct(slug);

  if (!product) {
    return {
      title: 'Product Not Found | ShittyTees',
      description: 'The requested product could not be found.',
    };
  }

  const mainSlug = mainSlugForBlackProduct(product.slug);
  const mainProduct = mainSlug ? await loadPublicProduct(mainSlug) : undefined;
  const canonicalProduct = mainProduct && isStorefrontProductReady(mainProduct) ? mainProduct : product;

  const title = searchableProductTitle(canonicalProduct.name);
  const description = canonicalProduct.description;
  const image = productShareImage(canonicalProduct.slug, canonicalProduct.name);

  return {
    title,
    description,
    alternates: {
      canonical: `/shop/${canonicalProduct.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://shittytees.com/shop/${canonicalProduct.slug}`,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const product = await loadPublicProduct(slug);

  if (!product) {
    notFound();
  }

  const mainSlug = mainSlugForBlackProduct(product.slug);
  if (mainSlug) {
    const mainProduct = await loadPublicProduct(mainSlug);
    const redirectPath = blackSiblingRedirectPath(product.slug, Boolean(mainProduct && isStorefrontProductReady(mainProduct)));
    if (redirectPath) permanentRedirect(redirectPath);
  }

  const blackSibling = await loadBlackSibling(product);
  const query = searchParams ? await searchParams : {};
  const viewModel = toProductViewModel(product);
  if (blackSibling) {
    viewModel.blackSibling = toProductViewModel(blackSibling);
    const requested = query.color;
    const colors = new Set([
      ...blackSibling.variants.map((variant) => variant.color),
      ...product.variants.map((variant) => variant.color),
    ]);
    viewModel.initialColor = requested && colors.has(requested) ? requested : 'Black';
  }

  const relatedProducts = (await getFeaturedProducts())
    .filter((item) => item.slug !== slug && item.slug !== blackSibling?.slug)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productJsonLd(seoProduct(product, blackSibling))) }}
      />
      <ProductDetailClient product={viewModel} relatedProducts={relatedProducts.map(toProductViewModel)} />
    </>
  );
}
