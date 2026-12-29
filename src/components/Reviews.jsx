import { CircleCheck, Eye, ShieldCheck } from "lucide-react";

const principles = [
  {
    icon: Eye,
    title: "Understand before acting",
    copy: "See the situation clearly and review your options before making changes.",
    label: "CLARITY FIRST",
  },
  {
    icon: ShieldCheck,
    title: "Treat source data carefully",
    copy: "Whenever possible, avoid writing new data to the storage you are trying to recover from.",
    label: "PRESERVE THE SOURCE",
  },
  {
    icon: CircleCheck,
    title: "Be honest about outcomes",
    copy: "Recovery varies by device and circumstances. A helpful guide should set realistic expectations.",
    label: "NO GUARANTEES",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="page-section bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-ocean">Our approach</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] text-ink sm:text-4xl">Good recovery guidance starts with trust.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Reclaim is a fictional product concept. Instead of invented customer testimonials or success rates, the experience is built around clear expectations and careful choices.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <article key={principle.title} className="rounded-3xl border border-slate-200 bg-paper p-6 sm:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ocean shadow-sm"><Icon size={22} /></span>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-ink">{principle.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">{principle.copy}</p>
                <p className="mt-5 border-t border-slate-200 pt-4 text-[10px] font-extrabold tracking-[.16em] text-ocean">{principle.label}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
