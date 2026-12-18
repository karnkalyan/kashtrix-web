import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { FAQSection } from "@/components/sections/FAQSection";
import {
  constructMetadata,
  getBreadcrumbSchema,
  getCloudPlayoutProductSchema,
  getFAQSchema,
} from "@/lib/seo";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Cloud,
  Cpu,
  Film,
  Globe,
  Layers,
  PlayCircle,
  Radio,
  Server,
  ShieldCheck,
  Sliders,
  Sparkles,
  Terminal,
  Tv,
  Zap,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Cloud Playout Software — Direct VPS 24/7 Broadcast & OTT Playout | Kashtrix",
  description:
    "Deploy Kashtrix Cloud Playout directly on any Linux VPS (Ubuntu, Debian, Hetzner, AWS, DigitalOcean, OVH) for 24/7 broadcast TV, IPTV, and OTT linear channels. Automated playlists, live SRT/RTMP/HLS/UDP switching, HTML5 graphics, and SCTE-35 ad markers.",
  keywords: [
    "cloud playout software",
    "VPS cloud playout",
    "direct VPS playout server",
    "24/7 cloud TV playout",
    "IPTV OTT playout automation",
    "SRT RTMP HLS UDP playout",
    "broadcast playout server Linux VPS",
    "linear TV channel automation",
    "SCTE-35 cloud playout",
    "Kashtrix Cloud Playout",
  ],
  canonical: "https://kashtrix.com/cloud-playout",
});

const PLAYOUT_FAQS = [
  {
    question: "Can I deploy Kashtrix Cloud Playout directly on my own VPS?",
    answer:
      "Yes! Kashtrix Cloud Playout is engineered for 1-command direct VPS deployment via Docker or native Linux systemd on Ubuntu/Debian. Run it on Hetzner, DigitalOcean, AWS EC2, OVH, Contabo, Vultr, or your own on-premise bare-metal server with zero vendor lock-in and no per-gigabyte cloud egress markups.",
  },
  {
    question: "What video input and output streaming protocols are supported?",
    answer:
      "Kashtrix Cloud Playout supports RTMP, RTMPS, SRT (Caller/Listener/Rendezvous), HLS, MPEG-TS over UDP/RTP, RTSP, and local/S3-mounted MP4/MKV/MOV/MXF media libraries. You can simulcast simultaneously to YouTube Live, Facebook, Twitch, IPTV middleware, cable headends, and CDN origins.",
  },
  {
    question: "How does live switching and failover backup work?",
    answer:
      "You can schedule automated playlists 24/7 and seamlessly cut to live RTMP/SRT studio feeds or breaking news inputs with zero black frames. If a live feed drops or a media file is missing, the watchdog automatically switches to your configured fallback loop or standby slate and resumes when the live signal returns.",
  },
  {
    question: "Does Kashtrix Cloud Playout support broadcast graphics, logos, tickers, and SCTE-35 ads?",
    answer:
      "Yes. Built-in real-time overlay compositing lets you add channel bugs/logos, scrolling breaking-news tickers, lower-thirds, live clocks, weather/score HTML5 graphics, and SCTE-35 ad-insertion markers for programmatic FAST/OTT monetization.",
  },
  {
    question: "What VPS specifications are recommended for a 24/7 Full HD 1080p channel?",
    answer:
      "A single 1080p 30/60fps channel runs smoothly on a standard 4 vCPU / 8 GB RAM Linux VPS using optimized FFmpeg pipelines, or scale to 10+ simultaneous channels on a GPU-enabled VPS with NVIDIA NVENC or Intel QuickSync hardware encoding.",
  },
];

