'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, buyLink, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK } from '@/lib/site';
import { CalendarMark } from '@/components/CtaPair';

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const popular = badge === 'MOST POPULAR';
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm ${popular ? 'border-indigo-500 ring-2 ring-indigo-500/40' : 'border-slate-200'}`}>
      <div className={`flex items-center justify-between px-5 py-3 ${popular ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white' : 'bg-indigo-950 text-white'}`}>
        <h3 className="font-display text-base font-black uppercase tracking-wider">{tier} — {name}</h3>
        {badge && (
          <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black ${popular ? 'bg-amber-400 text-indigo-950' : 'bg-white/15 text-white'}`}>
            <CalendarMark className="h-3 w-3" />{badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {perMonth && <p className="text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className="mt-2 font-display text-5xl font-black leading-none text-indigo-950">{'$'}{price.toFixed(2)}</p>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <CalendarMark className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={buyLink(tier, name, price)} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            <CalendarMark />
            BUY NOW — SUBSCRIBE
          </a>
          <a href={TRIAL_LINK} className="rounded-full border-2 border-navy/25 bg-white px-4 py-3 text-center text-sm font-bold text-navy hover:border-navy">
            START FREE TRIAL — 24H FREE
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">
          Trial: full Premium access, no card needed. Pay only if convinced.
        </p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden.
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border-2 border-navy/15 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${!premium ? 'bg-indigo-950 text-white' : 'text-slate-600'}`} aria-pressed={!premium}>Basic</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${premium ? 'btn-buy' : 'text-slate-600'}`} aria-pressed={premium}><CalendarMark className="h-4 w-4" />Premium</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
