import type { Metadata } from 'next';
import { defaultShareImage } from './site';

export function utilityPageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: 'website',
      images: [defaultShareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
