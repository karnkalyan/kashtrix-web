import React from "react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Admin Portal | Kashtrix Enterprise Control Center",
  description: "Kashtrix Enterprise Admin Portal for platform governance, lead management, audit telemetry, and administrator password security.",
  canonical: "https://kashtrix.com/admin",
  noindex: true,
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
