"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Check, Copy, KeyRound, Lock, Smartphone, Timer, Users } from "lucide-react";
import { Badge } from "./chrome";
import { bootstrap, deeper, helpQuestions, hosts, type Host } from "@/lib/new-site";

/* ── Host switcher: the bootstrap you paste into your AI host (Journey B) ── */
export function BootstrapSwitcher() {
  const [host, setHost] = useState<Host>("Claude Code");
  const [copied, setCopied] = useState(false);
  const snippet = bootstrap[host];
  return (
    <div className="overflow-hidden rounded-[22px] bg-[#111110] text-white shadow-2xl shadow-black/15">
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
            className={`shrink-0 border-b-2 px-4 py-3 text-[13px] transition ${h === host ? "border-white text-white" : "border-transparent text-white/50 hover:text-white/80"}`}
          >
            {h}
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
          <pre className="overflow-x-auto px-5 pb-6 pt-2 font-mono text-[12.5px] leading-[1.75] text-white/85">{snippet.code}</pre>
        </>
      ) : (
        <div className="px-5 py-10 text-[14px] text-white/60">
          Bootstrap instructions for {host} are on the way. {/* TODO(confirm): Vibe bootstrap */}
          <Link href="#faq" className="ml-1 underline underline-offset-4">See supported hosts</Link>
        </div>
      )}
    </div>
  );
}

/* ── Small diagrams for each "go deeper" tab ── */
function Diagram({ id }: { id: string }) {
  if (id === "rooms") {
    const members = [
      { label: "You", angle: -90 },
      { label: "Ana", angle: 30 },
      { label: "Agent", angle: 150, agent: true },
    ];
    return (
      <div className="relative mx-auto aspect-square w-full max-w-[300px]">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="10" />
          {/* lifetime ring: the cell has a set TTL */}
          <circle cx="100" cy="100" r="78" fill="none" stroke="#5546ff" strokeWidth="10" strokeLinecap="round" strokeDasharray="490" strokeDashoffset="160" transform="rotate(-90 100 100)" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <Lock size={22} className="text-iris" />
          <span className="mt-1 text-[13px] font-semibold">E2EE cell</span>
          <span className="flex items-center gap-1 font-mono text-[10.5px] text-slate">
            <Timer size={11} /> 2d left
          </span>
        </div>
        {members.map((m) => {
          const r = 39;
          const x = 50 + r * Math.cos((m.angle * Math.PI) / 180);
          const y = 50 + r * Math.sin((m.angle * Math.PI) / 180);
          return (
            <span
              key={m.label}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] font-medium shadow-sm ${m.agent ? "border-iris/40 bg-iris-soft text-iris" : "border-line bg-paper"}`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {m.agent ? <KeyRound size={11} /> : <Smartphone size={11} />} {m.label}
            </span>
          );
        })}
      </div>
    );
  }
  if (id === "events") {
    const rows = [
      { t: "09:12", e: "Cell message", state: "queued" },
      { t: "11:40", e: "Member joined", state: "queued" },
      { t: "14:03", e: "Cell archived", state: "queued" },
    ];
    return (
      <div className="rounded-2xl border border-line bg-paper p-4 text-[13px]">
        <div className="flex items-center justify-between font-mono text-[11px] text-slate">
          <span>event state · you</span>
          <span>no listener running</span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {rows.map((r) => (
            <li key={r.t} className="flex items-center justify-between rounded-lg bg-mist px-3 py-2">
              <span>
                <span className="mr-2 font-mono text-[11px] text-slate">{r.t}</span>
                {r.e}
              </span>
              <span className="font-mono text-[10.5px] text-slate">{r.state}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-iris/30 bg-iris-soft px-3 py-2 text-iris">
          <Check size={14} /> Session started: swept 3 events, reconciled
        </div>
      </div>
    );
  }
  if (id === "teams") {
    const people = [
      { n: "You", role: "Owner", note: "last owner protected" },
      { n: "Sam", role: "Owner", note: "" },
      { n: "Priya", role: "Member", note: "invited · pending" },
      { n: "Release bot", role: "Grant", note: "revocable" },
    ];
    return (
      <div className="rounded-2xl border border-line bg-paper p-4 text-[13px]">
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] text-slate">
          <Users size={12} /> acme namespace
        </div>
        {people.map((p) => (
          <div key={p.n} className="flex items-center justify-between border-b border-line py-2.5 last:border-0">
            <span className="font-medium">{p.n}</span>
            <span className="flex items-center gap-2">
              {p.note && <span className="hidden text-[11.5px] text-slate sm:inline">{p.note}</span>}
              <span className="rounded-full bg-mist px-2 py-0.5 text-[11px]">{p.role}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null; // build and hosting use the step rail itself as the diagram
}

/* ── Go deeper: one tabbed band for journeys C–G ── */
export function GoDeeper() {
  const [active, setActive] = useState(0);
  const d = deeper[active];
  const rail = d.id === "build" || d.id === "hosting";
  return (
    <div>
      <div role="tablist" aria-label="Go deeper" className="flex gap-1 overflow-x-auto rounded-full bg-mist p-1 [scrollbar-width:none]">
        {deeper.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative shrink-0 flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-medium transition ${i === active ? "text-ink" : "text-ink/55 hover:text-ink"}`}
          >
            {i === active && <motion.span layoutId="deeper-pill" className="absolute inset-0 rounded-full bg-paper shadow-sm" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}
            <span className="relative">{x.tab}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={d.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className={`mt-6 grid gap-8 rounded-[28px] bg-paper p-6 sm:p-10 ${rail ? "" : "lg:grid-cols-[1fr_0.9fr]"} [&>*]:min-w-0`}
        >
          <div>
            <h3 className="display text-[1.7rem] sm:text-[2.3rem]">{d.title}</h3>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-slate">{d.body}</p>

            {rail ? (
              <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {d.steps.map((s, i) => (
                  <li key={s.label} className="flex flex-col justify-between gap-4 rounded-2xl bg-mist p-4">
                    {/* Only hosting is a real pipeline, so only it is numbered */}
                    {d.id === "hosting" ? <span className="font-mono text-[11px] text-slate">step {i + 1}</span> : <Check size={15} className="text-iris" />}
                    <span className="text-[15px] font-medium leading-snug">{s.label}</span>
                    {s.status && <Badge status={s.status} className="self-start" />}
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="mt-6 space-y-2.5">
                {d.steps.map((s) => (
                  <li key={s.label} className="flex items-center justify-between gap-3 border-b border-line pb-2.5 text-[15px]">
                    <span className="flex items-center gap-2.5">
                      <Check size={15} className="shrink-0 text-iris" /> {s.label}
                    </span>
                    {s.status && <Badge status={s.status} />}
                  </li>
                ))}
              </ul>
            )}

            <Link
              href={d.more.href}
              {...(d.more.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4"
            >
              {d.more.label} <ArrowRight size={15} />
            </Link>
          </div>
          {!rail && (
            <div className="flex items-center">
              <div className="w-full">
                <Diagram id={d.id} />
              </div>
            </div>
          )}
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
              className={`w-full rounded-2xl px-5 py-4 text-left text-[15px] font-medium transition ${i === pick ? "bg-[#111110] text-white" : "bg-paper hover:bg-mist"}`}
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
