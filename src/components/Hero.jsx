import { ArrowDown, ArrowRight, Check, HardDrive, ShieldCheck, Sparkles } from "lucide-react";

const scanItems = [
  { name: "Family photos", detail: "JPG · PNG · HEIC", amount: "248 items" },
  { name: "Work documents", detail: "PDF · DOCX · XLSX", amount: "36 items" },
  { name: "Video library", detail: "MOV · MP4", amount: "12 items" },
];

export default function Hero() {
  return (
    <section id="top" className="hero-backdrop relative isolate overflow-hidden text-white">
      <div className="absolute -left-24 top-20 -z-10 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="absolute -right-10 bottom-0 -z-10 h-80 w-80 rounded-full bg-teal-300/10 blur-3xl" />
      <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.03fr_.97fr] lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold tracking-wide text-teal-100 backdrop-blur">
            <Sparkles size={14} aria-hidden="true" />
            A clearer way to find your files
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-.045em] sm:text-5xl lg:text-[4.15rem]">
            Lost files don’t have to mean <span className="text-mint">lost hope.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Reclaim is a recovery concept designed to make the next step feel simple: scan carefully, preview what may be found, and choose what you want to restore.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 font-extrabold text-ink shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-white">
              See how it works <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#use-cases" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">
              Explore common scenarios
            </a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-200">
            <span className="inline-flex items-center gap-2"><Check size={16} className="text-mint" /> Preview before choosing</span>
            <span className="inline-flex items-center gap-2"><Check size={16} className="text-mint" /> Clear, guided steps</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute -inset-5 rounded-[2rem] bg-cyan-300/10 blur-2xl" />
          <div className="glass-panel relative rounded-[1.65rem] p-4 text-ink sm:p-5">
            <div className="flex items-center justify-between border-b border-slate-200 px-1 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-50 text-ocean"><HardDrive size={20} /></span>
                <div>
                  <p className="text-sm font-extrabold">Recovery overview</p>
                  <p className="mt-0.5 text-xs text-slate-500">A sample interface concept</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800">READY TO REVIEW</span>
            </div>
            <div className="grid grid-cols-[auto_1fr] items-center gap-4 border-b border-slate-100 py-5 sm:gap-6 sm:py-7">
              <div className="recovery-ring relative grid h-24 w-24 place-items-center rounded-full sm:h-28 sm:w-28">
                <div className="relative z-10 text-center">
                  <span className="block font-display text-2xl font-extrabold tracking-tight">75%</span>
                  <span className="text-[10px] font-semibold text-slate-500">sample scan</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm font-bold"><span className="h-2 w-2 rounded-full bg-emerald-500" /> External drive</div>
                <p className="mt-1 text-xs text-slate-500">Read-only preview mode</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-teal-400 to-ocean" />
                </div>
                <p className="mt-2 text-xs text-slate-500">Scanning is illustrative—not a live recovery tool.</p>
              </div>
            </div>
            <div className="space-y-1 py-3">
              {scanItems.map((item) => (
                <div key={item.name} className="flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-slate-50">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-500"><ShieldCheck size={17} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
                  </div>
                  <span className="whitespace-nowrap text-xs font-semibold text-slate-500">{item.amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3 text-xs">
              <span className="inline-flex items-center gap-2 font-semibold text-slate-600"><ShieldCheck size={15} className="text-ocean" /> Choose a safe destination</span>
              <span className="font-bold text-ocean">Next step <ArrowRight size={13} className="ml-1 inline" /></span>
            </div>
          </div>
          <a href="#tools" aria-label="Scroll to recovery tools" className="mx-auto mt-8 flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-white/70 hover:text-white">
            Explore the concept <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
