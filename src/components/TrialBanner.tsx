import CtaPair, { CalendarMark } from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card needed, no risk, no pressure: see it with your own eyes first, and pay only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-cyan-700 p-8 text-center text-white sm:p-10">
        <CalendarMark className="mx-auto h-9 w-9 text-cyan-300" />
        <p className="mt-3 text-sm font-black uppercase tracking-[0.25em] text-cyan-300">Try before you pay</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-200">{text}</p>
        <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
        <p className="mt-4 text-xs text-slate-300">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Clear prices, no hidden fees &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
        <p className="mt-2 text-xs text-slate-400">
          Prefer to look first? <a href="/plans" className="font-bold text-cyan-300">See all plans &amp; prices</a> — every plan includes the free trial.
        </p>
      </div>
    </section>
  );
}
