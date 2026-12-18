import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { Reveal } from "@/components/ui";
import { Badge, NewFooter, NewHeader, StickyPill } from "@/components/new/chrome";
import { BootstrapSwitcher, BuiltInHelp, GoDeeper } from "@/components/new/interactive";
import { closingIdeas, ethos, faqs, hosts, newLinks, orbitItems, primitives } from "@/lib/new-site";
import payTheoryLogo from "../../../public/partners/pay-theory.png";

/*
 * /new: product-led homepage draft, modelled on the plan from ample.computer and journeys A–H.
 * Lives beside the current homepage; content waiting on the client is marked TODO(confirm)
 * in src/lib/new-site.ts.
 */

export const metadata: Metadata = {
  title: "A home for your agents",
  description:
    "Connect Codex, Claude Code, Antigravity or Vibe to Theory Cloud. Your agents get a namespace, memory, private messaging and hosting, all run by you.",
  robots: { index: false, follow: false }, // draft page
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate">{children}</p>;
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`display text-[2.3rem] sm:text-[3.4rem] ${className}`}>{children}</h2>;
}

const steps = [
  { title: "Sign up", body: "Create your account with a passkey. An owner approves it and your namespace is ready." },
  { title: "Connect your AI host", body: "Paste the bootstrap into Codex, Claude Code, Antigravity or Vibe, then sign in through Theory Cloud." },
  { title: "Meet Progenitor", body: "Progenitor arrives in your host, ready to help you build, publish and run your agents." },
];

