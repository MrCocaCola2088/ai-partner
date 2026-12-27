import type {Metadata, Viewport} from 'next';
import {businessJsonLd, homeTitle} from '@/lib/seo';
import {siteConfig} from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: homeTitle,
    template: '%s',
  },
  description:
    'AI Partner, tu socio de IA en Bolivia. Agentes de IA e implementación práctica desde Santa Cruz de la Sierra para pymes.',
  applicationName: siteConfig.name,
  authors: [{name: siteConfig.founderName, url: siteConfig.linkedinUrl}],
  creator: siteConfig.founderName,
  robots: {index: true, follow: true},
  openGraph: {
    type: 'website',
    locale: 'es_BO',
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImagePath,
        width: 1200,
        height: 630,
        alt: 'AI Partner — socio de IA en Bolivia, Santa Cruz de la Sierra',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [siteConfig.ogImagePath],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0B1220',
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  const jsonLd = businessJsonLd();

  return (
    <html lang="es-BO" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} />
      </body>
    </html>
  );
}
