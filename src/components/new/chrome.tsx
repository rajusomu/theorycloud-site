"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { LogoMark } from "../logo";
import { ThemeToggle } from "../theme";
import { maturityLabel, newLinks, type Maturity } from "@/lib/new-site";

/* One maturity system for the whole page: solid = live, outlined = preview, dashed = coming/gated */
export function Badge({ status, className = "" }: { status: Maturity; className?: string }) {
  const style = {
    live: "border-transparent bg-verified/15 text-verified",
    preview: "border-iris/40 text-iris",
    coming: "border-dashed border-line text-slate",
    gated: "border-dashed border-apricot/60 text-[#b8602e] dark:text-apricot",
  }[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${style} ${className}`}>
      {status === "live" && <span className="h-1.5 w-1.5 rounded-full bg-verified" />}
      {maturityLabel[status]}
    </span>
  );
}

const navLinks = [
  { label: "Platform", href: "#primitives" },
  { label: "How it works", href: "#how" },
  { label: "Ethos", href: "#ethos" },
  { label: "Docs", href: newLinks.docs, external: true },
];

export function NewHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // Transparent over the hero; the bar gets its background once the hero has scrolled away
    const on = () => {
      const hero = document.getElementById("hero");
      const end = hero ? hero.offsetTop + hero.offsetHeight - 64 : 8;
      setScrolled(window.scrollY > end);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition ${scrolled ? "border-b border-line bg-porcelain/85 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/new" className="inline-flex items-center gap-1.5 text-ink" aria-label="Theory Cloud home">
          <LogoMark size={28} />
          <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">Theory Cloud</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link key={l.label} href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})} className="rounded-full px-3 py-2 text-sm text-ink/70 hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href={newLinks.logIn} className="hidden px-2 text-sm text-ink/70 hover:text-ink sm:inline">
            Log in
          </Link>
          <Link href={newLinks.signUp} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-porcelain transition hover:opacity-85">
            Sign up
          </Link>
          <button className="rounded-full p-2 md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-porcelain px-4 pb-5 md:hidden">
          {[...navLinks, { label: "Log in", href: newLinks.logIn, external: false }].map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-[15px] font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

/* Sticky pill: appears after the hero, hides near the footer */
export function StickyPill() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 420;
      setShow(window.scrollY > 640 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 transition duration-300 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3 rounded-full bg-[#111110] py-1.5 pl-4 pr-1.5 text-white shadow-2xl shadow-black/25 ring-1 ring-white/10">
        <span className="whitespace-nowrap font-mono text-[12px] text-white/80">
          <span className="sm:hidden">Bring your agent.</span>
          <span className="hidden sm:inline">Bring the agent you already use.</span>
        </span>
        <Link href={newLinks.signUp} tabIndex={show ? 0 : -1} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#111110]">
          Sign up <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}

export function NewFooter() {
  const cols = [
    { title: "Product", items: [["Namespaces", "#primitives"], ["Progenitor", "#primitives"], ["E2EE Cells", "#deeper"], ["Hosted Apps", "#deeper"]] },
    { title: "Developers", items: [["Framework docs", newLinks.docs], ["GitHub", newLinks.github], ["Status", "#"]] }, // TODO(confirm) status page
    { title: "Company", items: [["The Aspiring Ethos", newLinks.ethos], ["con.spir.ing", newLinks.conspiring], ["Talk to us", newLinks.talk]] },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="inline-flex items-center gap-1.5">
            <LogoMark size={26} />
            <span className="font-semibold tracking-[-0.02em]">Theory Cloud</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-slate">A home for your agents, run by you.</p>
          <div className="mt-5 flex gap-3 text-sm">
            <Link href={newLinks.signUp} className="font-semibold underline underline-offset-4">Sign up</Link>
            <Link href={newLinks.logIn} className="text-slate hover:text-ink">Log in</Link>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.items.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="inline-flex items-center gap-1 text-ink/80 hover:text-ink">
                    {label} {href.startsWith("http") && <ArrowUpRight size={12} className="text-slate" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate sm:flex-row sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} Theory Cloud</span>
          <span className="flex gap-4">
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/terms" className="hover:text-ink">Terms</Link>
            <Link href="/security" className="hover:text-ink">Security</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
