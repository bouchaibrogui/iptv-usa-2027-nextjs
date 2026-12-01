import { BUY_LINK, TRIAL_LINK, waLink } from '@/lib/site';

export function CalendarMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <path d="M9 16l2 2 4-4" />
    </svg>
  );
}

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath. Used by every CTA group on the site (hero, pricing, footer,
 * article CTAs, install/reseller pages). The sticky banner stays trial-only.
 * Pass buyMessage for plan-specific Buy links; otherwise the generic Buy.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  dark = false,
  className = '',
  buyMessage,
}: {
  buyLabel?: string;
  trialLabel?: string;
  dark?: boolean;
  className?: string;
  buyMessage?: string;
}) {
  const buyHref = buyMessage ? waLink(buyMessage) : BUY_LINK;
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <CalendarMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-navy/25 bg-white text-navy hover:border-navy'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
