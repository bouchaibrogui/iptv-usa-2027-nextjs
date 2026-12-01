import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-usa-2027.com'),
  title: {
    default: 'IPTV USA 2027 | 57,000+ Channels in 4K',
    template: '%s | IPTV USA 2027',
  },
  description:
    'IPTV in the USA in 2027: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['iptv usa 2027', 'best iptv usa 2027', 'iptv subscription usa 2027', 'iptv 4k usa 2027', 'iptv free trial usa 2027', 'iptv sports usa 2027', 'iptv channels usa 2027', 'cheap iptv usa 2027'],
  alternates: {
    canonical: 'https://iptv-usa-2027.com/',
    languages: { en: 'https://iptv-usa-2027.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-usa-2027.com/',
    siteName: 'IPTV USA 2027',
    title: 'IPTV USA 2027 | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-iptv-usa-2027.jpg', width: 1600, height: 900, alt: 'Watch IPTV in the USA in 2027 in 4K at home' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV USA 2027 | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-iptv-usa-2027.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-iptv-usa-2027.svg', type: 'image/svg+xml' }], apple: '/logo-iptv-usa-2027.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
