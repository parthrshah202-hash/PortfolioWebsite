import { Metadata } from 'next';
import { siteConfig } from '@/content/site';

const SITE_URL = 'https://parthshahprofile.vercel.app';
const SITE_HEADLINE = 'Computer Engineering Student | Backend, Data & AI Systems';

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${siteConfig.name} — ${SITE_HEADLINE}`,
  description: SITE_HEADLINE,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  },
  openGraph: {
    title: `${siteConfig.name} — ${SITE_HEADLINE}`,
    description: SITE_HEADLINE,
    url: SITE_URL,
    siteName: siteConfig.name,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${SITE_HEADLINE}`,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${SITE_HEADLINE}`,
    description: SITE_HEADLINE,
    images: ['/images/og-image.png'],
  },
};