const PLAYOUT_FEATURES = [
  {
    icon: Server,
    title: "Direct VPS Deployment (Zero Lock-In)",
    description:
      "Install directly on any Ubuntu/Debian VPS (Hetzner, DigitalOcean, OVH, AWS, Contabo, or bare metal) in under 5 minutes. Own your infrastructure, storage, and bandwidth with predictable flat costs.",
  },
  {
    icon: CalendarClock,
    title: "24/7 Frame-Accurate Playlist & EPG Scheduler",
    description:
      "Drag-and-drop multi-day playlists, recurring show blocks, automatic gap filling, XMLTV EPG generation, and instant calendar overrides from a modern browser studio.",
  },
  {
    icon: Radio,
    title: "Seamless Live Input & Auto-Failover",
    description:
      "Interrupt scheduled VOD playlists anytime with live SRT, RTMP, or UDP feeds from OBS, vMix, or field encoders. Instant watchdog fallback prevents dead air if a remote encoder disconnects.",
  },
  {
    icon: Layers,
    title: "Real-Time Broadcast Graphics & Overlays",
    description:
      "Layer animated PNG/WebM channel logos, scrolling breaking-news tickers, lower-thirds, live clocks, and dynamic HTML5 graphics directly onto your output stream.",
  },
  {
    icon: Globe,
    title: "Multi-Destination Simulcast Output",
    description:
      "Push a single channel simultaneously to HLS/DASH CDN origins, IPTV/Cable MPEG-TS UDP headends, SRT receivers, YouTube Live, Facebook, and custom RTMP endpoints.",
  },
  {
    icon: Cpu,
    title: "Hardware & Software Transcoding Engine",
    description:
      "Adaptive bitrate (ABR) ladders (1080p, 720p, 480p, 360p) powered by optimized FFmpeg with optional NVIDIA NVENC and Intel QuickSync GPU acceleration.",
  },
  {
    icon: Film,
    title: "Central Media Library & Cloud Storage Sync",
    description:
      "Upload via web UI, FTP/SFTP, or sync directly from Amazon S3, Wasabi, Backblaze B2, and MinIO with automatic loudness normalization (EBU R128) and codec probing.",
  },
  {
    icon: Zap,
    title: "SCTE-35 Ad Markers & FAST Monetization",
    description:
      "Insert compliant SCTE-35 cue-out/cue-in splice markers on schedule or manually to monetize FAST, IPTV, and OTT linear channels with server-side ad insertion (SSAI).",
  },
  {
    icon: Sliders,
    title: "Multi-Channel Control Room & REST API",
    description:
      "Manage 1 to 100+ independent TV channels from a unified multi-tenant web dashboard with live low-latency preview players, RBAC operator roles, and full REST/Webhook automation.",
  },
];

