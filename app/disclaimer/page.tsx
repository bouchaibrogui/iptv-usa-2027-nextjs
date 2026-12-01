import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Disclaimer for IPTV USA 2027: a general IPTV guide website, not affiliated with any provider brand. Read how our reviews, prices and channel information work.',
  alternates: { canonical: 'https://iptv-usa-2027.com/disclaimer', languages: { en: 'https://iptv-usa-2027.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Disclaimer', '/disclaimer')} />
      <h1 className="font-display text-4xl font-black tracking-tight text-indigo-950">Disclaimer</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        IPTV USA 2027 is a general IPTV guide website. We are <strong className="text-slate-900">not affiliated with any provider brand</strong>, its owners, operators, or any channel owner, broadcaster, or streaming service mentioned on this site. All trademarks, channel names, and logos mentioned here belong to their respective owners.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">What this site is</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site publishes guides, comparisons and reviews about IPTV services for viewers in the United States in 2027, and sells a subscription service described on the <Link href="/plans" className="font-bold text-brand-dark">plans page</Link>. Channel line-ups, prices and features can change; the pages of this site are updated regularly, but we cannot promise that every detail is current at the moment you read it.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Prices and availability</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Prices shown on this site are in US dollars and are the prices at the time of writing. The prices confirmed on WhatsApp at the time of your order are the ones that apply. Channel availability depends on your device, your internet connection and the channel owners.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your responsibility</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You are responsible for using the service in line with the laws where you live, and for the device and internet connection you watch on. A stable connection of at least 25 Mbps is recommended for 4K streams. The free 24-hour trial exists so you can check the service on your own setup before you pay anything.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">External links</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site links to third-party apps and services (for example player apps in the app stores). We do not control those apps and are not responsible for their content, their privacy practices or their availability.
      </p>
      <p className="mt-6 text-sm text-slate-500">Questions? Contact us on WhatsApp or email info@iptv-usa-2027.com.</p>
    </article>
  );
}