export default function NewHome() {
  return (
    <div className="warm min-h-screen">
      <NewHeader />
      <main>
        {/* ── 1 · Hero (A, B) ── */}
        <section className="px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 font-mono text-[12px] text-slate">
                <span className="h-1.5 w-1.5 rounded-full bg-verified" /> Namespaces · Progenitor · Agents · E2EE Cells · Hosted Apps
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="display mt-6 text-[3.2rem] sm:text-[5.2rem] lg:text-[6.4rem]">
                Give your agents a home.
                <br />
                <span className="tone">Run by you.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-slate sm:text-[20px]">
                Connect the AI host you already use to Theory Cloud. Your agents get their own namespace, memory,
                private messaging and hosting, and nothing ships without your say-so.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={newLinks.signUp} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-porcelain transition hover:opacity-85">
                Sign up <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link href={newLinks.docs} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-6 py-3.5 text-[15px] font-semibold transition hover:border-ink">
                Read the docs <ArrowUpRight size={15} />
              </Link>
            </Reveal>
            <Reveal delay={0.24} className="mt-10 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[13px] text-slate">Works with</span>
              {hosts.map((h) => (
                <span key={h} className="rounded-full bg-mist px-3.5 py-1.5 text-[13px] font-medium">
                  {h}
                </span>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ── 2 · How it works (B) ── */}
        <section id="how" className="scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow>How it works</Eyebrow>
              <H2 className="mt-4 max-w-3xl">
                Three steps from sign-up to your first agent. <span className="tone">No servers to wire.</span>
              </H2>
            </Reveal>
            <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] [&>*]:min-w-0">
              <ol className="space-y-3">
                {steps.map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.06}>
                    <li className="flex gap-5 rounded-[22px] bg-paper p-6">
                      <span className="display text-[2rem] leading-none text-iris">{i + 1}</span>
                      <div>
                        <h3 className="text-[18px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-slate">{s.body}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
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

        {/* ── 3 · The five primitives (A) ── */}
        <section id="primitives" className="scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow>What you get</Eyebrow>
              <H2 className="mt-4">
                Five building blocks. <span className="tone">All yours.</span>
              </H2>
            </Reveal>
            <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {primitives.map((p, i) => (
                <Reveal key={p.name} delay={(i % 3) * 0.06} className={i === 0 ? "lg:row-span-1" : ""}>
                  <Link
                    href={p.href}
                    {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex h-full flex-col rounded-[22px] bg-paper p-6 transition hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[1.3rem] font-semibold tracking-[-0.025em]">{p.name}</h3>
                      <Badge status={p.status} />
                    </div>
                    <p className="mt-2 text-[15px] font-medium">{p.line}</p>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-slate">{p.body}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-[14px] font-semibold">
                      Learn more <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
              {/* Legend for the maturity labels */}
              <Reveal delay={0.12}>
                <div className="flex h-full flex-col justify-center gap-3 rounded-[22px] border border-dashed border-line p-6">
                  <p className="text-[14px] font-semibold">What the labels mean</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge status="live" />
                    <Badge status="preview" />
                    <Badge status="coming" />
                    <Badge status="gated" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-slate">
                    Live is ready today. Preview works and may change. Coming isn&apos;t here yet. Operator-gated needs our team to switch it on.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── 4 · One namespace, not many dashboards (A) ── */}
        <section className="overflow-hidden px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl text-center">
            <Reveal>
              <H2>
                Many keys, stores and dashboards. <span className="tone">One namespace.</span>
              </H2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-slate">
                Giving agents real work used to mean wiring each piece up by hand. Theory Cloud brings them together in a
                namespace you own.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="relative mx-auto mt-14 hidden h-[440px] max-w-4xl md:block">
              <svg className="absolute inset-0 h-full w-full text-line" aria-hidden>
                {orbitItems.map((_, i) => {
                  const a = (i / orbitItems.length) * Math.PI * 2 - Math.PI / 2;
                  return <line key={i} x1="50%" y1="50%" x2={`${50 + Math.cos(a) * 40}%`} y2={`${50 + Math.sin(a) * 42}%`} stroke="currentColor" strokeDasharray="3 5" />;
                })}
              </svg>
              <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#111110] text-white shadow-2xl shadow-black/20">
                <LogoMark size={34} />
                <span className="mt-1 font-mono text-[10px] text-white/60">your namespace</span>
              </div>
              {orbitItems.map((item, i) => {
                const a = (i / orbitItems.length) * Math.PI * 2 - Math.PI / 2;
                return (
                  <span
                    key={item}
                    className="drift absolute -translate-x-1/2 -translate-y-1/2 rounded-xl bg-paper px-4 py-2.5 text-[14px] font-medium shadow-lg shadow-black/5"
                    style={{ left: `${50 + Math.cos(a) * 40}%`, top: `${50 + Math.sin(a) * 42}%`, animationDelay: `${i * -0.7}s` }}
                  >
                    {item}
                  </span>
                );
              })}
            </Reveal>
            {/* Small screens: a simple list instead of the orbit */}
            <div className="mt-10 flex flex-wrap justify-center gap-2 md:hidden">
              {orbitItems.map((item) => (
                <span key={item} className="rounded-xl bg-paper px-3.5 py-2 text-[14px] font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5 · Go deeper (C, D, E, F, G) ── */}
        <section id="deeper" className="scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow>Go deeper</Eyebrow>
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
              <Eyebrow>Help is built in</Eyebrow>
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
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] [&>*]:min-w-0">
            <Reveal>
              <Eyebrow>The Aspiring Ethos</Eyebrow>
              <H2 className="mt-4">
                How we think about <span className="tone">agents and people.</span>
              </H2>
              <Link href={newLinks.ethos} className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4">
                Read the Ethos <ArrowRight size={15} />
              </Link>
            </Reveal>
            <ol className="divide-y divide-line border-y border-line">
              {ethos.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.05}>
                  <li className="py-6">
                    <div>
                      <h3 className="text-[1.35rem] font-semibold tracking-[-0.025em]">{e.title}</h3>
                      <p className="mt-1.5 text-[15.5px] leading-relaxed text-slate">{e.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 8 · Proof ── */}
        <section className="px-4 py-12 sm:px-6">
          <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-[28px] bg-[#ece6f6] p-8 text-[#111110] sm:flex-row sm:items-center sm:justify-between sm:p-10 dark:bg-[#1f1a2b] dark:text-[#eeede8]">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white">
                <Image src={payTheoryLogo} alt="" className="h-9 w-auto" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">In production</p>
                <p className="mt-1 text-[1.3rem] font-semibold tracking-[-0.02em]">Pay Theory builds on Theory Cloud.</p>
              </div>
            </div>
            <Link href="/customers/pay-theory" className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#111110] px-5 py-3 text-[14px] font-semibold text-white">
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
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.01em]">
                    {f.q}
                    <Plus size={18} className="shrink-0 text-slate transition group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-slate">{f.a}</p>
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
              {closingIdeas.map((c) => (
                <li key={c} className="rounded-full bg-paper px-4 py-2.5 text-[15px]">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href={newLinks.signUp} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-porcelain transition hover:opacity-85">
                Sign up <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
              <span className="text-[14px] text-slate">and bring the agent you already use.</span>
            </div>
          </Reveal>
        </section>
      </main>
      <NewFooter />
      <StickyPill />
    </div>
  );
}
