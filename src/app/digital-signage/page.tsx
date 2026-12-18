import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { FAQSection } from "@/components/sections/FAQSection";
import {
  constructMetadata,
  getBreadcrumbSchema,
  getDigitalSignageProductSchema,
  getFAQSchema,
} from "@/lib/seo";
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Cloud,
  Grid,
  LayoutGrid,
  MonitorPlay,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tv,
  WifiOff,
  Zap,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Digital Signage CMS Software — Enterprise Multi-Screen Platform | Kashtrix",
  description:
    "Manage 10 to 100,000+ screens from one Cloud or On-Premise Digital Signage CMS. Multi-zone layouts, synchronized video walls, offline-first caching, dayparting schedules, live widgets, Android TV / Fire TV / Raspberry Pi players, and proof-of-play analytics.",
  keywords: [
    "digital signage CMS software",
    "cloud digital signage platform",
    "enterprise digital signage management",
    "multi screen video wall signage",
    "Android TV digital signage player",
    "DOOH digital signage software",
    "retail restaurant digital menu board CMS",
    "offline digital signage player",
    "Kashtrix Digital Signage",
  ],
  canonical: "https://kashtrix.com/digital-signage",
});

const SIGNAGE_FAQS = [
  {
    question: "What display hardware and players work with Kashtrix Digital Signage?",
    answer:
      "Kashtrix Digital Signage runs on Android TV, Amazon Fire TV Stick, Raspberry Pi, Linux mini-PCs, Windows media players, LG webOS, Samsung Tizen, and any modern HTML5 Chromium kiosk browser — allowing you to mix existing displays and low-cost players in one fleet.",
  },
  {
    question: "What happens if a store or billboard loses internet connectivity?",
    answer:
      "Our player architecture is 100% offline-first. All videos, images, menus, and scheduled playlists are cached locally on the device so playback continues seamlessly without blank screens even during ISP outages, then automatically syncs new updates and proof-of-play logs when connectivity returns.",
  },
  {
    question: "Can I design multi-zone layouts with live data widgets and video?",
    answer:
      "Yes. The visual drag-and-drop Layout Designer lets you split any landscape or portrait screen into independent zones — combining 4K promotional videos, live IPTV/HLS streams, scrolling news tickers, weather, live POS/menu prices, QR codes, and corporate KPI dashboards.",
  },
  {
    question: "Does Kashtrix Digital Signage support multi-tenant agencies and DOOH ad networks?",
    answer:
      "Yes. Built for ISPs, DOOH media owners, retail franchises, and systems integrators, Kashtrix provides white-label multi-tenant workspaces, granular RBAC approvals, geo-tagged screen grouping, and automated Proof-of-Play (PoP) campaign reports for advertisers.",
  },
  {
    question: "Can we deploy Kashtrix Digital Signage on our own VPS or private cloud?",
    answer:
      "Yes. Just like Kashtrix OSS/BSS and Cloud Playout, you can run Kashtrix Digital Signage as a managed cloud SaaS or deploy it directly on your own private VPS or on-premise data center for strict enterprise security and data residency.",
  },
];

const SIGNAGE_FEATURES = [
  {
    icon: LayoutGrid,
    title: "Multi-Zone Drag-and-Drop Layout Studio",
    description:
      "Build stunning 4K landscape, portrait, and ultra-wide layouts with independent zones for video, images, HTML5 animations, scrolling tickers, QR codes, and live TV/HLS feeds.",
  },
  {
    icon: CalendarClock,
    title: "Smart Dayparting & Geo-Targeted Scheduling",
    description:
      "Automate breakfast/lunch/dinner menu swaps, weekend promotions, expiry dates, and location-specific playlists across thousands of branches with timezone-aware precision.",
  },
  {
    icon: WifiOff,
    title: "Offline-First Caching & Auto-Recovery",
    description:
      "Media assets download and verify locally on every player. Screens never go black during internet drops, and built-in watchdogs auto-restart apps and report device health.",
  },
  {
    icon: Grid,
    title: "Synchronized Video Walls & Multi-Screen Fleets",
    description:
      "Frame-sync multi-display video walls, LED billboards, and adjacent retail screens for cohesive high-impact visual storytelling across lobbies, malls, and stadiums.",
  },
  {
    icon: Smartphone,
    title: "Universal Player Support",
    description:
      "Pair screens in seconds with a 6-digit code across Android TV, Fire TV, Raspberry Pi, Linux, Windows, LG webOS, Samsung Tizen, and standard web browsers.",
  },
  {
    icon: Sparkles,
    title: "Live Widgets, POS Menus & Real-Time Feeds",
    description:
      "Embed live weather, RSS news, social media walls, Google Sheets/POS pricing tables, PowerBI/Grafana NOC dashboards, queue tokens, and flight/transit boards.",
  },
  {
    icon: BarChart3,
    title: "Proof-of-Play Analytics & Remote Screenshots",
    description:
      "Verify every ad impression with exportable Proof-of-Play (PoP) audit logs, real-time online/offline telemetry, CPU/storage health metrics, and live remote screen captures.",
  },
  {
    icon: ShieldAlert,
    title: "Instant Emergency Alert Override (CAP)",
    description:
      "Broadcast urgent safety alerts, evacuation notices, or breaking company announcements across all or selected buildings in one click, overriding active playlists instantly.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Tenant White-Label & Private VPS Option",
    description:
      "Manage franchises, clients, or regional branches with role-based publishing approvals, custom branding, and optional self-hosted VPS deployment.",
  },
];

