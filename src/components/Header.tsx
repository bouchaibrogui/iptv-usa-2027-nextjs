'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { CalendarMark } from '@/components/CtaPair';

const NAV = [
  { href: '/blog', label: '2027 GUIDES' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/about', label: 'ABOUT' },
  { href: '/contact', label: 'CONTACT' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <CalendarMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-full border-2 border-navy/25 bg-white px-4 py-2 text-xs font-bold text-navy hover:border-navy sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-indigo-100 bg-white/95 shadow-sm backdrop-blur">
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-950 via-indigo-800 to-cyan-700 px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <CalendarMark className="h-4 w-4 text-cyan-300" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-cyan-200">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="IPTV USA 2027 home">
          <Image src="/logo-iptv-usa-2027.svg" alt="IPTV USA 2027 logo" width={210} height={44} className="h-11 w-auto" priority />
          <span className="hidden rounded-full bg-amber-400 px-2.5 py-1 font-display text-xs font-black tracking-wider text-indigo-950 sm:inline-block">2027</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-display text-[13px] font-bold uppercase tracking-wider ${pathname === n.href ? 'text-brand-dark underline decoration-cyan-400 decoration-2 underline-offset-4' : 'text-slate-700 hover:text-navy'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <HeaderCtas />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border-2 border-navy/20 px-3 py-2 font-bold text-navy lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-indigo-100 bg-indigo-950 px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display font-bold uppercase tracking-wider text-white">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <HeaderCtas onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
