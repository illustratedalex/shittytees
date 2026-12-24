import type { CSSProperties, ReactNode } from 'react';
import type { Metadata } from 'next';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import { defaultShareImage } from '@/lib/seo/site';
import { Providers } from './providers';
import '@/styles/globals.css';

const fontVariables = {
  '--font-display': '"Arial Narrow", "Helvetica Neue", Arial, sans-serif',
  '--font-body': '"Helvetica Neue", Arial, sans-serif',
} as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL('https://shittytees.com'),
  title: 'ShittyTees | Terrible Ideas. Excellent Shirts.',
  description: 'Independent apparel with dark humor, premium blanks, and zero interest in behaving.',
  openGraph: {
    title: 'ShittyTees | Terrible Ideas. Excellent Shirts.',
    description: 'Independent apparel with dark humor, premium blanks, and zero interest in behaving.',
    type: 'website',
    images: [defaultShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShittyTees | Terrible Ideas. Excellent Shirts.',
    description: 'Independent apparel with dark humor, premium blanks, and zero interest in behaving.',
    images: [defaultShareImage.url],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className="bg-[#111111] text-[#f3efe6]"
        style={fontVariables}
      >
        <GoogleAnalytics />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
