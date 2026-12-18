"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  MonitorPlay,
  Radio,
  Server,
  Sparkles,
  Tv,
} from "lucide-react";

const FLAGSHIP_PRODUCTS = [
  {
    badge: "Flagship Telecom Core",
    title: "AI-Native Telecom OSS/BSS",
    href: "/platform",
    icon: Server,
    accent: "from-[#2B0D3A] to-[#4A1B7A]",
    description:
      "End-to-end ISP & FTTH operations suite unifying subscriber CRM, prepaid/postpaid billing, OLT/ONT zero-touch provisioning, Fiber GIS, and autonomous AI NOC agents.",
    features: [
      "Multi-vendor OLT/BNG automation (Huawei, Nokia, ZTE, MikroTik)",
      "Convergent billing, reseller wallets & automated dunning",
      "Model Context Protocol (MCP) AI agents for NOC & support",
    ],
  },
  {
    badge: "Autonomous AAA Engine",
    title: "AI Agentic RADIUS Management",
    href: "/radius-management",
    icon: Radio,
    accent: "from-[#6D28D9] to-[#E11D72]",
    description:
      "Self-healing FreeRADIUS AAA control plane with AI anomaly detection, sub-120ms CoA/PoD speed shaping, PPPoE/IPoE/DHCPv6 support, and automated BNG session rebalancing.",
    features: [
      "100,000+ PPS active-active FreeRADIUS clustering",
      "Real-time CoA/PoD bandwidth & FUP policy enforcement",
      "AI agent detection for auth storms, flapping ONTs & BNG failover",
    ],
  },
  {
    badge: "Direct VPS Deploy",
    title: "Cloud Playout (VPS Server)",
    href: "/cloud-playout",
    icon: Tv,
    accent: "from-[#0E7490] to-[#2563EB]",
    description:
      "Deploy 24/7 linear TV, IPTV, and OTT broadcast playout directly on any Linux VPS (Hetzner, AWS, DigitalOcean, OVH) with zero per-GB cloud egress fees.",
    features: [
      "1-command Docker/Linux VPS deployment in under 5 minutes",
      "24/7 playlist & EPG scheduler + live SRT/RTMP/HLS/UDP switching",
      "Real-time HTML5 logos, tickers, auto-failover & SCTE-35 ads",
    ],
  },
  {
    badge: "Enterprise Display CMS",
    title: "Digital Signage Platform",
    href: "/digital-signage",
    icon: MonitorPlay,
    accent: "from-[#4338CA] to-[#7C3AED]",
    description:
      "Cloud & private-VPS Digital Signage CMS to orchestrate 10 to 100,000+ retail menus, video walls, corporate lobbies, and DOOH LED billboards effortlessly.",
    features: [
      "Multi-zone 4K drag-and-drop layout studio & live data widgets",
      "100% offline-first caching for Android TV, Fire TV, Pi & webOS",
      "Daypart scheduling, emergency override & Proof-of-Play analytics",
    ],
  },
  {
    badge: "Carrier Compliance",
    title: "ISP Syslog & CGNAT Server",
    href: "/syslog",
    icon: Activity,
    accent: "from-[#065F46] to-[#0891B2]",
    description:
      "Carrier-grade high-throughput syslog collector and CGNAT compliance archiving engineered for sub-second law enforcement IP-port lookups and AI fault analysis.",
    features: [
      "100,000+ EPS ingestion from MikroTik, Cisco, Juniper & OLTs",
      "SHA-256 tamper-proof compressed archiving & compliance search",
      "AI-driven multi-vendor syslog fault correlation & alerting",
    ],
  },
];

export const ProductSuiteShowcase: React.FC = () => {
  return (
    <section className="w-full border-b border-[var(--border-default)] bg-[var(--surface-2)]/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E11D72]/30 bg-[var(--surface-purple)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--text-link)]">
            <Sparkles className="h-3.5 w-3.5 text-[#E11D72]" />
            Complete Kashtrix Enterprise Product Suite
          </span>
          <h2 className="font-sora text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Telecom OSS/BSS, AI Agentic RADIUS, Cloud Playout &amp; Digital Signage
          </h2>
          <p className="font-inter text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Deploy a single standalone product on your own VPS or run the full unified Kashtrix cloud stack across ISP networks, broadcast channels, and digital display fleets.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FLAGSHIP_PRODUCTS.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.href}
                className="group flex flex-col justify-between rounded-3xl border border-[var(--border-default)] bg-[var(--surface-1)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D72]/40 hover:shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent} text-white shadow-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[var(--surface-purple)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-link)]">
                      {product.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-sora text-lg font-bold text-[var(--text-primary)] group-hover:text-[#E11D72] transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {product.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-[var(--border-default)]">
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D72]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3">
                  <Link
                    href={product.href}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2.5 font-sora text-xs font-bold text-[var(--text-primary)] transition-all group-hover:border-[#E11D72] group-hover:bg-[#E11D72] group-hover:text-white"
                  >
                    <span>Explore {product.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
