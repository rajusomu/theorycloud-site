import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  CircleCheck,
  Eye,
  Fingerprint,
  GitBranch,
  KeyRound,
  LifeBuoy,
  Lock,
  Mail,
  MessageSquareLock,
  Plus,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui";
import { NewFooter, NewHeader } from "@/components/new/chrome";
import { BootstrapSwitcher, BuiltInHelp, GoDeeper, HostChips } from "@/components/new/interactive";
import { BuildingBlocks } from "@/components/new/building-blocks";
import { NamespaceOrbit } from "@/components/new/orbit";
import { HostLogo } from "@/components/new/host-logo";
import { closingIdeas, ethos, faqs, hosts, newLinks } from "@/lib/new-site";
import payTheoryLogo from "../../../public/partners/pay-theory.png";

/*
 * /new: product-led homepage draft, built around journeys A–H.
 * Lives beside the current homepage; content waiting on the client is marked TODO(confirm)
 * in src/lib/new-site.ts.
 */

export const metadata: Metadata = {
  title: "A home for your agents",
  description:
    "Connect Codex, Claude Code, Antigravity or Mistral Vibe to Theory Cloud. Your agents get a namespace, memory, private messaging and hosting, all run by you.",
  robots: { index: false, follow: false }, // draft page
};

/* Section eyebrows read as routes inside your namespace */
function Eyebrow({ path }: { path: string }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-[13px] text-slate">
      <span className="h-1.5 w-1.5 rounded-full bg-iris" aria-hidden />
      <span>
        <span className="text-iris">/</span>
        {path}
      </span>
    </p>
  );
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`display text-[2.3rem] sm:text-[3.4rem] ${className}`}>{children}</h2>;
}

/* The four hosts as overlapping logo tiles */
function HostStack({ size = 30 }: { size?: number }) {
  return (
    <span className="flex -space-x-2">
      {hosts.map((h) => (
        <span key={h} className="flex items-center justify-center rounded-xl bg-white shadow-sm ring-2 ring-paper" style={{ width: size, height: size }}>
          <HostLogo host={h} size={Math.round(size * 0.6)} />
        </span>
      ))}
    </span>
  );
}

const ethosIcons: LucideIcon[] = [CircleCheck, Lock, Eye, LifeBuoy];
const ideaIcons: LucideIcon[] = [Bot, MessageSquareLock, GitBranch, Boxes, ShieldCheck, Mail];

