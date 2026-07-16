import type { Metadata } from 'next';

export const siteConfig = {
  name: 'SYNAPSE OS',
  description: 'SYNAPSE OS',
  url: 'https://synapse-os.com',
  locale: 'en_US',
} as const;

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  robots: {
    index: true,
    follow: true,
  },
};
