import { metaKeywords } from './keywords';
import type { Metadata, Viewport } from 'next';
import { siteConfig } from './site';

export const defaultMetadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      'Mirewa Accessories - Exquisite Jewelry & Accessories',
    template: 'Mirewa Accessories | %s',
  },
  description:
    'Welcome to Mirewa Accessories, your premier destination for luxury jewelry and accessories. Discover our curated collection of rings, necklaces, bracelets, and more.',
  keywords: metaKeywords.join(', '),
  creator: 'Mirewa Accessories',
  publisher: 'Mirewa Accessories',
  applicationName: 'Mirewa Accessories',
  category: 'Mirewa Accessories: Premium Jewelry Store',
  robots: {
    index: false,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  authors: [
    {
      name: 'SM Tanimur Rahman',
      url: 'https://smtanimur.vercel.app/',
    },
  ],
  appLinks: {
    web: {
      url: siteConfig.url,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: 'Mirewa Accessories',
    title:
      'Mirewa Accessories - Exquisite Jewelry & Accessories',
    description:
      'Welcome to Mirewa Accessories, your premier destination for luxury jewelry and accessories. Discover our curated collection of rings, necklaces, bracelets, and more.',
    images: [
      {
        url: `${siteConfig.url}/images/seo_image.png`,
        width: 800,
        height: 600,
        alt: 'Mirewa Accessories - Exquisite Jewelry & Accessories',
      },
    ],
    emails: ['mushfiqurtanim@gmail.com'],
    phoneNumbers: ['+880 1648138404'],
    countryName: 'Bangladesh',
  },
  // icons: {
  //   // TODO: Add icons
  //   icon: {},
  // },
  twitter: {
    creator: '@smtanimur',
    site: '@mirewaacc',
    card: 'summary_large_image',
    title:
      'Mirewa Accessories - Exquisite Jewelry & Accessories',
    description:
      'Welcome to Mirewa Accessories, your premier destination for luxury jewelry and accessories. Discover our curated collection of rings, necklaces, bracelets, and more.',
    images: [
      {
        url: `${siteConfig.url}/images/seo_image.png`,
        width: 800,
        height: 600,
        alt: 'Mirewa Accessories - Exquisite Jewelry & Accessories',
      },
    ],
  },
} as Metadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
  colorScheme: 'light',
  themeColor: '#ffffff',
};