export default function NewHome() {
  return (
    <div className="cloudy min-h-screen overflow-x-clip">
      <NewHeader />
      <main>
        {/* ── 1 · Hero (A, B) ── */}
        <section id="hero" className="relative -mt-16 px-4 pb-12 pt-28 sm:px-6 sm:pt-32">
          {/* Gradient shapes behind the hero, in the card colours plus the brand blue */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <div className="blob absolute -right-24 -top-32 h-[520px] w-[520px] rounded-full bg-[conic-gradient(from_200deg,#7a5cff,#c13cff,#ff9f6b,#2ea7ff,#7a5cff)] opacity-55 blur-[90px] dark:opacity-35" />
            <div className="blob absolute right-[22%] top-40 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#2ea7ff,#14b8a6)] opacity-40 blur-[80px] [animation-delay:-6s] dark:opacity-25" />
            <div className="blob absolute -left-32 -top-20 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_60%_40%,#ffcf70,#ff9f6b)] opacity-40 blur-[90px] [animation-delay:-11s] dark:opacity-20" />
          </div>
          <div className="relative mx-auto max-w-6xl">
            <Reveal delay={0.06}>
              <h1 className="display text-[3rem] sm:text-[4.6rem] lg:text-[5.4rem]">
                Give your agents a home.
                <br />
                <span className="bg-gradient-to-r from-[#5546ff] via-[#c13cff] to-[#ff8a4c] bg-clip-text pb-2 text-transparent dark:from-[#8b80ff] dark:via-[#e07bff] dark:to-[#ffb38a]">Run by you.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-ink/80 sm:text-[20px] dark:text-white/80">
                Connect the AI host you already use. Your agents get their own namespace, memory, private messaging and
                hosting, and nothing ships without your say-so.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={newLinks.signUp} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-porcelain transition hover:opacity-85">
                Sign up <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link href={newLinks.docs} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-[15px] font-semibold transition hover:bg-mist">
                Read the docs <ArrowUpRight size={15} />
              </Link>
            </Reveal>
            <Reveal delay={0.24} className="mt-9">
              <p className="mb-3 text-[13px] text-slate">Works with the AI host you already use</p>
              <HostChips />
            </Reveal>
          </div>
        </section>

        {/* ── 2 · The five building blocks, as story cards (A) ── */}
        <section id="primitives" className="scroll-mt-20 px-4 pb-20 pt-9 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              {/* the heading pins with the blocks while you scroll through them */}
              <BuildingBlocks
                header={
                  <div className="mb-10">
                    <Eyebrow path="primitives" />
                    <H2 className="mt-4">
                      Five building blocks. <span className="tone">All yours.</span>
                    </H2>
                  </div>
                }
              />
            </Reveal>
          </div>
        </section>

        {/* ── 3 · How it works (B) ── */}
        <section id="how" className="scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow path="how-it-works" />
              <H2 className="mt-4 max-w-3xl">
                Sign up, connect, meet Progenitor. <span className="tone">No servers to wire.</span>
              </H2>
            </Reveal>
            <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] [&>*]:min-w-0">
              <ol className="space-y-3">
                <Reveal>
                  <li className="flex items-start gap-5 rounded-[22px] bg-paper p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f6e6b4] text-[#7a5a12]">
                      <Fingerprint size={22} />
                    </span>
                    <div>
                      <h3 className="flex items-baseline gap-2.5 text-[18px] font-semibold tracking-[-0.02em]">
                        <span className="font-mono text-[13px] font-medium text-iris">1</span>
                        Sign up with a passkey</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate">No password. Once you&apos;re approved, your namespace is ready.</p>
                    </div>
                  </li>
                </Reveal>
                <Reveal delay={0.06}>
                  <li className="flex items-start gap-5 rounded-[22px] bg-paper p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#cfe3ec] text-[#1d4f66]">
                      <KeyRound size={22} />
                    </span>
                    <div>
                      <h3 className="flex items-baseline gap-2.5 text-[18px] font-semibold tracking-[-0.02em]">
                        <span className="font-mono text-[13px] font-medium text-iris">2</span>
                        Connect your AI host</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate">Paste the bootstrap, then sign in through Theory Cloud.</p>
                      <div className="mt-3">
                        <HostStack size={30} />
                      </div>
                    </div>
                  </li>
                </Reveal>
                <Reveal delay={0.12}>
                  <li className="flex items-start gap-5 rounded-[22px] bg-paper p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ddd5f3] text-[#4a3aa8]">
                      <Sparkles size={22} />
                    </span>
                    <div>
                      <h3 className="flex items-baseline gap-2.5 text-[18px] font-semibold tracking-[-0.02em]">
                        <span className="font-mono text-[13px] font-medium text-iris">3</span>
                        Meet Progenitor</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate">It arrives in your host, ready to build, publish and run agents with you.</p>
                    </div>
                  </li>
                </Reveal>
              </ol>
              <Reveal delay={0.1}>
                <BootstrapSwitcher />
                <p className="mt-3 text-[13px] text-slate">
                  Replace <span className="font-mono text-ink">&lt;your-namespace&gt;</span> with the namespace you get at sign-up.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── 4 · One namespace, not many dashboards (A) ── */}
        <section className="px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl text-center">
            <Reveal>
              <H2>
                Many keys, stores and dashboards.
                <br className="hidden sm:block" /> <span className="tone">One namespace.</span>
              </H2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-slate">
                Giving agents real work used to mean wiring each piece by hand, with an account and keys for each. Theory
                Cloud brings them together in a namespace you own.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <NamespaceOrbit />
            </Reveal>
          </div>
        </section>

        {/* ── 5 · Go deeper (C, D, E, F, G) ── */}
        <section id="deeper" className="scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow path="go-deeper" />
              <H2 className="mt-4 max-w-3xl">
                Build, talk privately, react, ship and share. <span className="tone">Pick a thread.</span>
              </H2>
            </Reveal>
            <Reveal delay={0.08} className="mt-10">
              <GoDeeper />
            </Reveal>
          </div>
        </section>

        {/* ── 6 · Help is built in (H) ── */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow path="help" />
              <H2 className="mt-4 max-w-3xl">
                Ask your agent how. <span className="tone">It answers from the docs.</span>
              </H2>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate">
                Inside any namespace, Progenitor and your other agents answer setup questions from the published
                theorycloud-docs library, and show you where the answer came from.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-10">
              <BuiltInHelp />
            </Reveal>
          </div>
        </section>

        {/* ── 7 · The Aspiring Ethos (A) ── */}
        <section id="ethos" className="scroll-mt-20 px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow path="ethos" />
                <H2 className="mt-4 max-w-2xl">
                  How we think about <span className="tone">agents and people.</span>
                </H2>
              </div>
              <Link href={newLinks.ethos} className="inline-flex items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4">
                Read the Ethos <ArrowRight size={15} />
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ethos.map((e, i) => {
                const Icon = ethosIcons[i];
                const tints = ["bg-[#f6e6b4] text-[#7a5a12]", "bg-[#d8ead9] text-[#1f5a2c]", "bg-[#cfe3ec] text-[#1d4f66]", "bg-[#f5d9c8] text-[#8a3b16]"];
                return (
                  <Reveal key={e.title} delay={i * 0.05} className="h-full">
                    <div className="flex h-full flex-col rounded-[22px] bg-paper p-6">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tints[i]}`}>
                        <Icon size={20} />
                      </span>
                      <h3 className="mt-8 text-[1.3rem] font-semibold leading-tight tracking-[-0.025em]">{e.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-slate">{e.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 8 · Proof ── */}
        <section className="px-4 py-12 sm:px-6">
          <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-[28px] bg-[#ece6f6] p-8 text-[#0d0f1c] sm:flex-row sm:items-center sm:justify-between sm:p-10 dark:bg-[#1f1a2b] dark:text-[#eeede8]">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white">
                <Image src={payTheoryLogo} alt="" className="h-9 w-auto" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">In production</p>
                <p className="mt-1 text-[1.3rem] font-semibold tracking-[-0.02em]">Pay Theory builds on Theory Cloud.</p>
              </div>
            </div>
            <Link href="/customers/pay-theory" className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0d0f1c] px-5 py-3 text-[14px] font-semibold text-white">
              Read the story <ArrowRight size={14} />
            </Link>
          </Reveal>
        </section>

        {/* ── 9 · FAQ ── */}
        <section id="faq" className="scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <H2 className="text-center">Questions, answered.</H2>
            </Reveal>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {faqs.map((f, i) => (
                <details key={f.q} className="group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.01em]">
                    {f.q}
                    <Plus size={18} className="shrink-0 text-slate transition group-open:rotate-45" />
                  </summary>
                  {i === 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {hosts.map((h) => (
                        <span key={h} className="inline-flex items-center gap-2 rounded-full bg-paper py-1.5 pl-1.5 pr-3.5 text-[14px] font-medium ring-1 ring-line">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white ring-1 ring-black/5">
                            <HostLogo host={h} size={15} />
                          </span>
                          {h === "Vibe" ? "Mistral Vibe" : h}
                        </span>
                      ))}
                      <p className="mt-2 w-full text-[15.5px] leading-relaxed text-slate">
                        Sign up, paste the bootstrap into your host, and sign in through Theory Cloud.
                      </p>
                    </div>
                  ) : (
                    <p className="mt-3 text-[15.5px] leading-relaxed text-slate">{f.a}</p>
                  )}
                </details>
              ))}
            </div>
            <p className="mt-6 text-center text-[14px] text-slate">
              Setting this up for a team?{" "}
              <Link href={newLinks.talk} className="font-semibold text-ink underline underline-offset-4">
                Talk to us
              </Link>
            </p>
          </div>
        </section>

        {/* ── 10 · Closing CTA ── */}
        <section className="px-4 pb-28 pt-12 sm:px-6">
          <Reveal className="mx-auto max-w-6xl">
            <H2>
              What will your agents do?
              <br />
              <span className="tone">Whatever you can describe.</span>
            </H2>
            <ul className="mt-10 flex flex-wrap gap-2">
              {closingIdeas.map((c, i) => {
                const Icon = ideaIcons[i % ideaIcons.length];
                return (
                  <li key={c} className="inline-flex items-center gap-2 rounded-full bg-paper py-2.5 pl-3 pr-4 text-[15px] transition hover:-translate-y-0.5">
                    <Icon size={15} className="text-slate" />
                    {c}
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href={newLinks.signUp} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-porcelain transition hover:opacity-85">
                Sign up <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
              <span className="flex items-center gap-3 text-[14px] text-slate">
                <HostStack size={26} /> and bring the agent you already use.
              </span>
            </div>
          </Reveal>
        </section>
      </main>
      <NewFooter />
    </div>
  );
}
