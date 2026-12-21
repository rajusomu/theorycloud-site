"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Bot,
  Boxes,
  Brain,
  Check,
  Copy,
  GitBranch,
  KeyRound,
  LifeBuoy,
  Lock,
  Mail,
  Moon,
  Package,
  Receipt,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Timer,
  Users,
} from "lucide-react";
import { Badge } from "./chrome";
import { HostLogo } from "./host-logo";
import { bootstrap, deeper, helpQuestions, hosts, type Host } from "@/lib/new-site";

/* ── Host chips in the hero: pick your host, jump to its bootstrap ── */
export const HOST_EVENT = "tc:select-host";

export function HostChips() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {hosts.map((h) => (
        <a
          key={h}
          href="#how"
          onClick={() => window.dispatchEvent(new CustomEvent(HOST_EVENT, { detail: h }))}
          className="group inline-flex items-center gap-2 rounded-full bg-paper py-2 pl-2.5 pr-4 text-[14px] font-medium shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white ring-1 ring-black/5">
            <HostLogo host={h} size={15} />
          </span>
          {h === "Vibe" ? "Mistral Vibe" : h}
        </a>
      ))}
    </div>
  );
}

/* ── Host switcher: the bootstrap you paste into your AI host (Journey B) ── */
const runLines = (host: Host) => [
  { text: `› ${host} found theorymcp`, tone: "dim" },
  { text: "› Opening Theory Cloud sign-in…", tone: "dim" },
  { text: "✓ Signed in. Access scoped to your namespace", tone: "ok" },
  { text: "✓ Progenitor installed. Say hi to get started", tone: "ok" },
];

