import { Bell, BookOpen, Brain, Boxes, Fingerprint, KeyRound, Lock, MessageSquareLock, type LucideIcon } from "lucide-react";
import { LogoMark } from "../logo";

/*
 * "Many keys, stores and dashboards. One namespace." Ample's consolidation visual, for agents:
 * the pieces you'd otherwise wire up by hand, gathered around your namespace.
 * Dashed items aren't live yet (matches the page's maturity labels).
 */
/* Each piece has its own colour and a small motion that hints at what it does */
const items: { label: string; kind: string; icon: LucideIcon; tile: string; anim: string; soon?: boolean }[] = [
  { label: "Passkeys", kind: "auth", icon: Fingerprint, tile: "bg-[#ede9ff] text-[#5546ff]", anim: "icon-beat" },
  { label: "Scoped keys", kind: "access", icon: KeyRound, tile: "bg-[#fff1d6] text-[#b7791f]", anim: "icon-wiggle" },
  { label: "Memory", kind: "per person", icon: Brain, tile: "bg-[#fde7f3] text-[#c026d3]", anim: "icon-beat" },
  { label: "Knowledge", kind: "cited", icon: BookOpen, tile: "bg-[#e0f2fe] text-[#0284c7]", anim: "icon-flip" },
  { label: "Secrets", kind: "vault", icon: Lock, tile: "bg-[#dcfce7] text-[#16a34a]", anim: "icon-pop" },
  { label: "Cells", kind: "e2ee", icon: MessageSquareLock, tile: "bg-[#ccfbf1] text-[#0d9488]", anim: "icon-rise" },
  { label: "App hosting", kind: "preview", icon: Boxes, tile: "bg-[#ffe4d6] text-[#ea580c]", anim: "icon-rise" },
  { label: "Deploy events", kind: "coming", icon: Bell, tile: "text-ink/50", anim: "icon-ring", soon: true }, // TODO(confirm)
];

export function NamespaceOrbit() {
  return (
    <>
      <div className="relative mx-auto mt-14 hidden h-[460px] max-w-4xl md:block">
        <svg className="absolute inset-0 h-full w-full text-ink/15" aria-hidden>
          {items.map((it, i) => {
            const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <line
                key={it.label}
                x1="50%"
                y1="50%"
                x2={`${50 + Math.cos(a) * 41}%`}
                y2={`${50 + Math.sin(a) * 42}%`}
                stroke="currentColor"
                strokeDasharray="3 6"
                className="flow-line"
              />
            );
          })}
        </svg>
        {/* centre: your namespace, with a slow pulse */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="pulse-ring absolute inset-0 rounded-full bg-iris/20" aria-hidden />
          <span className="pulse-ring absolute inset-0 rounded-full bg-iris/15 [animation-delay:1.2s]" aria-hidden />
          <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#0d0f1c] text-white shadow-2xl shadow-black/25">
            <LogoMark size={38} />
            <span className="mt-1.5 font-mono text-[10px] text-white/60">your namespace</span>
          </div>
        </div>
        {items.map((it, i) => {
          const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div
              key={it.label}
              className={`drift absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 ${
                it.soon ? "border border-dashed border-ink/25 bg-transparent text-ink/55" : "bg-paper shadow-lg shadow-black/[0.06]"
              }`}
              style={{ left: `${50 + Math.cos(a) * 41}%`, top: `${50 + Math.sin(a) * 42}%`, animationDelay: `${i * -0.75}s` }}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl [perspective:200px] ${it.tile}`}>
                <it.icon size={17} strokeWidth={2} className={it.anim} style={{ animationDelay: `${i * -0.4}s` }} />
              </span>
              <span className="text-left">
                <span className="block text-[14px] font-semibold leading-tight">{it.label}</span>
                <span className="block whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-slate">{it.kind}</span>
              </span>
            </div>
          );
        })}
      </div>

      {/* Small screens: a tidy grid instead of the orbit */}
      <div className="mt-10 grid grid-cols-2 gap-2 md:hidden">
        {items.map((it) => (
          <div key={it.label} className={`flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left ${it.soon ? "border border-dashed border-ink/25" : "bg-paper"}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg [perspective:200px] ${it.tile}`}>
              <it.icon size={15} className={it.anim} />
            </span>
            <span>
              <span className="block text-[13.5px] font-semibold leading-tight">{it.label}</span>
              <span className="block whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-slate">{it.kind}</span>
            </span>
          </div>
        ))}
      </div>

    </>
  );
}
