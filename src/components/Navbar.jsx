import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Recovery tools", href: "#tools" },
  { label: "Use cases", href: "#use-cases" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10" aria-label="Main navigation">
        <a href="#top" className="group flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean" onClick={closeMenu}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-sm font-extrabold tracking-tight text-mint">R</span>
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">reclaim<span className="text-ocean">.</span></span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-ink">
              {link.label}
            </a>
          ))}
          <a href="#get-started" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-ocean">
            Get started <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-ink md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-slate-200 bg-white px-5 py-4 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-slate-50">
                {link.label}
              </a>
            ))}
            <a href="#get-started" onClick={closeMenu} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-bold text-white">
              Get started <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
