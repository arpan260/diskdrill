import { ArrowRight, Check, Smartphone, Tablet, Usb } from "lucide-react";

const devices = [
  { icon: Smartphone, label: "Phones" },
  { icon: Tablet, label: "Tablets" },
  { icon: Usb, label: "Memory cards" },
];

export default function MobileRecovery() {
  return (
    <section className="mobile-backdrop relative isolate overflow-hidden px-5 py-20 text-white sm:px-8 lg:py-28">
      <div className="absolute -right-24 top-10 -z-10 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.95fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <div className="mx-auto max-w-lg rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
            <div className="rounded-[1.5rem] bg-slate-950/50 p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-200">Device checklist</p>
                  <h3 className="mt-2 font-display text-xl font-extrabold">Before you begin</h3>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-mint"><Smartphone size={21} /></span>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  "Stop using the device if files were just deleted",
                  "Check backups and recently deleted folders",
                  "Connect the device without changing its contents",
                ].map((step, index) => (
                  <div key={step} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-xs font-extrabold text-ink">{index + 1}</span>
                    <p className="text-sm leading-6 text-slate-100">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-200/10 p-4 text-amber-50">
                <Check size={17} className="mt-0.5 shrink-0 text-amber-200" />
                <p className="text-xs leading-5">Recovery depends on the device, file system, and what happened after deletion. No result can be guaranteed.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-mint">Phones, tablets & removable media</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] sm:text-4xl lg:text-5xl">Small devices. Big memories.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-200">
            Photos and documents often live across several devices. Start with the simplest checks, then explore recovery options that fit the device and situation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {devices.map((device) => {
              const Icon = device.icon;
              return (
                <span key={device.label} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur">
                  <Icon size={16} className="text-mint" /> {device.label}
                </span>
              );
            })}
          </div>
          <a href="#use-cases" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-ink transition hover:bg-mint">
            Find your scenario <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
