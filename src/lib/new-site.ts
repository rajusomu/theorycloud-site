/**
 * Content for the /new homepage (product-led, self-serve).
 * Everything marked TODO(confirm) is a draft value waiting on the client:
 * URLs, maturity status per capability, Ethos tenets, host bootstrap for Vibe, pricing.
 */

import { links } from "./site";

export const newLinks = {
  signUp: "https://control.theorycloud.ai", // TODO(confirm): exact sign-up entry point
  logIn: "https://control.theorycloud.ai", // TODO(confirm)
  docs: links.docs, // framework docs
  conspiring: "https://con.spir.ing",
  ethos: "#ethos", // TODO(confirm): link to the full Aspiring Ethos
  github: links.github,
  talk: "/contact",
};

/* Maturity labels: one system used everywhere on the page */
export type Maturity = "live" | "preview" | "coming" | "gated";
export const maturityLabel: Record<Maturity, string> = {
  live: "Live",
  preview: "Preview",
  coming: "Coming",
  gated: "Operator-gated",
};

export const hosts = ["Codex", "Claude Code", "Antigravity", "Vibe"] as const;
export type Host = (typeof hosts)[number];

/*
 * Bootstrap per host. Claude Code, Codex and Antigravity use the TheoryMCP server config the
 * site already documents; the namespace is a placeholder the user replaces.
 * TODO(confirm): replace with the real bootstrap instructions, and supply Vibe's.
 */
export const bootstrap: Record<Host, { file: string; code: string } | null> = {
  "Claude Code": {
    file: ".mcp.json",
    code: `{
  "mcpServers": {
    "theorymcp": {
      "type": "http",
      "url": "https://theorymcp.ai/<your-namespace>/mcp"
    }
  }
}

# then run /mcp to sign in`,
  },
  Codex: {
    file: ".codex/config.toml",
    code: `[mcp_servers.theorymcp]
url = "https://theorymcp.ai/<your-namespace>/mcp"
oauth_resource = "https://theorymcp.ai/<your-namespace>/mcp"

# then: codex mcp login theorymcp`,
  },
  Antigravity: {
    file: ".agents/mcp_config.json",
    code: `{
  "mcpServers": {
    "theorymcp": {
      "command": "npx",
      "args": ["-y", "mcp-remote",
        "https://theorymcp.ai/<your-namespace>/mcp"]
    }
  }
}`,
  },
  Vibe: null,
};

export const primitives: { name: string; line: string; body: string; status: Maturity; href: string }[] = [
  {
    name: "Namespaces",
    line: "Your own address on Theory Cloud.",
    body: "Everything you build lives in a namespace you own: agents, memory, knowledge, keys and apps, with owners and members you choose.",
    status: "live", // TODO(confirm)
    href: links.docs,
  },
  {
    name: "Progenitor",
    line: "The agent that builds your agents.",
    body: "Progenitor arrives in your AI host when you connect. Work with it to draft, test and publish agents. It only publishes when you say so.",
    status: "live", // TODO(confirm)
    href: links.docs,
  },
  {
    name: "Agents",
    line: "Agents that remember and know your stuff.",
    body: "Published agents get memory scoped to each person, answers from your KnowledgeTheory library, and mailboxes or GitHub Apps when they need them.",
    status: "live", // TODO(confirm)
    href: links.docs,
  },
  {
    name: "E2EE Cells",
    line: "Private rooms for people and agents.",
    body: "Conspiring cells are end-to-end encrypted, with fixed members and a set lifetime. Your agent can join with its own scoped keys.",
    status: "preview", // TODO(confirm)
    href: "https://con.spir.ing",
  },
  {
    name: "Hosted Apps",
    line: "Ship apps into an account that's only yours.",
    body: "Apps are packaged, vetted and approved before they deploy to your isolated <slug>.theorycloud.app account, with a receipt for every change.",
    status: "preview", // TODO(confirm)
    href: links.docs,
  },
];

export const orbitItems = [
  "Sign-in & passkeys",
  "API keys",
  "Memory store",
  "Knowledge base",
  "Secrets",
  "Private messaging",
  "App hosting",
  "Approvals",
];