export function BootstrapSwitcher() {
  const [host, setHost] = useState<Host>("Claude Code");
  const [copied, setCopied] = useState(false);
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const snippet = bootstrap[host];

  // Hero chips select a host here
  useEffect(() => {
    const on = (e: Event) => {
      const h = (e as CustomEvent<Host>).detail;
      if (hosts.includes(h)) setHost(h);
    };
    window.addEventListener(HOST_EVENT, on);
    return () => window.removeEventListener(HOST_EVENT, on);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Replay the connection run whenever the host changes or the block scrolls into view
  useEffect(() => {
    setShown(0);
    if (!visible || !snippet) return;
    const timers = runLines(host).map((_, i) => window.setTimeout(() => setShown(i + 1), 700 + i * 750));
    return () => timers.forEach(clearTimeout);
  }, [host, visible, snippet]);

  return (
    <div ref={ref} className="overflow-hidden rounded-[22px] bg-[#0d0f1c] text-white shadow-2xl shadow-black/15">
      <div role="tablist" aria-label="AI host" className="flex overflow-x-auto border-b border-white/10 [scrollbar-width:none]">
        {hosts.map((h) => (
          <button
            key={h}
            role="tab"
            aria-selected={h === host}
            onClick={() => {
              setHost(h);
              setCopied(false);
            }}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-[13px] transition ${h === host ? "border-white text-white" : "border-transparent text-white/50 hover:text-white/80"}`}
          >
            <span className={`flex h-5 w-5 items-center justify-center rounded-md bg-white transition ${h === host ? "" : "opacity-60"}`}>
              <HostLogo host={h} size={13} />
            </span>
            {h === "Vibe" ? "Mistral Vibe" : h}
          </button>
        ))}
      </div>
      {snippet ? (
        <>
          <div className="flex items-center justify-between px-5 pt-3">
            <span className="font-mono text-[11px] text-white/40">{snippet.file}</span>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(snippet.code);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] text-white/60 hover:bg-white/10 hover:text-white"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto px-5 pb-4 pt-2 font-mono text-[12.5px] leading-[1.75] text-white/85">{snippet.code}</pre>
          <div className="min-h-[124px] border-t border-white/10 bg-white/[0.03] px-5 py-4 font-mono text-[12px] leading-[1.9]" aria-live="polite">
            {runLines(host).slice(0, shown).map((l) => (
              <motion.div key={l.text} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className={l.tone === "ok" ? "text-[#86efac]" : "text-white/50"}>
                {l.text}
              </motion.div>
            ))}
            {shown < 4 && <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-white/60" />}
          </div>
        </>
      ) : (
        <div className="flex min-h-[300px] flex-col items-start justify-center gap-3 px-6 py-10 text-[14px] text-white/60">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
            <HostLogo host={host} size={24} />
          </span>
          Setup steps for Mistral Vibe are on the way. {/* TODO(confirm): Vibe bootstrap */}
        </div>
      )}
    </div>
  );
}

/* ── Visuals for each "go deeper" tab ── */
function BuildVisual() {
  const parts = [
    { icon: Brain, label: "Memory" },
    { icon: BookOpen, label: "Knowledge" },
    { icon: Mail, label: "Mailbox" },
    { icon: GitBranch, label: "GitHub App" },
  ];
  return (
    <div className="flex flex-col items-center gap-2.5 text-[13px]">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#0d0f1c] px-3.5 py-2 font-medium text-white">
        <Sparkles size={14} className="text-[#c4b5fd]" /> Progenitor drafts
      </span>
      <span className="h-5 w-px bg-ink/20" />
      <div className="w-full max-w-[300px] rounded-2xl bg-white p-4 text-[#16161a] shadow-lg shadow-black/5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-semibold"><Bot size={15} /> support-bot</span>
          <span className="rounded-full bg-[#f4f3ef] px-2 py-0.5 text-[10.5px] text-black/50">draft</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {parts.map((x) => (
            <span key={x.label} className="flex items-center gap-1.5 rounded-lg bg-[#f4f3ef] px-2 py-1.5 text-[11.5px]">
              <x.icon size={12} /> {x.label}
            </span>
          ))}
        </div>
      </div>
      <span className="h-5 w-px bg-ink/20" />
      <span className="inline-flex items-center gap-2 rounded-full bg-[#dcfce7] px-3.5 py-2 font-medium text-[#15803d]">
        <Check size={14} /> You authorize · published
      </span>
    </div>
  );
}

function HostingVisual() {
  const stages: { icon: typeof Package; label: string; state: "done" | "gated" }[] = [
    { icon: Package, label: "Package", state: "done" },
    { icon: ShieldCheck, label: "Vet", state: "done" },
    { icon: KeyRound, label: "Approve", state: "gated" },
    { icon: Rocket, label: "Deploy", state: "gated" },
    { icon: Receipt, label: "Receipt", state: "done" },
  ];
  return (
    <div>
      <div className="relative grid grid-cols-5 gap-1">
        <span className="absolute left-[10%] right-[10%] top-6 h-px bg-ink/20" aria-hidden />
        {stages.map((st) => (
          <div key={st.label} className="relative flex flex-col items-center gap-2 text-center">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                st.state === "done" ? "bg-[#0d0f1c] text-white" : "border-2 border-dashed border-[#ea580c]/60 bg-[#fff7ed] text-[#ea580c]"
              }`}
            >
              <st.icon size={19} />
            </span>
            <span className="text-[12px] font-medium">{st.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-2 text-[12.5px]">
        <div className="flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-[#16161a] shadow-sm">
          <span className="flex items-center gap-2 font-mono"><span className="h-2 w-2 rounded-full bg-[#16a34a]" /> acme-status.theorycloud.app</span>
          <ArrowUpRight size={13} className="text-black/40" />
        </div>
        <div className="flex items-center justify-between rounded-xl border border-dashed border-ink/20 px-4 py-2.5 font-mono text-[11.5px] text-slate">
          <span>rcpt_8f2c…e91</span>
          <span>single-use lease ✓</span>
        </div>
      </div>
    </div>
  );
}

function RoomsVisual() {
  const members = [
    { label: "You", angle: -90 },
    { label: "Ana", angle: 30 },
    { label: "Agent", angle: 150, agent: true },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[280px]">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="10" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="#14b8a6" strokeWidth="10" strokeLinecap="round" strokeDasharray="490" strokeDashoffset="160" transform="rotate(-90 100 100)" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Lock size={22} className="text-[#0d9488]" />
        <span className="mt-1 text-[13px] font-semibold">E2EE cell</span>
        <span className="flex items-center gap-1 font-mono text-[10.5px] text-slate"><Timer size={11} /> 2d left</span>
      </div>
      {members.map((m) => {
        const x = 50 + 39 * Math.cos((m.angle * Math.PI) / 180);
        const y = 50 + 39 * Math.sin((m.angle * Math.PI) / 180);
        return (
          <span
            key={m.label}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium shadow-sm ${m.agent ? "bg-[#ede9ff] text-[#5546ff]" : "bg-white text-[#16161a]"}`}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {m.agent ? <KeyRound size={11} /> : <Smartphone size={11} />} {m.label}
          </span>
        );
      })}
    </div>
  );
}

function EventsVisual() {
  const rows = [
    { t: "09:12", e: "Cell message" },
    { t: "11:40", e: "Member joined" },
    { t: "14:03", e: "Cell archived" },
  ];
  return (
    <div className="text-[13px]">
      <div className="flex items-center justify-between font-mono text-[11px] text-slate">
        <span className="flex items-center gap-1.5"><Moon size={12} /> while you were away</span>
        <span>no listener</span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[#16161a] shadow-sm">
            <span><span className="mr-2 font-mono text-[11px] text-black/40">{r.t}</span>{r.e}</span>
            <span className="h-2 w-2 rounded-full bg-[#7a5cff]" />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#0d0f1c] px-3.5 py-2.5 text-white">
        <Sun size={14} className="text-[#fcd34d]" /> Session starts: 3 swept, reconciled
      </div>
    </div>
  );
}

function TeamsVisual() {
  const people = [
    { n: "You", role: "Owner", c: "#e9a23b", lock: true },
    { n: "Sam", role: "Owner", c: "#6d5dfc" },
    { n: "Priya", role: "Invited", c: "#2fa36b" },
    { n: "Release bot", role: "Grant", c: "#0ea5e9", bot: true },
  ];
  return (
    <div className="space-y-1.5 text-[13px]">
      {people.map((p) => (
        <div key={p.n} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[#16161a] shadow-sm">
          <span className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ background: p.c }}>
              {p.bot ? <Bot size={14} /> : p.n[0]}
            </span>
            <span className="font-medium">{p.n}</span>
            {p.lock && <span title="Last-owner protection"><ShieldCheck size={13} className="text-[#16a34a]" /></span>}
          </span>
          <span className="rounded-full bg-[#f4f3ef] px-2 py-0.5 text-[11px]">{p.role}</span>
        </div>
      ))}
      <div className="flex items-center gap-2 rounded-xl border border-dashed border-ink/20 px-3.5 py-2.5 text-slate">
        <LifeBuoy size={14} /> Lost a passkey? Backup codes or staff help.
      </div>
    </div>
  );
}

const deepMeta: Record<string, { icon: typeof Sparkles; tint: string; Visual: () => React.JSX.Element }> = {
  build: { icon: Sparkles, tint: "bg-[#ddd5f3] dark:bg-[#2c2742]", Visual: BuildVisual },
  rooms: { icon: Lock, tint: "bg-[#d8ead9] dark:bg-[#1f3123]", Visual: RoomsVisual },
  events: { icon: Bell, tint: "bg-[#cfe3ec] dark:bg-[#1f2f37]", Visual: EventsVisual },
  hosting: { icon: Boxes, tint: "bg-[#f5d9c8] dark:bg-[#3a2a22]", Visual: HostingVisual },
  teams: { icon: Users, tint: "bg-[#f6e6b4] dark:bg-[#3a3320]", Visual: TeamsVisual },
};

/* ── Go deeper: one tabbed band for journeys C–G ── */
export function GoDeeper() {
  const [active, setActive] = useState(0);
  const d = deeper[active];
  const meta = deepMeta[d.id];
  return (
    <div>
      <div role="tablist" aria-label="Go deeper" className="flex gap-1 overflow-x-auto rounded-full bg-mist p-1 [scrollbar-width:none]">
        {deeper.map((x, i) => {
          const Icon = deepMeta[x.id].icon;
          return (
            <button
              key={x.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`relative flex shrink-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-medium transition ${i === active ? "text-ink" : "text-ink/55 hover:text-ink"}`}
            >
              {i === active && <motion.span layoutId="deeper-pill" className="absolute inset-0 rounded-full bg-paper shadow-sm" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}
              <Icon size={15} className="relative" />
              <span className="relative">{x.tab}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={d.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid gap-3 lg:grid-cols-[1fr_1fr] [&>*]:min-w-0"
        >
          <div className="flex flex-col rounded-[28px] bg-paper p-7 sm:p-10">
            <h3 className="display text-[1.7rem] sm:text-[2.2rem]">{d.title}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-slate">{d.body}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {d.steps.map((s, i) => (
                <li key={s.label} className="inline-flex items-center gap-2 rounded-full bg-mist py-1.5 pl-2 pr-3 text-[13.5px] font-medium">
                  {d.id === "hosting" ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink font-mono text-[10px] text-porcelain">{i + 1}</span>
                  ) : (
                    <Check size={14} className="text-iris" />
                  )}
                  {s.label}
                  {s.status && s.status !== "live" && <Badge status={s.status} />}
                </li>
              ))}
            </ul>
            <Link
              href={d.more.href}
              {...(d.more.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="mt-auto inline-flex items-center gap-1.5 self-start pt-8 text-[15px] font-semibold underline underline-offset-4"
            >
              {d.more.label} <ArrowRight size={15} />
            </Link>
          </div>
          <div className={`flex items-center justify-center rounded-[28px] p-7 sm:p-10 ${meta.tint}`}>
            <div className="w-full max-w-[380px]">
              <meta.Visual />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Help is built in (Journey H): grounded answers, shown as help cards, not a chat ── */
export function BuiltInHelp() {
  const [pick, setPick] = useState(0);
  const h = helpQuestions[pick];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] [&>*]:min-w-0">
      <ul className="flex flex-col gap-2">
        {helpQuestions.map((x, i) => (
          <li key={x.q}>
            <button
              onClick={() => setPick(i)}
              aria-pressed={i === pick}
              className={`w-full rounded-2xl px-5 py-4 text-left text-[15px] font-medium transition ${i === pick ? "bg-[#0d0f1c] text-white" : "bg-paper hover:bg-mist"}`}
            >
              {x.q}
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence mode="wait">
        <motion.article
          key={h.q}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-[24px] bg-paper p-6 sm:p-8"
          aria-live="polite"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">Answer from your agent</p>
          <h3 className="mt-3 text-[1.25rem] font-semibold tracking-[-0.02em]">{h.q}</h3>
          <ol className="mt-5 space-y-3">
            {h.answer.map((a, i) => (
              <li key={a} className="flex gap-3 text-[15px] leading-relaxed">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-iris-soft font-mono text-[11px] text-iris">{i + 1}</span>
                {a}
              </li>
            ))}
          </ol>
          <p className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-mist px-3 py-1.5 font-mono text-[11.5px] text-slate">
            <BookOpen size={12} /> {h.source}
          </p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
