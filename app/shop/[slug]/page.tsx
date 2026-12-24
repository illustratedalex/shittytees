import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { blackSiblingRedirectPath, blackSlugForMainProduct, mainSlugForBlackProduct } from '@/lib/catalog/blackSibling';
import { getFeaturedProducts, getPublicProductBySlug } from '@/lib/catalog/service';
import { isStorefrontProductReady } from '@/lib/products/storefrontReadiness';
import { productImageUrls, productJsonLd, searchableProductTitle, serializeJsonLd } from '@/lib/seo/product';
import { defaultShareImage } from '@/lib/seo/site';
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

function productSocialImages(product: Product) {
  const primary = productImageUrls(product)[0];
  if (!primary) return [defaultShareImage];
  return [{ url: primary, alt: product.images[0]?.alt || product.name }];
}

async function loadBlackSibling(product: Product): Promise<Product | undefined> {
  if (mainSlugForBlackProduct(product.slug)) return undefined;
  const sibling = await loadPublicProduct(blackSlugForMainProduct(product.slug));
  if (!sibling || !isStorefrontProductReady(sibling)) return undefined;
  return sibling;
}

function seoProduct(product: Product, blackSibling?: Product): Product {
  if (!blackSibling) return product;
  return {
    ...product,
    images: [...blackSibling.images, ...product.images],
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
  const blackSibling = canonicalProduct.slug === product.slug ? await loadBlackSibling(product) : undefined;
  const listing = seoProduct(canonicalProduct, blackSibling);

  const title = searchableProductTitle(canonicalProduct.name);
  const description = canonicalProduct.description;
  const images = productSocialImages(listing);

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
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((image) => image.url),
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
