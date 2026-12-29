import { useMemo, useState } from "react";
import { ArrowUpRight, FileImage, FileText, HardDrive, Smartphone } from "lucide-react";

const scenarios = [
  {
    name: "Photos & video",
    category: "media",
    icon: FileImage,
    title: "A missing photo folder",
    description: "Check recently deleted albums and cloud backups first. If you continue, avoid saving new files to the same storage.",
    steps: ["Check device and cloud trash", "Pause new captures or downloads", "Preview before restoring elsewhere"],
    tone: "from-cyan-100 to-sky-50",
  },
  {
    name: "Documents",
    category: "documents",
    icon: FileText,
    title: "A document that vanished",
    description: "Look in the app’s recovery folder, version history, and automatic backups before scanning the storage.",
    steps: ["Search by file name and type", "Review version history", "Keep recovered copies separate"],
    tone: "from-violet-100 to-indigo-50",
  },
  {
    name: "External drives",
    category: "drives",
    icon: HardDrive,
    title: "An external drive won’t open",
    description: "Try a different cable or port once. If it clicks, disconnects repeatedly, or feels unusually hot, stop and seek specialist help.",
    steps: ["Check cable and connection", "Avoid formatting prompts", "Pause if the drive sounds unusual"],
    tone: "from-emerald-100 to-teal-50",
  },
  {
    name: "Phones & tablets",
    category: "mobile",
    icon: Smartphone,
    title: "A mobile file is missing",
    description: "Review device backups, synced services, and recently deleted folders before trying recovery options.",
    steps: ["Check recently deleted folders", "Review synced device backups", "Avoid installing tools on the device"],
    tone: "from-amber-100 to-orange-50",
  },
];

export default function CaseStudies() {
  const [activeScenario, setActiveScenario] = useState("media");
  const active = useMemo(
    () => scenarios.find((scenario) => scenario.category === activeScenario) ?? scenarios[0],
    [activeScenario],
  );
  const Icon = active.icon;

  return (
    <section id="use-cases" className="page-section case-backdrop px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-ocean">Start with what happened</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] text-ink sm:text-4xl lg:text-5xl">A useful next step for your situation.</h2>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">Choose a scenario to see a short, practical checklist. These are general pointers, not a promise of recovery.</p>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Choose a recovery scenario">
          {scenarios.map((scenario) => {
            const TabIcon = scenario.icon;
            const isActive = scenario.category === activeScenario;
            return (
              <button
                type="button"
                key={scenario.category}
                aria-pressed={isActive}
                onClick={() => setActiveScenario(scenario.category)}
                className="scenario-tab inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/85 px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-ocean hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
              >
                <TabIcon size={16} /> {scenario.name}
              </button>
            );
          })}
        </div>

        <article className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-soft md:grid-cols-[.8fr_1.2fr]">
          <div className={`flex min-h-[260px] flex-col justify-between bg-gradient-to-br ${active.tone} p-7 sm:p-9`}>
            <div className="flex items-center justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/80 text-ocean shadow-sm"><Icon size={26} /></span>
              <span className="font-display text-sm font-extrabold tracking-[.16em] text-ink/40">FIELD NOTE</span>
            </div>
            <div className="mt-12">
              <p className="text-xs font-extrabold uppercase tracking-[.17em] text-ocean">{active.name}</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{active.title}</h3>
            </div>
          </div>
          <div className="p-7 sm:p-9">
            <p className="text-base leading-7 text-muted">{active.description}</p>
            <ol className="mt-6 space-y-4">
              {active.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-extrabold text-ocean">{index + 1}</span>
                  <span className="pt-1 text-sm font-semibold leading-5 text-ink">{step}</span>
                </li>
              ))}
            </ol>
            <a href="#reviews" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-ocean hover:text-ink">
              Read the recovery principles <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
