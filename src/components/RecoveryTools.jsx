import { ArrowUpRight, Database, FileImage, FolderOpen, HeartPulse, ScanSearch, ShieldCheck, Sparkles } from "lucide-react";

const tools = [
  {
    icon: ScanSearch,
    number: "01",
    title: "Scan with care",
    copy: "Explore a storage device without rushing into changes. A calm workflow starts with understanding what is still visible.",
    label: "START WITH A SCAN",
    tint: "bg-cyan-50 text-cyan-800",
  },
  {
    icon: FileImage,
    number: "02",
    title: "Preview what matters",
    copy: "Review file names, formats, and previews when available, so you can focus on the files you actually need.",
    label: "REVIEW BEFORE RESTORE",
    tint: "bg-violet-50 text-violet-800",
  },
  {
    icon: FolderOpen,
    number: "03",
    title: "Choose a safe place",
    copy: "Plan to save recovered files somewhere different from the source device to avoid overwriting data you may need.",
    label: "KEEP SOURCE UNCHANGED",
    tint: "bg-emerald-50 text-emerald-800",
  },
  {
    icon: HeartPulse,
    number: "04",
    title: "Check device health",
    copy: "If a drive makes unusual noises or repeatedly disconnects, stop using it and consider professional assistance.",
    label: "KNOW WHEN TO PAUSE",
    tint: "bg-amber-50 text-amber-900",
  },
];

export default function RecoveryTools() {
  return (
    <>
      <section id="how-it-works" className="page-section bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-ocean">A thoughtful recovery path</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] text-ink sm:text-4xl lg:text-5xl">Less guesswork. More confidence in every step.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Start with a clear picture of the situation. Then decide what to do next, with your original data treated carefully along the way.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <article key={tool.number} className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <div className="flex items-center justify-between">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tool.tint}`}><Icon size={22} strokeWidth={1.8} /></span>
                    <span className="font-display text-sm font-extrabold text-slate-300">{tool.number}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-ink">{tool.title}</h3>
                  <p className="mt-3 min-h-[102px] text-sm leading-6 text-muted">{tool.copy}</p>
                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-[10px] font-extrabold tracking-[.14em] text-ocean">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500" /> {tool.label}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="tools" className="page-section tools-backdrop overflow-hidden px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-ocean"><Sparkles size={15} /> Built around your files</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] text-ink sm:text-4xl lg:text-5xl">One place to make sense of the options.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted">
              Different situations call for different next steps. Reclaim brings the basics together in one approachable, easy-to-follow experience.
            </p>
            <a href="#use-cases" className="mt-7 inline-flex items-center gap-2 font-bold text-ocean hover:text-ink">
              Browse common scenarios <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Database, title: "Drive overview", text: "See a simple summary of the selected storage device.", color: "bg-sky-50 text-sky-800" },
              { icon: FileImage, title: "File preview", text: "Inspect supported file previews before making a choice.", color: "bg-violet-50 text-violet-800" },
              { icon: ShieldCheck, title: "Safer workflow", text: "Clear reminders help you avoid writing back to the source.", color: "bg-emerald-50 text-emerald-800" },
              { icon: HeartPulse, title: "Health signals", text: "Know when a device may need a specialist's attention.", color: "bg-amber-50 text-amber-900" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur-lg transition hover:-translate-y-0.5 hover:bg-white">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${item.color}`}><Icon size={19} /></span>
                  <h3 className="mt-4 font-display text-base font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
