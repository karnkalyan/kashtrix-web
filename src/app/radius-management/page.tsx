import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { FAQSection } from "@/components/sections/FAQSection";
import {
  constructMetadata,
  getBreadcrumbSchema,
  getFAQSchema,
  getRadiusManagementProductSchema,
} from "@/lib/seo";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Gauge,
  KeyRound,
  Layers,
  Lock,
  Network,
  Radio,
  RefreshCcw,
  Router,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "AI Agentic RADIUS Management System | FreeRADIUS AAA — Kashtrix",
  description:
    "Deploy Kashtrix AI Agentic RADIUS Management System for ISPs, WISPs, and FTTH networks. Autonomous FreeRADIUS AAA, PPPoE/IPoE/DHCPv6, instant CoA/PoD speed shaping, BNG failover rebalancing, and zero-leakage OSS/BSS billing.",
  keywords: [
    "AI agentic RADIUS management system",
    "AI RADIUS AAA server",
    "FreeRADIUS management software",
    "ISP RADIUS billing system",
    "PPPoE IPoE RADIUS automation",
    "MikroTik Cisco Juniper RADIUS CoA PoD",
    "autonomous BNG session management",
    "OSS BSS RADIUS integration",
    "carrier grade FreeRADIUS cluster",
    "DHCPv6 RADIUS AAA software",
  ],
  canonical: "https://kashtrix.com/radius-management",
});

const RADIUS_FAQS = [
  {
    question: "What makes Kashtrix an AI Agentic RADIUS Management System?",
    answer:
      "Unlike legacy static FreeRADIUS wrappers, Kashtrix embeds autonomous AI agents directly into the AAA control plane. Our agents continuously analyze Access-Request spikes, detect MAC spoofing or brute-force PPPoE loops, automatically trigger CoA/PoD speed adjustments on billing events, and rebalance subscriber sessions across redundant BNG/BRAS nodes without manual NOC intervention.",
  },
  {
    question: "Which BNG, BRAS, and NAS router vendors are supported?",
    answer:
      "Kashtrix ships with native vendor-specific attribute (VSA) dictionaries for MikroTik RouterOS (v6 & v7), Cisco ASR 9000 / Catalyst, Juniper MX Series, Huawei ME60 / NetEngine, Nokia 7750 SR, Ubiquiti, Cambium, and standard RFC 2865/2866/5176 NAS devices.",
  },
  {
    question: "How fast does Kashtrix execute CoA (Change of Authorization) and PoD (Packet of Disconnect)?",
    answer:
      "CoA and PoD packets are dispatched in under 120 milliseconds directly from our event-driven BSS billing engine. When a subscriber upgrades a speed tier, hits a Fair Usage Policy (FUP) cap, or settles an overdue invoice, bandwidth profiles update live without dropping active sessions.",
  },
  {
    question: "Can Kashtrix AI RADIUS scale to hundreds of thousands of concurrent PPPoE and IPoE sessions?",
    answer:
      "Yes. Built on active-active clustered FreeRADIUS cores with Redis session caching and partitioned PostgreSQL/Timescale accounting ledgers, Kashtrix sustains 100,000+ authentication and interim-accounting packets per second with sub-10ms latency.",
  },
  {
    question: "Does Kashtrix RADIUS connect with Model Context Protocol (MCP) AI agents?",
    answer:
      "Yes. Through the built-in Kashtrix MCP Server, NOC engineers can query live subscriber sessions, inspect failed Auth-Reject reasons, run real-time optical and BNG diagnostics, or safely disconnect stuck sessions using natural-language AI commands governed by RBAC policies.",
  },
];

