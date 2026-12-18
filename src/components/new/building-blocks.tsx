"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  BookOpen,
  Boxes,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  GitBranch,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "./chrome";
import { HostLogo } from "./host-logo";
import { primitives } from "@/lib/new-site";

/*
 * Five building blocks as story cards (Ample pattern): a pastel card with a headline, a small
 * working product UI rising from the bottom, and a "+" that opens the details.
 * The mock UIs use fixed colours so they read like product screenshots in either theme.
 * Every name and figure inside them is example data.
 */

/* ── Shared mock pieces ── */
function Frame({ title, dark = false, children }: { title?: React.ReactNode; dark?: boolean; children: React.ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-t-[20px] border text-left shadow-[0_24px_60px_-20px_rgba(17,17,16,0.35)] ${dark ? "border-white/10 bg-[#16161a] text-[#e9e9ee]" : "border-black/5 bg-white text-[#16161a]"}`}>
      <div className={`flex items-center gap-3 px-4 py-2.5 ${dark ? "bg-[#1f1f25]" : "bg-[#f1f0ec]"}`}>
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-2.5 w-2.5 rounded-full ${dark ? "bg-white/15" : "bg-black/12"}`} />
          ))}
        </span>
        {title && <span className={`min-w-0 flex-1 truncate text-[11px] ${dark ? "text-white/50" : "text-black/45"}`}>{title}</span>}
      </div>
      <div className="text-[12.5px]">{children}</div>
    </div>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={onChange} className={`relative h-5 w-9 shrink-0 rounded-full transition ${on ? "bg-[#16a34a]" : "bg-black/15"}`}>
      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
    </button>
  );
}