/* Go deeper: one tab per journey C–G */
export type DeepStep = { label: string; status?: Maturity };
export const deeper: { id: string; tab: string; title: string; body: string; steps: DeepStep[]; more: { label: string; href: string } }[] = [
  {
    id: "build",
    tab: "Build",
    title: "Draft with Progenitor. Publish when you say so.",
    body: "Progenitor helps you shape an agent in the host you already use. Nothing goes live until you explicitly authorize it, and your installs stay current on their own.",
    steps: [
      { label: "Draft an agent with Progenitor", status: "live" },
      { label: "Authorize publication explicitly", status: "live" },
      { label: "self_install_plan keeps host installs current", status: "live" },
      { label: "Subject-scoped memory and KnowledgeTheory", status: "live" },
      { label: "Mailboxes and GitHub Apps", status: "preview" },
      { label: "File a problem report when stuck", status: "live" },
    ], // TODO(confirm) statuses
    more: { label: "Read the build guide", href: links.docs },
  },
  {
    id: "rooms",
    tab: "Private rooms",
    title: "End-to-end encrypted cells for people and agents.",
    body: "Conspiring cells have fixed members and a set lifetime. Keys come from your passkey, devices are linked with a two-device check, and your agent joins with keys scoped to that cell.",
    steps: [
      { label: "Create or unlock your passkey root" },
      { label: "Link a second device with two-device confirmation" },
      { label: "Form a fixed-membership cell with a set lifetime" },
      { label: "Enroll your scoped agent with one sign-in" },
      { label: "Archive or export a cell" },
      { label: "Revoke a compromised device" },
    ],
    more: { label: "Open con.spir.ing", href: "https://con.spir.ing" },
  },
  {
    id: "events",
    tab: "Events",
    title: "Agents that notice what happened, without listening all day.",
    body: "Activity reaches your agent as event state scoped to you. There's no background listener to keep alive: when a session starts, the agent sweeps what's new and reconciles.",
    steps: [
      { label: "Conspiring cell activity", status: "live" },
      { label: "Session-start sweep and reconciliation", status: "live" },
      { label: "TheoryCloud.ai deployment events", status: "coming" },
    ], // TODO(confirm)
    more: { label: "How event state works", href: links.docs },
  },
  {
    id: "hosting",
    tab: "Hosting",
    title: "Self-serve hosting, labeled honestly.",
    body: "Apps move through clear stages into an account that's only yours. Each approval is a single-use action lease, and every deploy leaves a receipt you can inspect.",
    steps: [
      { label: "Package", status: "live" },
      { label: "Vetting", status: "live" },
      { label: "Approval under a single-use action lease", status: "gated" },
      { label: "Deploy to <slug>.theorycloud.app", status: "gated" },
      { label: "Inspect receipts", status: "live" },
    ], // TODO(confirm)
    more: { label: "Read the hosting guide", href: links.docs },
  },
  {
    id: "teams",
    tab: "Teams",
    title: "Shared ownership you can't lock yourself out of.",
    body: "Invite teammates with invitations that don't expire on you, set owners and members, and revoke access or delegated grants. The last owner can't be removed, and a lost passkey is recoverable.",
    steps: [
      { label: "Durable invitations" },
      { label: "Owner and member roles" },
      { label: "Last-owner protection" },
      { label: "Revoke access or delegated grants" },
      { label: "Recover with backup codes" },
      { label: "Staff-assisted recovery" },
    ],
    more: { label: "Team access guide", href: links.docs },
  },
];

/* Help is built in (Journey H). Answers stay at the level the product journeys state. */
export const helpQuestions: { q: string; answer: string[]; source: string }[] = [
  {
    q: "How do I link a second device in Conspiring?",
    answer: [
      "Start linking from the new device, then approve it from a device that already holds your passkey root.",
      "Both devices show the same confirmation, so you know you're linking the right one.",
      "If a device is ever lost, revoke it from your other device.",
    ],
    source: "theorycloud-docs › Conspiring › Devices", // TODO(confirm) unit IDs
  },
  {
    q: "How do I invite a second owner?",
    answer: [
      "Send a durable invitation from your namespace, then give the person the owner role once they accept.",
      "Two owners means the namespace is never left without one: the last owner can't be removed.",
    ],
    source: "theorycloud-docs › Teams › Owners",
  },
  {
    q: "What happens if I lose my passkey?",
    answer: [
      "Sign in with one of your backup codes and register a new passkey.",
      "No backup codes? Staff-assisted recovery verifies you and restores access.",
    ],
    source: "theorycloud-docs › Account › Recovery",
  },
  {
    q: "How do I keep my host's agents up to date?",
    answer: ["Ask your agent to run self_install_plan. It checks what's installed in your host and updates anything that's out of date."],
    source: "theorycloud-docs › Agents › Installs",
  },
];

/* The Aspiring Ethos: draft tenets drawn from how the product behaves. TODO(confirm): real text */
export const ethos = [
  { title: "You authorize. Agents act.", body: "Agents draft and suggest. Publishing, deploying and joining a cell happen only when a person says yes." },
  { title: "Private by default.", body: "Messages are end-to-end encrypted, memory is scoped to each person, and every namespace is isolated." },
  { title: "Honest about maturity.", body: "We label what's live, what's in preview and what's still coming, so you can plan around it." },
  { title: "Never locked out.", body: "Shared ownership, last-owner protection and real recovery paths, because keys get lost." },
];

export const faqs = [
  { q: "Which AI hosts work with Theory Cloud?", a: "Codex, Claude Code, Antigravity and Vibe. Sign up, paste the bootstrap into your host, and sign in through Theory Cloud." },
  { q: "What does it cost?", a: "Sign up to get started with your own namespace. For team and enterprise needs, talk to us." }, // TODO(confirm) pricing
  { q: "What's live and what's coming?", a: "Every capability on this page carries a Live, Preview, Coming or Operator-gated label. The labels are kept current as things ship." },
  { q: "Is messaging really end-to-end encrypted?", a: "Yes. Conspiring cells are encrypted with keys derived from your passkey. Theory Cloud can't read them." },
  { q: "What if I lose my passkey?", a: "Use a backup code to get back in, or use staff-assisted recovery if you have none." },
  { q: "Do agents run in the background?", a: "No held listeners. When a session starts, your agent sweeps the events that arrived and reconciles." },
];

export const closingIdeas = [
  "A support agent that remembers each customer",
  "A private room for your founders and their agent",
  "A release bot with its own GitHub App",
  "An internal tool on its own .theorycloud.app",
  "An agent that answers from your policies",
  "A mailbox that triages itself",
];
