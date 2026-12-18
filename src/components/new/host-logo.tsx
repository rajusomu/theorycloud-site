import Image from "next/image";
import codex from "../../../public/brand/codex.svg";
import claudecode from "../../../public/brand/claudecode.svg";
import antigravity from "../../../public/brand/antigravity.svg";
import mistral from "../../../public/brand/mistral.svg";
import type { Host } from "@/lib/new-site";

/* Official marks for each AI host (see public/brand/README.md). Vibe is Mistral Vibe. */
const logos: Record<Host, { src: typeof codex; alt: string }> = {
  Codex: { src: codex, alt: "Codex" },
  "Claude Code": { src: claudecode, alt: "Claude Code" },
  Antigravity: { src: antigravity, alt: "Antigravity" },
  Vibe: { src: mistral, alt: "Mistral Vibe" },
};

export function HostLogo({ host, size = 18, className = "" }: { host: Host; size?: number; className?: string }) {
  const l = logos[host];
  return <Image src={l.src} alt={l.alt} width={size} height={size} unoptimized className={`shrink-0 ${className}`} />;
}
