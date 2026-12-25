"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Download,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";

type RfqStatus = "new" | "reviewing" | "quoted" | "won" | "closed";

type RfqRow = {
  id: string;
  reference_code: string;
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  urgency: string;
  budget_range: string | null;
  details: string | null;
  boq_storage_path: string | null;
  boq_file_name: string | null;
  boq_file_size: number | null;
  status: RfqStatus;
  created_at: string;
};

type AdminSession = {
  accessToken: string;
  email: string;
};

const SESSION_KEY = "ne_admin_session";
const BUCKET = "rfq-boq-uploads";

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

const STATUS_OPTIONS: { value: RfqStatus; label: string; style: string }[] = [
  { value: "new", label: "New", style: "bg-brand-soft text-brand-dark border-brand-dark/20" },
  { value: "reviewing", label: "Reviewing", style: "bg-amber-50 text-amber-800 border-amber-200" },
  { value: "quoted", label: "Quoted", style: "bg-sky-50 text-sky-800 border-sky-200" },
  { value: "won", label: "Won", style: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  { value: "closed", label: "Closed", style: "bg-zinc-100 text-zinc-700 border-zinc-200" },
];

function statusStyle(status: RfqStatus) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.style ?? STATUS_OPTIONS[0].style;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

function formatBytes(bytes: number | null) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function authHeaders(accessToken: string) {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${accessToken}`,
  };
}

export default function AdminInbox() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Inbox state
  const [rows, setRows] = useState<RfqRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | RfqStatus>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AdminSession;
        if (parsed?.accessToken && parsed?.email) {
          setSession(parsed);
        }
      }
    } catch {
      // Ignore storage parsing errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const signOut = useCallback(() => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
    setSession(null);
    setRows([]);
    setError("");
    setPassword("");
  }, []);

  const fetchRows = useCallback(
    async (activeSession: AdminSession) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/rfq_submissions?select=*&order=created_at.desc`,
          {
            method: "GET",
            headers: authHeaders(activeSession.accessToken),
          }
        );

        if (res.status === 401 || res.status === 403) {
          signOut();
          setLoginError("Your session expired or lacks admin access. Please sign in again.");
          return;
        }

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(text || `Failed to load RFQs (${res.status}).`);
        }

        const data = (await res.json()) as RfqRow[];
        setRows(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load RFQs.");
      } finally {
        setLoading(false);
      }
    },
    [signOut]
  );

  useEffect(() => {
    if (session) {
      void fetchRows(session);
    }
  }, [session, fetchRows]);

  const onLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError("");
    if (!SUPABASE_URL || !SUPABASE_KEY) {
      setLoginError("Supabase environment variables are missing.");
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        access_token?: string;
        user?: { email?: string; app_metadata?: { role?: string } };
        error_description?: string;
        msg?: string;
      };

      if (!res.ok || !data.access_token || !data.user) {
        setLoginError(data.error_description || data.msg || "Invalid email or password.");
        return;
      }

      if (data.user.app_metadata?.role !== "admin") {
        setLoginError(
          "This account is signed in, but does not have admin access (app_metadata.role must be 'admin')."
        );
        return;
      }

      const nextSession: AdminSession = {
        accessToken: data.access_token,
        email: data.user.email ?? email.trim(),
      };
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      setSession(nextSession);
    } catch {
      setLoginError("Network error while signing in. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const updateStatus = async (id: string, nextStatus: RfqStatus) => {
    if (!session) return;
    setBusyId(id);
    setError("");
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rfq_submissions?id=eq.${id}`, {
        method: "PATCH",
        headers: {
          ...authHeaders(session.accessToken),
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) {
        throw new Error(`Could not update status (${res.status}).`);
      }

      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status.");
    } finally {
      setBusyId(null);
    }
  };

  const downloadBoq = async (row: RfqRow) => {
    if (!session || !row.boq_storage_path) return;
    setBusyId(row.id);
    setError("");
    try {
      const encodedPath = row.boq_storage_path
        .split("/")
        .map((seg) => encodeURIComponent(seg))
        .join("/");

      const res = await fetch(`${SUPABASE_URL}/storage/v1/object/sign/${BUCKET}/${encodedPath}`, {
        method: "POST",
        headers: {
          ...authHeaders(session.accessToken),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ expiresIn: 60 }),
      });

      if (!res.ok) {
        throw new Error(`Could not generate download link (${res.status}).`);
      }

      const data = (await res.json()) as { signedURL?: string };
      if (!data.signedURL) {
        throw new Error("Signed download URL was not returned.");
      }

      const signedUrl = data.signedURL.startsWith("http")
        ? data.signedURL
        : `${SUPABASE_URL}/storage/v1${data.signedURL}`;
      window.open(signedUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to download BOQ file.");
    } finally {
      setBusyId(null);
    }
  };

  const deleteRow = async (row: RfqRow) => {
    if (!session) return;
    setBusyId(row.id);
    setError("");
    try {
      if (row.boq_storage_path) {
        const encodedPath = row.boq_storage_path
          .split("/")
          .map((seg) => encodeURIComponent(seg))
          .join("/");
        await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${encodedPath}`, {
          method: "DELETE",
          headers: authHeaders(session.accessToken),
        }).catch(() => undefined);
      }

      const res = await fetch(`${SUPABASE_URL}/rest/v1/rfq_submissions?id=eq.${row.id}`, {
        method: "DELETE",
        headers: authHeaders(session.accessToken),
      });

      if (!res.ok) {
        throw new Error(`Could not delete RFQ (${res.status}).`);
      }

      setRows((prev) => prev.filter((r) => r.id !== row.id));
      setConfirmDeleteId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete RFQ.");
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      all: rows.length,
      new: 0,
      reviewing: 0,
      quoted: 0,
      won: 0,
      closed: 0,
    };
    for (const r of rows) {
      map[r.status] = (map[r.status] ?? 0) + 1;
    }
    return map;
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filterStatus !== "all" && r.status !== filterStatus) return false;
      if (!q) return true;
      return [
        r.reference_code,
        r.full_name,
        r.organization,
        r.email,
        r.phone,
        r.service,
        r.details ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [rows, filterStatus, query]);

  if (!hydrated) {
    return (
      <div className="shell flex min-h-[55vh] items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-brand-dark" aria-hidden="true" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="shell py-14 sm:py-20">
        <div className="mx-auto max-w-md rounded-[28px] border border-line bg-white p-7 shadow-card sm:p-9">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-ink">
            RFQ Admin Inbox
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Sign in with your approved Narayanaa Enterprise admin account to review quote
            requests and download private BOQ files.
          </p>

          {loginError && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-brand-dark/30 bg-brand-soft px-4 py-3 text-xs font-semibold leading-relaxed text-brand-dark"
            >
              {loginError}
            </div>
          )}

          <form onSubmit={onLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="field-label">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field-input"
                placeholder="admin@company.com"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="field-label">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field-input"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loginLoading}
              className="btn-primary w-full disabled:opacity-75"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                "Sign In to Inbox"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-10 sm:py-12">
      {/* Header bar */}
      <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Internal Workspace</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">
            RFQ Inbox
          </h1>
          <p className="mt-1 text-sm text-muted">
            Signed in as <span className="font-semibold text-ink">{session.email}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void fetchRows(session)}
            disabled={loading}
            className="btn-secondary min-h-[42px] px-4 py-2 text-xs"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={signOut}
            className="btn-secondary min-h-[42px] px-4 py-2 text-xs"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Stat strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { key: "all", label: "Total" },
          { key: "new", label: "New" },
          { key: "reviewing", label: "Reviewing" },
          { key: "quoted", label: "Quoted" },
          { key: "won", label: "Won" },
        ].map((stat) => (
          <div
            key={stat.key}
            className="rounded-2xl border border-line bg-white px-4 py-3.5 shadow-sm"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink tabular-nums">
              {counts[stat.key] ?? 0}
            </p>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterStatus("all")}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
              filterStatus === "all"
                ? "border-ink bg-ink text-canvas"
                : "border-line bg-white text-muted hover:text-ink"
            }`}
          >
            All ({counts.all})
          </button>
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilterStatus(opt.value)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                filterStatus === opt.value
                  ? "border-ink bg-ink text-canvas"
                  : "border-line bg-white text-muted hover:text-ink"
              }`}
            >
              {opt.label} ({counts[opt.value] ?? 0})
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company, ref, email..."
            className="field-input py-2.5 pl-10 text-sm"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-brand-dark/30 bg-brand-soft px-4 py-3 text-sm font-semibold text-brand-dark"
        >
          {error}
        </div>
      )}

      {/* List */}
      <div className="mt-6 space-y-4">
        {loading && rows.length === 0 ? (
          <div className="flex items-center justify-center rounded-2xl border border-line bg-white py-16 text-sm text-muted">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-brand-dark" aria-hidden="true" />
            Loading RFQ submissions...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white px-6 py-16 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-muted/40" aria-hidden="true" />
            <p className="mt-3 text-base font-bold text-ink">No matching RFQs</p>
            <p className="mt-1 text-sm text-muted">
              {rows.length === 0
                ? "New quote requests submitted on /contact will appear here automatically."
                : "Try clearing the search or switching status filters."}
            </p>
          </div>
        ) : (
          filtered.map((row) => {
            const digits = row.phone.replace(/\D/g, "");
            const waHref = digits
              ? `https://wa.me/${digits}?text=${encodeURIComponent(
                  `Hi ${row.full_name}, regarding your RFQ ${row.reference_code} with Narayanaa Enterprise.`
                )}`
              : null;

            return (
              <article
                key={row.id}
                className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-ink">
                        {row.reference_code}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${statusStyle(
                          row.status
                        )}`}
                      >
                        {row.status}
                      </span>
                      <span className="text-xs text-muted">
                        {formatDate(row.created_at)} IST
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-display text-xl font-extrabold text-ink">
                      {row.organization}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-muted">
                      {row.full_name} · <span className="text-ink">{row.service}</span>
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-semibold text-ink">
                        {row.urgency}
                      </span>
                      {row.budget_range && (
                        <span className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-semibold text-ink">
                          {row.budget_range}
                        </span>
                      )}
                    </div>

                    {row.details && (
                      <p className="mt-4 whitespace-pre-wrap rounded-xl bg-canvas p-3.5 text-sm leading-relaxed text-ink/85">
                        {row.details}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
                      <a
                        href={`mailto:${row.email}?subject=${encodeURIComponent(
                          `Quotation for ${row.reference_code} — Narayanaa Enterprise`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-brand-dark hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        {row.email}
                      </a>
                      <a
                        href={`tel:${row.phone}`}
                        className="inline-flex items-center gap-1.5 font-mono text-ink hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {row.phone}
                      </a>
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          WhatsApp reply
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex shrink-0 flex-wrap items-center gap-2 lg:w-56 lg:flex-col lg:items-stretch">
                    <select
                      aria-label={`Status for ${row.reference_code}`}
                      value={row.status}
                      disabled={busyId === row.id}
                      onChange={(e) => void updateStatus(row.id, e.target.value as RfqStatus)}
                      className="field-input py-2 text-xs font-bold"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          Status: {opt.label}
                        </option>
                      ))}
                    </select>

                    {row.boq_storage_path && (
                      <button
                        type="button"
                        disabled={busyId === row.id}
                        onClick={() => void downloadBoq(row)}
                        className="btn-secondary min-h-[40px] px-3 py-2 text-xs"
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          BOQ {formatBytes(row.boq_file_size)}
                        </span>
                      </button>
                    )}

                    {confirmDeleteId === row.id ? (
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === row.id}
                          onClick={() => void deleteRow(row)}
                          className="btn min-h-[38px] flex-1 bg-red-600 px-3 py-1.5 text-xs text-white hover:bg-red-700"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="btn-secondary min-h-[38px] px-3 py-1.5 text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(row.id)}
                        className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
