import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { auditLogs, contactSubmissions, demoRequests } from "@/db/schema";
import { getCurrentAdminSession } from "@/lib/adminAuth";

export async function GET() {
  try {
    const admin = await getCurrentAdminSession();
    if (!admin) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    let recentDemos: Array<typeof demoRequests.$inferSelect> = [];
    let recentContacts: Array<typeof contactSubmissions.$inferSelect> = [];
    let recentAudits: Array<typeof auditLogs.$inferSelect> = [];

    try {
      recentDemos = await db.select().from(demoRequests).orderBy(desc(demoRequests.createdAt)).limit(10);
    } catch {
      // table may not be initialized yet
    }
    try {
      recentContacts = await db
        .select()
        .from(contactSubmissions)
        .orderBy(desc(contactSubmissions.createdAt))
        .limit(10);
    } catch {
      // table may not be initialized yet
    }
    try {
      recentAudits = await db.select().from(auditLogs).orderBy(desc(auditLogs.timestamp)).limit(10);
    } catch {
      // table may not be initialized yet
    }

    return NextResponse.json({
      authenticated: true,
      admin,
      stats: {
        demoRequestsCount: recentDemos.length,
        contactSubmissionsCount: recentContacts.length,
        auditLogsCount: recentAudits.length,
      },
      recentDemos,
      recentContacts,
      recentAudits,
    });
  } catch (error) {
    console.error("Admin session check error:", error);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}