const CORE_FEATURES = [
  {
    icon: Bot,
    title: "Autonomous AI AAA Agents",
    description:
      "AI agents monitor live Access-Accept/Reject streams, isolate flapping ONTs or misconfigured PPPoE credentials, auto-remediate stuck sessions, and generate root-cause NOC summaries in real time.",
  },
  {
    icon: Zap,
    title: "Real-Time CoA & PoD Enforcement",
    description:
      "Instant RFC 5176 Change of Authorization and Packet of Disconnect triggered automatically by OSS/BSS billing renewals, FUP thresholds, night-boost schedules, and automated dunning workflows.",
  },
  {
    icon: Network,
    title: "PPPoE, IPoE, DHCPv6 & Hotspot Unified",
    description:
      "Manage residential FTTH PPPoE, enterprise dual-stack IPoE/DHCPv6-PD, leased-line static IPs, and captive-portal Wi-Fi Hotspots from one unified multi-tenant RADIUS control plane.",
  },
  {
    icon: Router,
    title: "Multi-Vendor NAS & VSA Dictionaries",
    description:
      "Pre-built attribute templates for MikroTik, Cisco ASR, Juniper MX, Huawei ME60, Nokia SR, and OpenBNG. Push rate limits, burst queues, address pools, and walled-garden redirects seamlessly.",
  },
  {
    icon: RefreshCcw,
    title: "AI BNG Load Balancing & Failover",
    description:
      "Predictive agents detect rising CPU or session saturation on a primary BNG/BRAS and gracefully rebalance subscriber pools to standby gateways before packet loss occurs.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Trust Security & MAC/VLAN Binding",
    description:
      "Enforce strict Calling-Station-ID (MAC) binding, Option-82 / QinQ circuit-ID validation, automated brute-force throttling, and immutable CGNAT-linked accounting logs for legal compliance.",
  },
  {
    icon: Gauge,
    title: "Dynamic FUP, Time-of-Day & Burst Shaping",
    description:
      "Configure granular daily/monthly data caps, off-peak speed boosts, cached CDN/peering exemptions, and instant top-up vouchers synchronized in real time with customer self-care portals.",
  },
  {
    icon: Layers,
    title: "Active-Active High-Availability Cluster",
    description:
      "Geo-redundant multi-node FreeRADIUS architecture with automated database replication, sub-10ms authentication latency, and zero-downtime rolling upgrades.",
  },
  {
    icon: Terminal,
    title: "Live Packet Tracer & MCP Diagnostics",
    description:
      "Inspect live RADIUS Access-Request, Access-Accept, Accounting-Start/Interim/Stop packets right in the web UI or query them via Kashtrix AI MCP tools without SSHing into Linux servers.",
  },
];

