import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG, CONTACT_INFO } from '@/lib/config';
import { GoogleAnalytics } from '@/components';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'Óptima IA | Automação & Inteligência Artificial',
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: 'Óptima IA', url: SITE_CONFIG.url }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_CONFIG.url,
    title: 'Óptima IA | Automação & Inteligência Artificial',
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: 'Óptima IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Óptima IA | Automação & Inteligência Artificial',
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={SITE_CONFIG.url} />
        <link rel="icon" href={SITE_CONFIG.ogImage} />

        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: SITE_CONFIG.name,
              url: SITE_CONFIG.url,
              logo: SITE_CONFIG.ogImage,
              description: SITE_CONFIG.description,
              sameAs: [
                CONTACT_INFO.linkedin,
                CONTACT_INFO.instagram,
                CONTACT_INFO.twitter,
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Support',
                email: CONTACT_INFO.email,
                telephone: CONTACT_INFO.phone,
                areaServed: 'BR',
              },
            }),
          }}
        />
      </head>
      <body className="bg-black text-white">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
