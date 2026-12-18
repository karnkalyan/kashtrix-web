import crypto from "crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db, pool } from "@/db";
import { adminUsers, auditLogs } from "@/db/schema";

export const ADMIN_SESSION_COOKIE = "kashtrix_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@kashtrix.com").trim().toLowerCase();
const DEFAULT_ADMIN_NAME = process.env.ADMIN_NAME || "Kashtrix Administrator";
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_INITIAL_PASSWORD || "Kashtrix@Admin2026";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  process.env.DATABASE_URL ||
  "kashtrix-enterprise-admin-session-key-v1";

export interface AdminProfile {
  id: number;
  email: string;
  name: string;
  role: string;
  passwordUpdatedAt: string;
  storageMode: "postgresql" | "memory";
}

interface StoredAdminRecord {
  id: number;
  email: string;
  name: string;
  role: string;
  passwordHash: string;
  isActive: boolean;
  passwordUpdatedAt: Date;
}

// In-memory fallback store if PostgreSQL is temporarily unavailable
const globalForAdminFallback = globalThis as typeof globalThis & {
  __kashtrixFallbackAdmins?: Map<string, StoredAdminRecord>;
  __kashtrixAdminTableEnsured?: boolean;
};

function getFallbackMap(): Map<string, StoredAdminRecord> {
  if (!globalForAdminFallback.__kashtrixFallbackAdmins) {
    const map = new Map<string, StoredAdminRecord>();
    map.set(DEFAULT_ADMIN_EMAIL, {
      id: 1,
      email: DEFAULT_ADMIN_EMAIL,
      name: DEFAULT_ADMIN_NAME,
      role: "Super Admin",
      passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
      isActive: true,
      passwordUpdatedAt: new Date(),
    });
    globalForAdminFallback.__kashtrixFallbackAdmins = map;
  }
  return globalForAdminFallback.__kashtrixFallbackAdmins;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, originalHex] = parts;
  const derivedHex = crypto.scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(originalHex, "hex");
  const b = Buffer.from(derivedHex, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function ensureAdminTableAndSeed(): Promise<boolean> {
  try {
    if (!globalForAdminFallback.__kashtrixAdminTableEnsured) {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS admin_users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) NOT NULL UNIQUE,
          name VARCHAR(255) NOT NULL,
          role VARCHAR(100) NOT NULL DEFAULT 'Super Admin',
          password_hash TEXT NOT NULL,
          is_active BOOLEAN NOT NULL DEFAULT true,
          password_updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
          created_at TIMESTAMP NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMP NOT NULL DEFAULT NOW()
        );
      `);
      globalForAdminFallback.__kashtrixAdminTableEnsured = true;
    }

    const existing = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, DEFAULT_ADMIN_EMAIL))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(adminUsers).values({
        email: DEFAULT_ADMIN_EMAIL,
        name: DEFAULT_ADMIN_NAME,
        role: "Super Admin",
        passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
        isActive: true,
      });
    }
    return true;
  } catch {
    return false;
  }
}

export async function authenticateAdmin(
  emailInput: string,
  passwordInput: string
): Promise<AdminProfile | null> {
  const email = emailInput.trim().toLowerCase();
  const dbReady = await ensureAdminTableAndSeed();

  if (dbReady) {
    try {
      const rows = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.email, email))
        .limit(1);
      const user = rows[0];
      if (!user || !user.isActive) return null;
      if (!verifyPassword(passwordInput, user.passwordHash)) return null;

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        passwordUpdatedAt: user.passwordUpdatedAt.toISOString(),
        storageMode: "postgresql",
      };
    } catch {
      // fall through to memory fallback
    }
  }

  const fallback = getFallbackMap().get(email);
  if (!fallback || !fallback.isActive) return null;
  if (!verifyPassword(passwordInput, fallback.passwordHash)) return null;

  return {
    id: fallback.id,
    email: fallback.email,
    name: fallback.name,
    role: fallback.role,
    passwordUpdatedAt: fallback.passwordUpdatedAt.toISOString(),
    storageMode: "memory",
  };
}

export async function getAdminByEmail(emailInput: string): Promise<AdminProfile | null> {
  const email = emailInput.trim().toLowerCase();
  const dbReady = await ensureAdminTableAndSeed();

  if (dbReady) {
    try {
      const rows = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.email, email))
        .limit(1);
      const user = rows[0];
      if (!user || !user.isActive) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        passwordUpdatedAt: user.passwordUpdatedAt.toISOString(),
        storageMode: "postgresql",
      };
    } catch {
      // fall through
    }
  }

  const fallback = getFallbackMap().get(email);
  if (!fallback || !fallback.isActive) return null;
  return {
    id: fallback.id,
    email: fallback.email,
    name: fallback.name,
    role: fallback.role,
    passwordUpdatedAt: fallback.passwordUpdatedAt.toISOString(),
    storageMode: "memory",
  };
}

export async function changeAdminPassword(
  emailInput: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string; passwordUpdatedAt?: string; storageMode?: "postgresql" | "memory" }> {
  const email = emailInput.trim().toLowerCase();
  const dbReady = await ensureAdminTableAndSeed();
  const now = new Date();

  if (dbReady) {
    try {
      const rows = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.email, email))
        .limit(1);
      const user = rows[0];
      if (!user || !user.isActive) {
        return { ok: false, error: "Admin account not found." };
      }
      if (!verifyPassword(currentPassword, user.passwordHash)) {
        return { ok: false, error: "Current password is incorrect." };
      }
      if (verifyPassword(newPassword, user.passwordHash)) {
        return { ok: false, error: "New password must be different from your current password." };
      }

      const newHash = hashPassword(newPassword);
      await db
        .update(adminUsers)
        .set({
          passwordHash: newHash,
          passwordUpdatedAt: now,
          updatedAt: now,
        })
        .where(eq(adminUsers.id, user.id));

      // Best-effort audit log entry
      try {
        await db.insert(auditLogs).values({
          action: "Admin Password Changed",
          targetDevice: "Kashtrix Admin Portal (/admin)",
          status: "success",
          details: `Password rotated for ${email}`,
          performedBy: user.name,
        });
      } catch {
        // ignore if audit_logs table not initialized
      }

      // Sync fallback map as well
      const fallback = getFallbackMap().get(email);
      if (fallback) {
        fallback.passwordHash = newHash;
        fallback.passwordUpdatedAt = now;
      }

      return { ok: true, passwordUpdatedAt: now.toISOString(), storageMode: "postgresql" };
    } catch {
      // fall through to memory fallback
    }
  }

  const fallback = getFallbackMap().get(email);
  if (!fallback || !fallback.isActive) {
    return { ok: false, error: "Admin account not found." };
  }
  if (!verifyPassword(currentPassword, fallback.passwordHash)) {
    return { ok: false, error: "Current password is incorrect." };
  }
  if (verifyPassword(newPassword, fallback.passwordHash)) {
    return { ok: false, error: "New password must be different from your current password." };
  }

  fallback.passwordHash = hashPassword(newPassword);
  fallback.passwordUpdatedAt = now;
  return { ok: true, passwordUpdatedAt: now.toISOString(), storageMode: "memory" };
}

interface SessionPayload {
  email: string;
  role: string;
  exp: number;
}

export function createSessionToken(email: string, role: string): string {
  const payload: SessionPayload = {
    email: email.toLowerCase(),
    role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8")) as SessionPayload;
    if (!payload.email || !payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentAdminSession(): Promise<AdminProfile | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;
  return getAdminByEmail(payload.email);
}