export default function CloudPlayoutPage() {
  const productSchema = getCloudPlayoutProductSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Products", href: "/platform" },
    { name: "Cloud Playout", href: "/cloud-playout" },
  ]);
  const faqSchema = getFAQSchema(PLAYOUT_FAQS);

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
          <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#E11D72]/15 blur-[130px]" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-[var(--surface-purple)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-link)]">
                <Tv className="h-3.5 w-3.5 text-[#E11D72]" />
                Broadcast &amp; OTT Media Suite · Direct VPS Deploy
              </div>

              <h1 className="font-sora text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Kashtrix <span className="text-[#E11D72]">Cloud Playout</span> — Deploy 24/7 TV Channels Directly on Any VPS
              </h1>

              <p className="max-w-3xl font-inter text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Launch broadcast-grade 24/7 linear TV, IPTV, cable headend, and FAST/OTT channels without expensive hardware servers or bloated SaaS bandwidth bills. <strong className="text-[var(--text-primary)]">Deploy Kashtrix Cloud Playout directly onto your own Linux VPS</strong> in minutes and control playlists, live SRT/RTMP switching, HTML5 graphics, and multi-CDN outputs from anywhere.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/request-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D72] px-6 py-3.5 font-sora text-sm font-bold text-white shadow-lg shadow-[#E11D72]/25 transition-all hover:-translate-y-0.5 hover:bg-[#F02C82]"
                >
                  Request Cloud Playout Demo <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/digital-signage"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-6 py-3.5 font-inter text-sm font-semibold text-[var(--text-primary)] transition-all hover:bg-[var(--surface-2)]"
                >
                  Explore Digital Signage CMS
                </Link>
              </div>
            </div>

            {/* Key Specs Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "VPS Deployment Time", value: "< 5 Minutes" },
                { label: "Continuous Operation", value: "24/7/365" },
                { label: "Protocols Supported", value: "SRT · RTMP · HLS · UDP" },
                { label: "Video Resolution", value: "Up to 4K 60fps" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] p-5 shadow-sm"
                >
                  <div className="font-sora text-xl font-extrabold text-[#E11D72] sm:text-2xl">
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

        {/* Direct VPS Deployment Workflow */}
        <section className="border-b border-[var(--border-default)] bg-[var(--surface-2)]/60 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-purple)] px-3 py-1 text-xs font-bold uppercase text-[var(--text-link)]">
                  <Terminal className="h-3.5 w-3.5 text-[#E11D72]" /> Direct VPS Architecture
                </span>
                <h2 className="font-sora text-3xl font-bold sm:text-4xl">
                  From Fresh Linux VPS to On-Air 24/7 Channel in 3 Simple Steps
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Skip proprietary broadcast appliances and overpriced cloud transcoding per-minute meters. Kashtrix Cloud Playout runs natively on any standard Ubuntu or Debian VPS — giving broadcasters, ISPs, cable operators, and religious/news networks total control over their media pipeline.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Works on Hetzner, DigitalOcean, OVH, Contabo, AWS, GCP, Linode & On-Premise",
                    "Zero black frames between VOD clips, commercials, and live studio switchovers",
                    "Built-in loudness normalization (EBU R128) & automatic aspect-ratio scaling",
                    "Full multi-tenant white-label control panel for IPTV & ISP resellers",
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
                      <Cloud className="h-4 w-4 text-[#E11D72]" /> VPS Direct-Deploy Pipeline
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-500">
                      Docker / Systemd Ready
                    </span>
                  </div>
                  {[
                    {
                      step: "01",
                      title: "Provision Any Ubuntu / Debian VPS",
                      desc: "Deploy the Kashtrix Playout Engine directly on your VPS via a single installer command with automatic SSL & reverse proxy setup.",
                    },
                    {
                      step: "02",
                      title: "Upload Media & Build 24/7 Playlists",
                      desc: "Import MP4/MKV/MXF files or mount S3 buckets, arrange dayparted schedules, add channel logos/tickers, and configure live SRT/RTMP ingest.",
                    },
                    {
                      step: "03",
                      title: "Go Live Everywhere Simultaneously",
                      desc: "Stream 24/7 to your IPTV middleware, cable headend (UDP/RTP), HLS CDN, YouTube, and Facebook with real-time health monitoring.",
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

        {/* Detailed Features Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E11D72]">
                Complete Broadcast Feature Set
              </span>
              <h2 className="font-sora text-3xl font-bold sm:text-4xl">
                Everything Needed to Run Broadcast TV &amp; OTT Playout from a VPS
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Designed for local TV stations, ISP IPTV operators, FAST channels, newsrooms, sports networks, and enterprise live event broadcasters.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PLAYOUT_FEATURES.map((feature) => {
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

        {/* FAQ Section */}
        <FAQSection
          faqs={PLAYOUT_FAQS}
          heading="Cloud Playout & VPS Deployment FAQs"
          subheading="Answers on VPS sizing, SRT/RTMP/HLS/UDP protocols, live switching, graphics overlays, and SCTE-35 monetization."
        />

        {/* Bottom CTA */}
        <section className="border-t border-[var(--border-default)] bg-gradient-to-br from-[#2B0D3A] to-[#4A1B7A] py-16 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
            <div className="space-y-2">
              <h2 className="font-sora text-2xl font-bold sm:text-3xl">
                Launch Your 24/7 VPS Cloud Playout Channel Today
              </h2>
              <p className="text-sm text-[#E8DFF0]">
                Get a live walkthrough of our VPS direct-deploy playout control room and multi-channel scheduler.
              </p>
            </div>
            <Link
              href="/request-demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E11D72] px-6 py-3.5 font-sora text-sm font-bold text-white shadow-xl hover:bg-[#FF2E93]"
            >
              Book Playout Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
