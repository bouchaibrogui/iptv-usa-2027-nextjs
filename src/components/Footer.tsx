import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { CalendarMark } from '@/components/CtaPair';

const TIMELINE = [
  { y: '2027', t: 'Built for this year' },
  { y: '24H', t: 'Free trial first' },
  { y: '4K', t: 'Streams in 4K & 8K' },
  { y: '57K', t: 'Live channels' },
];

export default function Footer() {
  return (
    <footer className="bg-indigo-950 text-slate-300">
      {/* Footer CTA band — stacked Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <CalendarMark className="mx-auto h-10 w-10 text-cyan-300" />
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Clear prices, no hidden fees &nbsp;•&nbsp; ✓ WhatsApp support</p>
        </div>
      </div>
      {/* 2027 timeline strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-4">
          {TIMELINE.map((s) => (
            <div key={s.y} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-sm font-black text-amber-300">{s.y}</span>
              <span className="text-sm font-semibold text-slate-200">{s.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-xl bg-white px-3 py-2">
            <Image src="/logo-iptv-usa-2027.svg" alt="IPTV USA 2027 logo" width={210} height={44} className="h-11 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Your 2027 guide to IPTV in the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About IPTV USA 2027</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">2027 guides</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-cyan-300 hover:text-white">Start your free 24-hour trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('hello iptv-usa-2027.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-slate-400">
        © 2027 IPTV USA 2027. All rights reserved. IPTV USA 2027 is a general IPTV guide website and is not affiliated with any provider brand, its owners, or any channel owner. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
