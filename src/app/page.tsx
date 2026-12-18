import React from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomeClient } from "./HomeClient";
import { constructMetadata, getFAQSchema } from "@/lib/seo";
import { HOMEPAGE_FAQS } from "@/lib/faqs";

export const metadata = constructMetadata({
  title: "Kashtrix | AI OSS/BSS, Agentic RADIUS, Cloud Playout & Signage",
  description:
    "Kashtrix unifies AI-native Telecom OSS/BSS, AI Agentic RADIUS Management, Carrier Syslog, Direct-VPS Cloud Playout, and Enterprise Digital Signage CMS in one platform.",
  keywords: [
    "Kashtrix",
    "Kashtrix OSS BSS",
    "AI-native telecom OSS BSS",
    "AI agentic RADIUS management system",
    "FreeRADIUS AAA AI automation",
    "ISP management software",
    "broadband billing software",
    "WISP management software",
    "FTTH management software",
    "syslog server CGNAT logging",
    "cloud playout software VPS",
    "direct VPS cloud playout server",
    "digital signage CMS software",
    "enterprise cloud digital signage",
    "OLT management software",
    "Fiber GIS mapping",
  ],
  canonical: "https://kashtrix.com/",
});

export default async function HomePage() {
  const faqSchema = getFAQSchema(HOMEPAGE_FAQS);

  return (
    <SiteShell>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <HomeClient />
    </SiteShell>
  );
}