export default function RadiusManagementPage() {
  const productSchema = getRadiusManagementProductSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Products", href: "/platform" },
    { name: "AI Agentic RADIUS Management System", href: "/radius-management" },
  ]);
  const faqSchema = getFAQSchema(RADIUS_FAQS);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main className="w-full bg-[var(--page-bg)] text-[var(--text-primary)]">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[var(--border-default)] py-20 lg:py-28">
          <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-purple-600/15 blur-[130px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#E11D72]/15 blur-[130px]" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E11D72]/30 bg-[var(--surface-purple)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-link)]">
                <Sparkles className="h-3.5 w-3.5 text-[#E11D72]" />
                Next-Gen Telecom AAA · OSS/BSS Native
              </div>

              <h1 className="font-sora text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                AI Agentic <span className="text-[#E11D72]">RADIUS Management</span> System for Modern ISPs
              </h1>

              <p className="max-w-3xl font-inter text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Replace fragile legacy FreeRADIUS scripts with an <strong className="text-[var(--text-primary)]">autonomous, AI-powered AAA control plane</strong>. Kashtrix unifies PPPoE, IPoE, DHCPv6, Hotspot authentication, sub-second CoA/PoD bandwidth shaping, self-healing BNG load balancing, and real-time OSS/BSS billing synchronization in one carrier-grade platform.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/request-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D72] px-6 py-3.5 font-sora text-sm font-bold text-white shadow-lg shadow-[#E11D72]/25 transition-all hover:-translate-y-0.5 hover:bg-[#F02C82]"
                >
                  Book Live RADIUS Demo <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/oss"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-6 py-3.5 font-inter text-sm font-semibold text-[var(--text-primary)] transition-all hover:bg-[var(--surface-2)]"
                >
                  Explore Full OSS/BSS Core
                </Link>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Auth & Acct Throughput", value: "100,000+ PPS" },
                { label: "CoA / PoD Execution", value: "< 120 ms" },
                { label: "AI Auto-Remediation", value: "92% NOC Tickets" },
                { label: "Cluster Availability", value: "99.999% HA" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] p-5 shadow-sm"
                >
                  <div className="font-sora text-2xl font-extrabold text-[#E11D72] sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Architecture & Capabilities */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E11D72]">
                Autonomous AAA Capabilities
              </span>
              <h2 className="font-sora text-3xl font-bold sm:text-4xl">
                Every RADIUS, BNG, and AI Agent Workflow Engineered Together
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Built from the ground up for high-growth ISPs, FTTH operators, WISPs, and multi-branch reseller networks that demand zero revenue leakage and zero manual CLI firefighting.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CORE_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] p-6 transition-all hover:border-[#E11D72]/40 hover:shadow-lg"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-purple)] text-[#E11D72]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-sora text-lg font-bold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How AI Agentic RADIUS Works */}
        <section className="border-y border-[var(--border-default)] bg-[var(--surface-2)]/60 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-purple)] px-3 py-1 text-xs font-bold uppercase text-[var(--text-link)]">
                  <Cpu className="h-3.5 w-3.5 text-[#E11D72]" /> Closed-Loop AI Control Plane
                </span>
                <h2 className="font-sora text-3xl font-bold sm:text-4xl">
                  From Billing Event to Live BNG Policy in Milliseconds
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Kashtrix eliminates the fragile sync gap between CRM/Billing databases and FreeRADIUS tables. Every invoice payment, plan upgrade, suspension, or reseller wallet top-up updates RADIUS attributes atomically and dispatches instant CoA/PoD commands to the subscriber&apos;s active NAS router.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Automatic detection & healing of stale/ghost PPPoE sessions",
                    "AI anomaly alerts for unusual Auth-Reject bursts & credential stuffing",
                    "Native IPv4 + IPv6 Prefix Delegation (PD) & CGNAT syslog correlation",
                    "Multi-tenant reseller & franchise isolation with delegated RADIUS pools",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D72]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[var(--border-default)] bg-[var(--surface-1)] p-7 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-4">
                    <span className="flex items-center gap-2 font-sora text-sm font-bold">
                      <Radio className="h-4 w-4 text-[#E11D72]" /> Live AI RADIUS Decision Pipeline
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-500">
                      Active-Active HA
                    </span>
                  </div>
                  {[
                    {
                      step: "01",
                      title: "Subscriber Auth / Accounting Stream",
                      desc: "PPPoE/IPoE Access-Request & Interim-Update packets arrive from MikroTik, Cisco ASR, Juniper MX, or Huawei ME60.",
                    },
                    {
                      step: "02",
                      title: "AI Agent Policy & Anomaly Evaluation",
                      desc: "Checks active BSS balance, FUP quota, MAC/VLAN Option-82 binding, and flags flapping or DDoS auth anomalies.",
                    },
                    {
                      step: "03",
                      title: "Instant CoA / PoD & BNG Rebalancing",
                      desc: "Applies dynamic speed tiers, walled-garden redirects, or shifts sessions away from congested BNG gateways.",
                    },
                    {
                      step: "04",
                      title: "CGNAT Syslog & Audit Archiving",
                      desc: "Correlates subscriber session IP/port mappings directly with Kashtrix Carrier Syslog for regulatory compliance.",
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex gap-4 rounded-2xl border border-[var(--border-default)] bg-[var(--surface-2)] p-4"
                    >
                      <span className="font-sora text-sm font-extrabold text-[#E11D72]">
                        {item.step}
                      </span>
                      <div>
                        <div className="font-sora text-sm font-bold">{item.title}</div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Solutions Internal Links */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-sora text-2xl font-bold">
              Works Seamlessly With the Entire Kashtrix Suite
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Unified Telecom OSS/BSS", href: "/platform", desc: "End-to-end subscriber CRM, billing, and NOC orchestration." },
                { title: "Carrier Syslog & CGNAT", href: "/syslog", desc: "100k+ EPS CGNAT NAT-log archiving linked to RADIUS sessions." },
                { title: "AI Agents & MCP Server", href: "/ai-agents", desc: "Autonomous NOC, billing, and customer care AI employees." },
                { title: "FreeRADIUS & MikroTik Guide", href: "/solutions/freeradius-mikrotik-billing", desc: "Deep-dive architecture for MikroTik BNG + FreeRADIUS." },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] p-5 transition-all hover:border-[#E11D72]/50"
                >
                  <div className="flex items-center justify-between font-sora text-sm font-bold group-hover:text-[#E11D72]">
                    {link.title}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {link.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          faqs={RADIUS_FAQS}
          heading="AI Agentic RADIUS Management FAQs"
          subheading="Technical answers on FreeRADIUS clustering, CoA/PoD latency, BNG vendor support, and AI NOC automation."
        />

        {/* Bottom CTA */}
        <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-[#2B0D3A] to-[#4A1B7A] py-16 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
            <div className="space-y-2">
              <h2 className="font-sora text-2xl font-bold sm:text-3xl">
                Upgrade to AI Agentic RADIUS Management Today
              </h2>
              <p className="text-sm text-[#E8DFF0]">
                Migrate your existing FreeRADIUS or legacy billing database with zero subscriber downtime.
              </p>
            </div>
            <Link
              href="/request-demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E11D72] px-6 py-3.5 font-sora text-sm font-bold text-white shadow-xl hover:bg-[#FF2E93]"
            >
              Schedule Architecture Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
