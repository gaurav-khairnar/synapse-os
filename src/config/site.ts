import type { Metadata } from 'next';

export const siteConfig = {
  name: 'SYNAPSE OS',
  description:
    'Vishakha Sarode - Electronics & Telecommunication Engineering Student interested in Embedded Systems, IoT, and hardware design.',
  locale: 'en_US',
} as const;

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: 'Vishakha Sarode',
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary',
    title: 'Vishakha Sarode',
    description: siteConfig.description,
  },
};
