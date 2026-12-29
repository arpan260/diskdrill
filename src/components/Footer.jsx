import { ArrowRight, ArrowUpRight, ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <>
      <section id="get-started" className="page-section bg-ink px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.08] to-white/[.02] p-7 sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-mint">Take a breath. Start here.</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">A little clarity can make a hard moment easier.</h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-300">Review the safest first steps for your situation, and get professional help if the device appears physically damaged.</p>
          </div>
          <a href="#use-cases" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-mint px-6 py-3.5 font-extrabold text-ink transition hover:-translate-y-0.5 hover:bg-white">
            Explore scenarios <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <footer className="bg-[#0b1c2d] px-5 py-8 text-slate-300 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-extrabold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-mint text-sm text-ink">R</span>
            reclaim<span className="-ml-2 text-mint">.</span>
          </a>
          <p className="max-w-2xl text-xs leading-5 text-slate-400">
            Reclaim is a fictional concept landing page. It does not provide data recovery software or services. Recovery results depend on device condition and other factors; back up important data regularly.
          </p>
          <a href="#top" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="mx-auto mt-6 flex max-w-7xl items-start gap-2 border-t border-white/10 pt-5 text-[11px] leading-5 text-slate-500">
          <ShieldAlert size={14} className="mt-0.5 shrink-0" />
          <span>If a drive is clicking, repeatedly disconnecting, or physically damaged, stop using it and consult a qualified data-recovery professional.</span>
        </div>
      </footer>
    </>
  );
}
