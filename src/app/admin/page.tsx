"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { AnimatedLogo } from "@/components/visual/AnimatedLogo";
import {
  ShieldCheck,
  KeyRound,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  Users,
  Mail,
  Activity,
  ExternalLink,
  RefreshCw,
  ArrowRight,
  Server,
  Tv,
  MonitorPlay,
  Radio,
} from "lucide-react";

interface AdminProfile {
  id: number;
  email: string;
  name: string;
  role: string;
  passwordUpdatedAt: string;
  storageMode: "postgresql" | "memory";
}

interface DashboardData {
  admin: AdminProfile;
  stats: {
    demoRequestsCount: number;
    contactSubmissionsCount: number;
    auditLogsCount: number;
  };
  recentDemos: Array<{
    id: number;
    fullName: string;
    workEmail: string;
    companyName: string;
    providerType?: string | null;
    createdAt: string;
  }>;
  recentContacts: Array<{
    id: number;
    fullName: string;
    email: string;
    company?: string | null;
    department?: string | null;
    message: string;
    createdAt: string;
  }>;
  recentAudits: Array<{
    id: number;
    action: string;
    targetDevice: string;
    status: string;
    details?: string | null;
    performedBy?: string | null;
    timestamp: string;
  }>;
}

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "security">("overview");

  // Login state
  const [loginEmail, setLoginEmail] = useState("admin@kashtrix.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  // Change password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwSubmitting, setPwSubmitting] = useState(false);
  const [pwFeedback, setPwFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const fetchSession = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/me", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.authenticated) {
          setData(json);
        } else {
          setData(null);
        }
      } else {
        setData(null);
      }
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "Invalid credentials.");
      } else {
        setLoginPassword("");
        await fetchSession();
      }
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoginSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setData(null);
    setPwFeedback(null);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwFeedback(null);
    if (newPassword !== confirmPassword) {
      setPwFeedback({ type: "error", message: "New password and confirm password do not match." });
      return;
    }

    setPwSubmitting(true);
    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPwFeedback({ type: "error", message: json.error || "Failed to update password." });
      } else {
        setPwFeedback({
          type: "success",
          message: json.message || "Admin password updated successfully.",
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        await fetchSession();
      }
    } catch {
      setPwFeedback({ type: "error", message: "Network error while updating password." });
    } finally {
      setPwSubmitting(false);
    }
  };

  const passwordChecks = [
    { label: "At least 8 characters", pass: newPassword.length >= 8 },
    { label: "One uppercase letter (A-Z)", pass: /[A-Z]/.test(newPassword) },
    { label: "One lowercase letter (a-z)", pass: /[a-z]/.test(newPassword) },
    { label: "One number (0-9)", pass: /[0-9]/.test(newPassword) },
    { label: "Matches confirmation", pass: newPassword.length > 0 && newPassword === confirmPassword },
  ];

  const strengthScore = passwordChecks.slice(0, 4).filter((c) => c.pass).length;

  return (
    <SiteShell>
      <main className="min-h-[82vh] bg-[var(--page-bg)] py-12 px-4 sm:px-6 lg:px-8 text-[var(--text-primary)]">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-28 gap-3">
              <RefreshCw className="w-7 h-7 animate-spin text-[#E11D72]" />
              <p className="text-sm text-[var(--text-secondary)]">Verifying admin session...</p>
            </div>
          ) : !data ? (
            /* Admin Sign-In View */
            <div className="max-w-md mx-auto my-8 p-8 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] shadow-2xl space-y-6">
              <div className="text-center space-y-3">
                <Link href="/" className="inline-block mx-auto">
                  <AnimatedLogo size="md" />
                </Link>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[var(--surface-purple)] text-[var(--text-link)]">
                  <ShieldCheck className="w-3.5 h-3.5" /> Admin Control Center
                </span>
                <h1 className="text-2xl font-bold font-sora text-[var(--text-primary)]">
                  Kashtrix Admin Sign In
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  Sign in to access lead telemetry, audit logs, and administrator password management.
                </p>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-xs font-bold block mb-1.5">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@kashtrix.com"
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-default)] bg-[var(--surface-2)] text-xs focus:outline-none focus:border-[var(--focus-border)]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full px-4 py-3 pr-10 rounded-xl border border-[var(--border-default)] bg-[var(--surface-2)] text-xs focus:outline-none focus:border-[var(--focus-border)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      aria-label={showLoginPassword ? "Hide password" : "Show password"}
                    >
                      {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loginSubmitting}
                  className="w-full py-3.5 rounded-xl bg-[#E11D72] text-white font-sora font-bold text-xs hover:bg-[#F02C82] disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E11D72]/20"
                >
                  <Lock className="w-4 h-4" />
                  <span>{loginSubmitting ? "Signing In..." : "Sign In to Admin Portal"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-4 border-t border-[var(--border-default)] text-[11px] text-[var(--text-secondary)] space-y-1">
                <p>
                  Configure custom credentials via <code className="text-[var(--text-primary)]">ADMIN_EMAIL</code> and{" "}
                  <code className="text-[var(--text-primary)]">ADMIN_INITIAL_PASSWORD</code> environment variables, then rotate your password anytime inside <strong>Security &amp; Change Password</strong>.
                </p>
              </div>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div className="space-y-8">
              {/* Top Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] shadow-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-500">
                      <ShieldCheck className="w-3.5 h-3.5" /> Authenticated · {data.admin.role}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      Store: {data.admin.storageMode === "postgresql" ? "PostgreSQL" : "Active Session Store"}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold font-sora text-[var(--text-primary)]">
                    Kashtrix Admin Portal
                  </h1>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Signed in as <strong className="text-[var(--text-primary)]">{data.admin.email}</strong> · Password last updated{" "}
                    {new Date(data.admin.passwordUpdatedAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setActiveTab("overview")}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                      activeTab === "overview"
                        ? "bg-[#2B0D3A] text-white shadow-md"
                        : "bg-[var(--surface-2)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--surface-purple)]"
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" /> Overview
                  </button>
                  <button
                    onClick={() => setActiveTab("security")}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                      activeTab === "security"
                        ? "bg-[#E11D72] text-white shadow-md shadow-[#E11D72]/25"
                        : "bg-[var(--surface-2)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--surface-purple)]"
                    }`}
                  >
                    <KeyRound className="w-4 h-4" /> Change Password
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 bg-[var(--surface-2)] text-[var(--text-secondary)] border border-[var(--border-default)] hover:text-red-500 hover:border-red-500/40 transition-all"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>

              {activeTab === "security" ? (
                /* Change Password & Security Tab */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 p-7 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] shadow-lg space-y-6">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#E11D72]/15 text-[#E11D72] flex items-center justify-center shrink-0">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold font-sora">Change Admin Password</h2>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">
                          Update your administrator password securely using scrypt salted hashing. Your active session stays verified automatically after rotation.
                        </p>
                      </div>
                    </div>

                    {pwFeedback && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                          pwFeedback.type === "success"
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
                            : "bg-red-500/10 border-red-500/30 text-red-500"
                        }`}
                      >
                        {pwFeedback.type === "success" ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 shrink-0" />
                        )}
                        <span>{pwFeedback.message}</span>
                      </div>
                    )}

                    <form onSubmit={handleChangePassword} className="space-y-4">
                      <div>
                        <label className="text-xs font-bold block mb-1.5">Current Password</label>
                        <div className="relative">
                          <input
                            type={showCurrentPw ? "text" : "password"}
                            required
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Enter current password"
                            className="w-full px-4 py-3 pr-10 rounded-xl border border-[var(--border-default)] bg-[var(--surface-2)] text-xs focus:outline-none focus:border-[var(--focus-border)]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPw((p) => !p)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                            aria-label="Toggle current password visibility"
                          >
                            {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold block mb-1.5">New Password</label>
                        <div className="relative">
                          <input
                            type={showNewPw ? "text" : "password"}
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Minimum 8 chars with A-Z, a-z, 0-9"
                            className="w-full px-4 py-3 pr-10 rounded-xl border border-[var(--border-default)] bg-[var(--surface-2)] text-xs focus:outline-none focus:border-[var(--focus-border)]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPw((p) => !p)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                            aria-label="Toggle new password visibility"
                          >
                            {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {/* Strength Bar */}
                        <div className="mt-2 grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((level) => (
                            <div
                              key={level}
                              className={`h-1.5 rounded-full transition-colors ${
                                strengthScore >= level
                                  ? strengthScore <= 2
                                    ? "bg-amber-500"
                                    : "bg-emerald-500"
                                  : "bg-[var(--border-default)]"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold block mb-1.5">Confirm New Password</label>
                        <div className="relative">
                          <input
                            type={showConfirmPw ? "text" : "password"}
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            className="w-full px-4 py-3 pr-10 rounded-xl border border-[var(--border-default)] bg-[var(--surface-2)] text-xs focus:outline-none focus:border-[var(--focus-border)]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPw((p) => !p)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                            aria-label="Toggle confirm password visibility"
                          >
                            {showConfirmPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={pwSubmitting}
                        className="w-full py-3.5 rounded-xl bg-[#E11D72] text-white font-sora font-bold text-xs hover:bg-[#F02C82] disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E11D72]/20"
                      >
                        <KeyRound className="w-4 h-4" />
                        <span>{pwSubmitting ? "Updating Password..." : "Update Admin Password"}</span>
                      </button>
                    </form>
                  </div>

                  {/* Password Policy & Account Status */}
                  <div className="lg:col-span-5 p-7 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] shadow-lg space-y-5">
                    <h3 className="text-base font-bold font-sora flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#E11D72]" /> Password Requirements
                    </h3>
                    <ul className="space-y-2.5 text-xs">
                      {passwordChecks.map((check) => (
                        <li
                          key={check.label}
                          className={`flex items-center gap-2 ${
                            check.pass ? "text-emerald-500 font-medium" : "text-[var(--text-secondary)]"
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{check.label}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-[var(--border-default)] space-y-2 text-xs text-[var(--text-secondary)]">
                      <p className="font-semibold text-[var(--text-primary)]">Security Architecture</p>
                      <p>• Salted <code className="text-[var(--text-primary)]">scrypt</code> password hashing with constant-time verification.</p>
                      <p>• HMAC-SHA256 signed <code className="text-[var(--text-primary)]">HttpOnly</code> session cookie.</p>
                      <p>• Every password rotation is recorded in the <code className="text-[var(--text-primary)]">audit_logs</code> table.</p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Overview Tab */
                <div className="space-y-6">
                  {/* Stat Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="p-6 rounded-2xl bg-[var(--surface-1)] border border-[var(--border-default)]">
                      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                        <span>Demo Requests</span>
                        <Users className="w-4 h-4 text-[#E11D72]" />
                      </div>
                      <p className="text-3xl font-bold font-sora mt-2">{data.stats.demoRequestsCount}</p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-1">Recent enterprise leads</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-[var(--surface-1)] border border-[var(--border-default)]">
                      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                        <span>Contact Inquiries</span>
                        <Mail className="w-4 h-4 text-purple-500" />
                      </div>
                      <p className="text-3xl font-bold font-sora mt-2">{data.stats.contactSubmissionsCount}</p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-1">Inbound support &amp; sales messages</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-[var(--surface-1)] border border-[var(--border-default)]">
                      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                        <span>Security Audit Logs</span>
                        <Activity className="w-4 h-4 text-emerald-500" />
                      </div>
                      <p className="text-3xl font-bold font-sora mt-2">{data.stats.auditLogsCount}</p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-1">Recent system &amp; auth events</p>
                    </div>
                  </div>

                  {/* Quick Product Suite Links */}
                  <div className="p-6 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold font-sora">Flagship Product Pages</h2>
                      <button
                        onClick={() => setActiveTab("security")}
                        className="text-xs font-semibold text-[#E11D72] hover:underline flex items-center gap-1"
                      >
                        <KeyRound className="w-3.5 h-3.5" /> Manage Password
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        { title: "OSS/BSS Platform", href: "/platform", icon: Server },
                        { title: "AI Agentic RADIUS", href: "/radius-management", icon: Radio },
                        { title: "Cloud Playout (VPS)", href: "/cloud-playout", icon: Tv },
                        { title: "Digital Signage CMS", href: "/digital-signage", icon: MonitorPlay },
                      ].map((prod) => {
                        const Icon = prod.icon;
                        return (
                          <Link
                            key={prod.href}
                            href={prod.href}
                            className="p-4 rounded-xl bg-[var(--surface-2)] border border-[var(--border-default)] hover:border-[#E11D72]/50 transition-all flex items-center justify-between group"
                          >
                            <span className="flex items-center gap-2.5 text-xs font-semibold">
                              <Icon className="w-4 h-4 text-[#E11D72]" />
                              {prod.title}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5 text-[var(--text-secondary)] group-hover:text-[#E11D72]" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recent Audit Logs & Demo Requests */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-6 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] space-y-4">
                      <h2 className="text-base font-bold font-sora">Recent Demo Requests</h2>
                      {data.recentDemos.length === 0 ? (
                        <p className="text-xs text-[var(--text-secondary)]">No demo requests recorded yet.</p>
                      ) : (
                        <div className="space-y-3">
                          {data.recentDemos.map((demo) => (
                            <div
                              key={demo.id}
                              className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border-default)] text-xs"
                            >
                              <div className="font-semibold">{demo.fullName} · {demo.companyName}</div>
                              <div className="text-[var(--text-secondary)]">{demo.workEmail}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="p-6 rounded-3xl bg-[var(--surface-1)] border border-[var(--border-default)] space-y-4">
                      <h2 className="text-base font-bold font-sora">Recent Audit Events</h2>
                      {data.recentAudits.length === 0 ? (
                        <p className="text-xs text-[var(--text-secondary)]">No audit events recorded yet.</p>
                      ) : (
                        <div className="space-y-3">
                          {data.recentAudits.map((log) => (
                            <div
                              key={log.id}
                              className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border-default)] text-xs"
                            >
                              <div className="font-semibold">{log.action}</div>
                              <div className="text-[var(--text-secondary)]">
                                {log.targetDevice} · {log.status}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </SiteShell>
  );
}
