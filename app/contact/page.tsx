import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact IPTV USA 2027 on WhatsApp: +212 604 034 330 or info@iptv-usa-2027.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://iptv-usa-2027.com/contact', languages: { en: 'https://iptv-usa-2027.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