const USE_CASES = [
  {
    title: "Retail & QSR Menu Boards",
    desc: "Automated dayparted menus, dynamic combo pricing, and instant out-of-stock updates across franchise stores.",
  },
  {
    title: "DOOH & LED Billboards",
    desc: "Programmatic ad loops, geo-fenced campaigns, and verified Proof-of-Play reporting for media buyers.",
  },
  {
    title: "Corporate Offices & NOCs",
    desc: "Internal communications, welcome lobbies, meeting room displays, and live Grafana/Kashtrix NOC dashboards.",
  },
  {
    title: "Hospitality, Healthcare & Transit",
    desc: "Wayfinding kiosks, queue management screens, lobby IPTV integration, and real-time arrival/departure boards.",
  },
];

export default function DigitalSignagePage() {
  const productSchema = getDigitalSignageProductSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Products", href: "/platform" },
    { name: "Digital Signage CMS", href: "/digital-signage" },
  ]);
  const faqSchema = getFAQSchema(SIGNAGE_FAQS);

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
          <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-indigo-500/15 blur-[130px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#E11D72]/15 blur-[130px]" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-[var(--surface-purple)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-link)]">
                <MonitorPlay className="h-3.5 w-3.5 text-[#E11D72]" />
                Cloud &amp; On-Premise Display Fleet CMS
              </div>

              <h1 className="font-sora text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Enterprise <span className="text-[#E11D72]">Digital Signage</span> CMS for Any Screen, Anywhere
              </h1>

              <p className="max-w-3xl font-inter text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Turn any TV, video wall, kiosk, or LED billboard into a remotely managed smart display network. <strong className="text-[var(--text-primary)]">Kashtrix Digital Signage</strong> combines multi-zone 4K layout authoring, automated daypart scheduling, live data widgets, offline-first resilience, and real-time proof-of-play analytics in one scalable platform.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/request-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D72] px-6 py-3.5 font-sora text-sm font-bold text-white shadow-lg shadow-[#E11D72]/25 transition-all hover:-translate-y-0.5 hover:bg-[#F02C82]"
                >
                  Request Digital Signage Demo <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/cloud-playout"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-6 py-3.5 font-inter text-sm font-semibold text-[var(--text-primary)] transition-all hover:bg-[var(--surface-2)]"
                >
                  Explore Cloud Playout (VPS)
                </Link>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Fleet Scalability", value: "100,000+ Screens" },
                { label: "Offline Playback", value: "100% Resilient" },
                { label: "Screen Pairing", value: "60 Seconds" },
                { label: "Output Quality", value: "4K UHD · 60fps" },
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

        {/* Detailed Features Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E11D72]">
                Complete Digital Signage Capabilities
              </span>
              <h2 className="font-sora text-3xl font-bold sm:text-4xl">
                Powerful Content Control, Hardware Freedom &amp; Real-Time Telemetry
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Publish updates to a single reception TV or synchronize campaigns across nationwide retail stores and DOOH billboards in seconds.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SIGNAGE_FEATURES.map((feature) => {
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

        {/* Industries & Use Cases */}
        <section className="border-y border-[var(--border-default)] bg-[var(--surface-2)]/60 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E11D72]">
                Built for Every Display Environment
              </span>
              <h2 className="font-sora text-3xl font-bold sm:text-4xl">
                Industry Solutions Powered by Kashtrix Digital Signage
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {USE_CASES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] p-6 space-y-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#E11D72]" />
                  <h3 className="font-sora text-base font-bold">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          faqs={SIGNAGE_FAQS}
          heading="Digital Signage CMS FAQs"
          subheading="Learn about supported media players, offline caching, multi-zone layouts, DOOH proof-of-play, and VPS self-hosting."
        />

        {/* Bottom CTA */}
        <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-[#2B0D3A] to-[#4A1B7A] py-16 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
            <div className="space-y-2">
              <h2 className="font-sora text-2xl font-bold sm:text-3xl">
                Scale Your Digital Signage Network With Kashtrix
              </h2>
              <p className="text-sm text-[#E8DFF0]">
                Pair your first screen in 60 seconds and experience centralized cloud or VPS display management.
              </p>
            </div>
            <Link
              href="/request-demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E11D72] px-6 py-3.5 font-sora text-sm font-bold text-white shadow-xl hover:bg-[#FF2E93]"
            >
              Book Signage Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