/* ── 1 · Namespaces: the acme namespace at a glance ── */
function NamespaceMock() {
  const [copied, setCopied] = useState(false);
  const rows = [
    { icon: Bot, label: "Agents", value: "4", note: "2 published" },
    { icon: Brain, label: "Memory", value: "1,284", note: "entries, per person" },
    { icon: BookOpen, label: "Knowledge", value: "3", note: "libraries" },
    { icon: KeyRound, label: "Keys", value: "6", note: "scoped grants" },
    { icon: Boxes, label: "Apps", value: "2", note: "on theorycloud.app" },
  ];
  return (
    <Frame title="control.theorycloud.ai/acme">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111110] text-[15px] font-bold text-[#f6e6b4]">A</span>
            <div>
              <div className="text-[15px] font-semibold leading-tight">acme</div>
              <div className="text-[11px] text-black/45">namespace · 3 owners</div>
            </div>
          </div>
          <div className="flex -space-x-2">
            {["#e9a23b", "#6d5dfc", "#2fa36b"].map((c, i) => (
              <span key={c} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white" style={{ background: c }}>
                {"SPR"[i]}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => {
            navigator.clipboard?.writeText("https://theorymcp.ai/acme/mcp");
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          }}
          className="mt-3 flex w-full items-center justify-between rounded-lg bg-[#f4f3ef] px-3 py-2 font-mono text-[11px] text-black/60 transition hover:bg-[#ecebe5]"
        >
          theorymcp.ai/acme/mcp
          <span className="flex items-center gap-1 text-black/45">{copied ? <Check size={12} /> : <Copy size={12} />} {copied ? "Copied" : "Copy"}</span>
        </button>
        <ul className="mt-3 divide-y divide-black/5">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center justify-between py-2">
              <span className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f6e6b4]/70 text-[#7a5a12]">
                  <r.icon size={14} />
                </span>
                <span className="font-medium">{r.label}</span>
              </span>
              <span className="text-right">
                <span className="font-semibold tabular-nums">{r.value}</span>
                <span className="ml-1.5 text-[11px] text-black/40">{r.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/* ── 2 · Progenitor: drafting in the host, publishing only on your say-so ── */
function ProgenitorMock() {
  const [state, setState] = useState<"ask" | "publishing" | "done" | "later">("ask");
  const publish = () => {
    setState("publishing");
    setTimeout(() => setState("done"), 900);
  };
  return (
    <Frame dark title={<span className="inline-flex items-center gap-1.5"><HostLogo host="Claude Code" size={12} /> Claude Code · ~/acme</span>}>
      <div className="space-y-2.5 p-4 font-mono text-[11.5px] leading-relaxed">
        <p className="text-white/45">&gt; help me build a support agent for merchants</p>
        <p>
          <span className="text-[#c4b5fd]">✻ progenitor</span> <span className="text-white/80">Drafted <b className="text-white">support-bot</b>. It answers from payments-policy and remembers each merchant.</span>
        </p>
        <div className="rounded-md bg-white/5 px-3 py-2 text-white/60">
          <div>+ agents/support-bot/agent.yaml</div>
          <div>+ agents/support-bot/knowledge.yaml</div>
        </div>
        <div className="rounded-xl border border-[#c4b5fd]/40 bg-[#c4b5fd]/10 p-3 font-sans">
          <AnimatePresence mode="wait">
            {state === "done" ? (
              <motion.p key="d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-[12.5px] text-[#86efac]">
                <Check size={14} /> Published support-bot v1 · authorized by you
              </motion.p>
            ) : state === "later" ? (
              <motion.p key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[12.5px] text-white/70">
                Kept as a draft. Nothing was published.{" "}
                <button onClick={() => setState("ask")} className="underline">Undo</button>
              </motion.p>
            ) : (
              <motion.div key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-[12.5px] text-white">Publish support-bot v1 to acme?</p>
                <div className="mt-2.5 flex gap-2">
                  <button onClick={publish} disabled={state === "publishing"} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[12px] font-semibold text-[#16161a] disabled:opacity-70">
                    {state === "publishing" && <Loader2 size={12} className="animate-spin" />} Authorize
                  </button>
                  <button onClick={() => setState("later")} className="rounded-lg px-3 py-1.5 text-[12px] text-white/70 hover:bg-white/10">
                    Not yet
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="text-white/40">self_install_plan · host installs are current</p>
      </div>
    </Frame>
  );
}

/* ── 3 · Agents: memory per person, knowledge, connections ── */
function AgentMock() {
  const [mail, setMail] = useState(true);
  const [gh, setGh] = useState(false);
  return (
    <Frame title="support-bot · acme">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#cfe3ec] text-[#1d4f66]">
              <Bot size={18} />
            </span>
            <div>
              <div className="text-[15px] font-semibold leading-tight">support-bot</div>
              <div className="text-[11px] text-black/45">v1 · published</div>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[10.5px] font-semibold text-[#15803d]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" /> Live
          </span>
        </div>
        <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-black/40">Remembers</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {[["Maria", 3], ["Dev", 5], ["Okafor & Co", 2]].map(([n, c]) => (
            <span key={n} className="rounded-full bg-[#f4f3ef] px-2.5 py-1 text-[11.5px]">
              {n} <span className="text-black/40">· {c}</span>
            </span>
          ))}
        </div>
        <p className="mt-3.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-black/40">Answers from</p>
        <div className="mt-1.5 flex items-center justify-between rounded-lg bg-[#f4f3ef] px-3 py-2">
          <span className="flex items-center gap-2">
            <BookOpen size={13} className="text-[#1d4f66]" /> payments-policy
          </span>
          <span className="text-[11px] text-black/40">cited 212×</span>
        </div>
        <p className="mt-3.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-black/40">Connected</p>
        <div className="mt-1.5 space-y-1.5">
          <div className="flex items-center justify-between rounded-lg border border-black/5 px-3 py-2">
            <span className="flex items-center gap-2"><Mail size={13} /> support@acme.example</span>
            <Toggle on={mail} onChange={() => setMail((v) => !v)} label="Mailbox connected" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-black/5 px-3 py-2">
            <span className="flex items-center gap-2"><GitBranch size={13} /> GitHub App</span>
            <Toggle on={gh} onChange={() => setGh((v) => !v)} label="GitHub App connected" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ── 4 · E2EE Cells: a private room on con.spir.ing ── */
function useCountdown(start: number) {
  const [left, setLeft] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : start)), 1000);
    return () => clearInterval(id);
  }, [start]);
  const d = Math.floor(left / 86400);
  const h = Math.floor((left % 86400) / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  return `${d}d ${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

function CellMock() {
  const left = useCountdown(1 * 86400 + 22 * 3600 + 14 * 60 + 9);
  const [sent, setSent] = useState(false);
  return (
    <Frame title="con.spir.ing · launch-room">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d8ead9] text-[#1f5a2c]">
              <Lock size={14} />
            </span>
            <div>
              <div className="text-[14px] font-semibold leading-tight">launch-room</div>
              <div className="text-[11px] text-black/45">3 people + 1 agent · fixed</div>
            </div>
          </div>
          <span className="rounded-full bg-[#f4f3ef] px-2 py-1 font-mono text-[10px] tabular-nums text-black/55">ends in {left}</span>
        </div>
        <div className="mt-4 space-y-2.5">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#f4f3ef] px-3 py-2">
            <span className="block text-[10.5px] font-semibold text-black/45">Ana</span>
            Pricing copy is final. Can someone draft the changelog?
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#1f5a2c] px-3 py-2 text-white">
            <span className="block text-[10.5px] font-semibold text-white/60">You</span>
            @release-agent please draft it from today&apos;s merges.
          </div>
          <AnimatePresence>
            {sent && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="max-w-[85%] rounded-2xl rounded-tl-md border border-[#6d5dfc]/25 bg-[#f1efff] px-3 py-2">
                <span className="flex items-center gap-1 text-[10.5px] font-semibold text-[#5546ff]">
                  <KeyRound size={10} /> release-agent · scoped to this cell
                </span>
                Draft ready: 6 changes. Only this cell can read it.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setSent(true)} disabled={sent} className="mt-3 flex w-full items-center justify-between rounded-xl border border-black/10 px-3 py-2 text-left text-black/45 transition enabled:hover:border-black/25">
          {sent ? "Encrypted on your device" : "Ask release-agent to reply"}
          <Send size={13} />
        </button>
      </div>
    </Frame>
  );
}

/* ── 5 · Hosted Apps: package → vet → approve → deploy, with a receipt ── */
function HostingMock() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const stages = ["Packaged", "Vetted", "Approved · single-use lease", "Deployed"];
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timers: number[] = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setStep(0);
      timers = stages.map((_, i) => window.setTimeout(() => setStep(i + 1), 500 + i * 650));
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  const done = step >= stages.length;
  return (
    <div ref={ref}>
      <Frame title="control.theorycloud.ai/acme/apps">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[15px] font-semibold leading-tight">status-page</div>
              <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-black/50">
                <span className={`h-1.5 w-1.5 rounded-full ${done ? "bg-[#16a34a]" : "bg-black/20"}`} /> acme-status.theorycloud.app
              </div>
            </div>
            <button onClick={() => setRun((r) => r + 1)} className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-black/50 hover:bg-black/5" aria-label="Replay deploy">
              <RotateCcw size={12} /> Replay
            </button>
          </div>
          <ol className="mt-4 space-y-1.5">
            {stages.map((s, i) => {
              const state = step > i ? "done" : step === i ? "now" : "wait";
              return (
                <li key={s} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 transition ${state === "done" ? "bg-[#fdf0e7]" : "bg-[#f7f6f3]"}`}>
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full ${state === "done" ? "bg-[#c2410c] text-white" : "border border-black/15 text-black/30"}`}>
                    {state === "done" ? <Check size={11} /> : state === "now" ? <Loader2 size={11} className="animate-spin" /> : null}
                  </span>
                  <span className={state === "wait" ? "text-black/40" : ""}>{s}</span>
                </li>
              );
            })}
          </ol>
          <div className={`mt-3 flex items-center justify-between rounded-lg border border-dashed px-3 py-2 font-mono text-[11px] transition ${done ? "border-[#c2410c]/40 text-black/60" : "border-black/10 text-black/30"}`}>
            <span>receipt rcpt_8f2c…e91</span>
            <span>{done ? "View" : "pending"}</span>
          </div>
        </div>
      </Frame>
    </div>
  );
}

/* ── Cards ── */
const cards = [
  { key: "Namespaces", tint: "bg-[#f6e6b4] dark:bg-[#3a3320]", title: "Everything your agents own, at one address.", sub: "A namespace holds your agents, memory, knowledge, keys and apps, plus the people you trust with them.", Mock: NamespaceMock },
  { key: "Progenitor", tint: "bg-[#ddd5f3] dark:bg-[#2c2742]", title: "The agent that builds your agents.", sub: "Draft with Progenitor right in your AI host. Nothing goes live until you say so.", Mock: ProgenitorMock },
  { key: "Agents", tint: "bg-[#cfe3ec] dark:bg-[#1f2f37]", title: "Agents that remember who they're helping.", sub: "Memory scoped to each person, answers from your own library, and a mailbox when they need one.", Mock: AgentMock },
  { key: "E2EE Cells", tint: "bg-[#d8ead9] dark:bg-[#1f3123]", title: "Private rooms where your agent is invited.", sub: "End-to-end encrypted cells with fixed members and an end date. Your agent joins with its own keys.", Mock: CellMock },
  { key: "Hosted Apps", tint: "bg-[#f5d9c8] dark:bg-[#3a2a22]", title: "Ship an app to a corner that's only yours.", sub: "Vetted, approved once, deployed to your own .theorycloud.app, with a receipt for every change.", Mock: HostingMock },
] as const;

function Card({ card }: { card: (typeof cards)[number] }) {
  const [open, setOpen] = useState(false);
  const p = primitives.find((x) => x.name === card.key)!;
  const external = p.href.startsWith("http");
  return (
    <article className={`relative flex h-[600px] w-[86vw] shrink-0 snap-start flex-col overflow-hidden rounded-[32px] sm:w-[440px] ${card.tint}`}>
      <div className="px-8 pt-9">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">{card.key}</span>
          <Badge status={p.status} />
        </div>
        <h3 className="mt-4 text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.035em]">{card.title}</h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink/70">{card.sub}</p>
      </div>
      <div className="mt-auto translate-y-6 px-8 pt-6 sm:px-10">
        <card.Mock />
      </div>

      {/* Details sheet behind the "+" */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
            className={`absolute inset-0 z-10 flex flex-col px-8 pb-24 pt-9 ${card.tint}`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">{card.key}</span>
            <h3 className="mt-4 text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.035em]">{p.line}</h3>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink/75">{p.body}</p>
            <div className="mt-6">
              <Badge status={p.status} />
            </div>
            <Link
              href={p.href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="mt-auto inline-flex items-center gap-1.5 self-start text-[15px] font-semibold underline underline-offset-4"
            >
              Learn more <ArrowRight size={15} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? `Close ${card.key} details` : `More about ${card.key}`}
        className="absolute bottom-6 right-6 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#111110] text-white shadow-xl transition hover:scale-105"
      >
        <Plus size={24} className={`transition ${open ? "rotate-45" : ""}`} />
      </button>
    </article>
  );
}

export function BuildingBlocks() {
  const track = useRef<HTMLDivElement>(null);
  const nudge = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * 456, behavior: "smooth" });
  return (
    <div>
      <div
        ref={track}
        // Cards start in line with the page's text column, then run off the right edge
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1rem,calc((100vw-72rem)/2))] pb-4 [scroll-padding-left:max(1rem,calc((100vw-72rem)/2))] [scrollbar-width:none] sm:px-[max(1.5rem,calc((100vw-72rem)/2))] sm:[scroll-padding-left:max(1.5rem,calc((100vw-72rem)/2))] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c) => (
          <Card key={c.key} card={c} />
        ))}
      </div>
      <div className="px-4 sm:px-6">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between">
        <p className="flex items-center gap-1.5 text-[13px] text-slate">
          <Sparkles size={13} /> Try them. The screens are interactive. Example data throughout.
        </p>
        <div className="flex gap-2">
          <button onClick={() => nudge(-1)} aria-label="Previous building block" className="flex h-11 w-11 items-center justify-center rounded-full bg-paper transition hover:bg-mist">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => nudge(1)} aria-label="Next building block" className="flex h-11 w-11 items-center justify-center rounded-full bg-paper transition hover:bg-mist">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
