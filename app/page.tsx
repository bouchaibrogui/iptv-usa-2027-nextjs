import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { CalendarMark } from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV USA 2027 | 57,000+ Channels in 4K',
  },
  description:
    'IPTV in the USA in 2027: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://iptv-usa-2027.com/', languages: { en: 'https://iptv-usa-2027.com/' } },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV USA 2027 Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-usa-2027.com/hero-iptv-usa-2027.jpg',
  brand: { '@type': 'Brand', name: 'IPTV USA 2027' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV USA 2027',
  url: 'https://iptv-usa-2027.com/',
  logo: 'https://iptv-usa-2027.com/logo-iptv-usa-2027.svg',
  description: 'Premium IPTV subscription for the USA in 2027: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-usa-2027.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@iptv-usa-2027.com',
    availableLanguage: ['English'],
  },
};

const JOURNEY = [
  { when: 'TODAY', title: 'Start the free trial', text: 'Message us on WhatsApp. We activate 24 hours of full Premium access — no card details, no payment, nothing to cancel.' },
  { when: 'TONIGHT', title: 'Test it on your own TV', text: 'Check your channels in the evening, when everyone is watching: the game, the news, the movie you actually want to see.' },
  { when: 'THIS WEEK', title: 'Pick a plan that fits', text: 'Basic from $14.99 a month or Premium from $19.99. One month, or a full year for less per month.' },
  { when: 'ALL YEAR', title: 'Watch the whole 2027 season', text: 'NFL, NBA, UFC pay-per-views, Champions League, the premieres — every week of the year, on every screen you own.' },
];

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'Sports', channels: ['ESPN', 'ESPN2', 'NFL Network', 'NBA TV', 'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN'] },
  { title: 'Premium movies & series', channels: ['HBO', 'Showtime', 'Starz', 'Cinemax', 'Paramount+'] },
  { title: 'Broadcast networks', channels: ['ABC', 'NBC', 'CBS', 'FOX'] },
  { title: 'Entertainment', channels: ['TNT', 'TBS', 'AMC', 'FX'] },
];

const WHY_2027 = [
  ['01', 'Built for the 2027 season', 'Every league, every pay-per-view and every premiere of the year in one subscription — NFL Sunday games, NBA, UFC and boxing PPV, Champions League, all included in Premium.'],
  ['02', 'True 4K & 8K picture', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs — if your TV can show it, you get it.'],
  ['03', 'Honest about the risks', 'Worried about scams, buffering or paying before you see anything? You do not pay first. The 24-hour trial is the answer: test the real service, then decide.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — split layout: year badge + headline left, hero image right */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-cyan-800 text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-14 lg:grid-cols-2 lg:items-center lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.25em] text-cyan-200">
              <CalendarMark className="h-4 w-4" /> IPTV USA · 2027
            </p>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
              Your TV in <span className="text-amber-400">2027</span>,<br />without the cable bill.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed. Worried about paying before you see the quality? You do not have to — test the real service, see the channels and the picture with your own eyes, and pay only when you are 100% convinced. No risk, no card, no pressure.
            </p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-slate-300">✓ No card details needed &nbsp;•&nbsp; ✓ Clear prices, no hidden fees &nbsp;•&nbsp; ✓ Cancel anytime</p>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <Image src="/hero-iptv-usa-2027.jpg" alt="Watch IPTV in the USA in 2027 in 4K at home" width={1600} height={900} className="kenburns w-full object-cover" priority />
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-indigo-950 shadow-xl sm:left-8">
              <span className="rounded-xl bg-amber-400 px-3 py-1.5 font-display text-2xl font-black">2027</span>
              <span className="text-sm font-bold leading-tight">The year to cut cable<br /><span className="font-semibold text-slate-500">and keep every channel.</span></span>
            </div>
          </div>
        </div>
        {/* Tonight strip */}
        <div className="relative mx-auto max-w-7xl px-4 pb-14">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-cyan-300">Tonight on TV</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TONIGHT.map((t) => (
              <div key={t.ch + t.time} className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
                <p className="font-display text-lg font-black text-cyan-300">{t.time}</p>
                <p className="mt-0.5 text-sm font-bold text-white">{t.ch}</p>
                <p className="text-sm text-slate-300">{t.show}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YOUR 2027 JOURNEY — vertical timeline */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Your 2027 journey">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-dark">How it works</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">Your 2027 timeline: from today to kickoff</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Four steps, no surprises. The trial comes first — everything else follows only if you like what you see.</p>
        <div className="timeline-rail mt-10 space-y-8 pl-14 sm:pl-16">
          {JOURNEY.map((s) => (
            <div key={s.when} className="relative">
              <span className="absolute -left-14 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 text-white sm:-left-16 sm:h-12 sm:w-12">
                <CalendarMark className="h-5 w-5" />
              </span>
              <div className="card p-5 sm:p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">{s.when}</p>
                <h3 className="mt-1 font-display text-xl font-black text-indigo-950">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 pb-16" aria-label="What you get">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Counter value={57000} suffix="+" label="Live channels" />
          <Counter value={185000} suffix="+" label="Movies" />
          <Counter value={49000} suffix="+" label="Series" />
          <Counter value={24} suffix="h" label="Free trial — full access" />
        </div>
      </section>

      {/* WHY 2027 */}
      <section className="bg-white py-16" aria-label="Why IPTV USA 2027">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-dark">Why viewers switch in 2027</p>
          <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">Cable prices go up. Your channels should not go away.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {WHY_2027.map(([n, t, d]) => (
              <article key={n} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="font-display text-4xl font-black grad-text">{n}</p>
                <h3 className="mt-2 font-display text-lg font-black text-indigo-950">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CHANNELS */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-dark">Included in Premium</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">The channels Americans actually watch</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="card p-5">
              <h3 className="font-display text-base font-black uppercase tracking-wider text-indigo-950">{g.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {g.channels.map((c) => (
                  <li key={c} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-500">Plus {CHANNELS.length} headline channels and 57,000+ more — local news, regional sports, international channels and kids’ TV. See the full picture on the <Link href="/plans" className="font-bold text-brand-dark">plans page</Link>.</p>
      </section>

      {/* PRICING */}
      <section className="bg-indigo-50/60 py-16" aria-label="Pricing">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-xs font-black uppercase tracking-[0.25em] text-brand-dark">Plans &amp; prices</p>
          <h2 className="mt-2 text-center font-display text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">Pick your 2027 plan</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Basic from $14.99 a month, Premium from $19.99. Every plan starts with the same free 24-hour trial — no card details needed.</p>
          <div className="mt-10"><PricingSection /></div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Not sure yet? <Link href="/install" className="font-bold text-brand-dark">See how installation works</Link> or read the <Link href="/blog" className="font-bold text-brand-dark">2027 guides</Link> first.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16" aria-label="Frequently asked questions">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-dark">Questions, answered honestly</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">Before you ask, we answer</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <TrialBanner title="Still unsure? Try before you pay" />

      {/* LATEST GUIDES — timeline list */}
      <section className="mx-auto max-w-7xl px-4 pb-20" aria-label="Latest 2027 guides">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-dark">2027 guides</p>
            <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">Latest guides for IPTV USA 2027</h2>
          </div>
          <Link href="/blog" className="font-bold text-brand-dark">All 20 guides →</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </>
  );
}
