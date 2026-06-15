"use client";

import {
  AlertCircle,
  BadgeCheck,
  CircleUserRound,
  Cookie,
  DoorOpen,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCcw,
  Server,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ApiError, ApiResponse, AuthResult, UserProfile, authApi, getApiBaseUrl } from "@/lib/auth-api";

const ACCESS_TOKEN_KEY = "lastbite.accessToken";

type RequestLog = {
  action: string;
  ok: boolean;
  status?: number;
  payload?: unknown;
  at: string;
};

export function AuthDashboard() {
  const router = useRouter();
  const [accessToken, setAccessToken] = useState("");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<string | null>("boot");
  const [log, setLog] = useState<RequestLog | null>(null);

  const writeLog = useCallback((action: string, ok: boolean, payload?: unknown, status?: number) => {
    setLog({ action, ok, payload, status, at: new Date().toLocaleTimeString() });
  }, []);

  const run = useCallback(async <T,>(action: string, task: () => Promise<ApiResponse<T>>) => {
    setLoading(action);
    try {
      const response = await task();
      writeLog(action, true, response);
      return response;
    } catch (error) {
      if (error instanceof ApiError) writeLog(action, false, error.response, error.status);
      else writeLog(action, false, { message: String(error) });
      throw error;
    } finally {
      setLoading(null);
    }
  }, [writeLog]);

  const loadProfile = useCallback(async (token: string) => {
    const response = await run("/auth/me", () => authApi.me(token));
    setProfile(response.result ?? null);
  }, [run]);

  const applyAuthResult = useCallback(async (action: string, response: ApiResponse<AuthResult>) => {
    const token = response.result?.access_token;
    if (!token) {
      writeLog(action, false, { message: "Backend did not return access_token.", response });
      return;
    }
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
    setAccessToken(token);
    await loadProfile(token);
  }, [loadProfile, writeLog]);

  const refreshFromCookie = useCallback(async () => {
    const response = await run("refresh", () => authApi.refresh());
    await applyAuthResult("refresh", response);
  }, [applyAuthResult, run]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = window.localStorage.getItem(ACCESS_TOKEN_KEY) ?? "";
      if (stored) {
        setAccessToken(stored);
        void loadProfile(stored).catch(() => undefined);
        return;
      }
      void refreshFromCookie().catch(() => setLoading(null));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadProfile, refreshFromCookie]);

  const tokenPreview = useMemo(() => {
    if (!accessToken) return "No access token in localStorage";
    return `${accessToken.slice(0, 28)}...${accessToken.slice(-18)}`;
  }, [accessToken]);

  const profileInitials = useMemo(() => {
    const source = profile?.fullName?.trim() || profile?.email || "U";
    return source
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }, [profile?.email, profile?.fullName]);

  const busy = (key: string) => loading === key;

  async function loadMe() {
    if (!accessToken) {
      writeLog("/auth/me", false, { message: "Missing access token. Login or refresh first." });
      return;
    }
    await loadProfile(accessToken);
  }

  async function logoutCurrent() {
    if (!accessToken) {
      writeLog("logout", false, { message: "Missing access token. Login first." });
      return;
    }
    await run("logout", () => authApi.logout(accessToken));
    clearSession();
    router.replace("/login");
  }

  async function logoutAll() {
    if (!accessToken) {
      writeLog("logout all", false, { message: "Missing access token. Login first." });
      return;
    }
    await run("logout all", () => authApi.logoutAll(accessToken));
    clearSession();
    router.replace("/login");
  }

  function clearSession() {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    setAccessToken("");
    setProfile(null);
  }

  function clearLocalOnly() {
    clearSession();
    writeLog("clear local token", true, { message: "Only localStorage access token was removed. HttpOnly refresh cookie may still exist." });
  }
  return (
    <main className="min-h-[100dvh] bg-[#f7f7f4] text-[#171815]">
      <div className="mx-auto flex min-h-[100dvh] max-w-7xl flex-col gap-6 px-4 py-5 md:px-8 lg:py-8">
        <header className="flex flex-col gap-4 border border-[#d9d8d0] bg-[#ecefe8] p-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-md bg-[#18563f] text-white">Authenticated area</Badge>
              <Badge variant="secondary" className="rounded-md border border-[#cfd3ca] bg-white/70 text-[#373a33]">{getApiBaseUrl()}</Badge>
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">LastBite session dashboard</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5d6258]">
                Use this page after email login, verified email link, OTP, or Google OAuth to test the authenticated flow.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => router.push("/login")}><DoorOpen /> Login page</Button>
            <Button variant="destructive" onClick={() => void logoutCurrent()} disabled={!accessToken || busy("logout")}>
              {busy("logout") ? <Loader2 className="animate-spin" /> : <LogOut />} Logout
            </Button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <StatusCard icon={<KeyRound />} label="Access token" value={accessToken ? "present" : "missing"} detail={tokenPreview} />
          <StatusCard icon={<Cookie />} label="Refresh cookie" value="HttpOnly" detail="Browser sends it automatically when credentials: include is used." />
          <StatusCard icon={<Server />} label="Auth state" value={profile ? "loaded" : "unknown"} detail={profile ? profile.email ?? profile.username ?? profile.fullName : "Call /auth/me or refresh from cookie."} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-lg border-[#d9d8d0] bg-white shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl"><CircleUserRound className="size-5" /> Current user</CardTitle>
              <CardDescription>Loaded from GET /api/v1/auth/me with bearer access token.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {profile ? (
                <div className="space-y-5">
                  <div className="flex flex-col gap-4 rounded-lg border border-[#e1e0d8] bg-[#f9faf7] p-4 sm:flex-row sm:items-center">
                    <ProfileAvatar profile={profile} initials={profileInitials} />
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-lg font-semibold text-[#171815]">{profile.fullName || profile.email || profile.username}</p>
                      <p className="break-all font-mono text-xs text-[#5d6258]">{profile.avatarUrl ?? "No avatar URL from backend"}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{profile.roles?.join(", ")}</Badge>
                    <Badge variant="secondary">{profile.status}</Badge>
                    <Badge variant="secondary">{profile.authProvider}</Badge>
                    <Badge variant={profile.emailVerified ? "default" : "secondary"}>{profile.emailVerified ? "email verified" : "email pending"}</Badge>
                  </div>
                  <div className="grid gap-3 text-sm text-[#4f554b]">
                    <InfoRow label="User id" value={profile.id} />
                    <InfoRow label="Full name" value={profile.fullName} />
                    <InfoRow label="Email" value={profile.email ?? "Không dùng email"} />
                    <InfoRow label="Phone" value={profile.phone ?? "empty"} />
                    <InfoRow label="Created at" value={profile.createdAt ?? "empty"} />
                  </div>
                </div>
              ) : (
                <Alert>
                  <AlertCircle className="size-4" />
                  <AlertTitle>No profile loaded</AlertTitle>
                  <AlertDescription>If Redis/backend is down, refresh and logout APIs can fail. Start Redis first, then reload this page.</AlertDescription>
                </Alert>
              )}

              <Separator />

              <div className="grid gap-2 sm:grid-cols-2">
                <Button variant="outline" onClick={() => void refreshFromCookie()} disabled={busy("refresh")}>
                  {busy("refresh") ? <Loader2 className="animate-spin" /> : <RefreshCcw />} Refresh access token
                </Button>
                <Button variant="outline" onClick={() => void loadMe()} disabled={!accessToken || busy("/auth/me")}>
                  {busy("/auth/me") ? <Loader2 className="animate-spin" /> : <BadgeCheck />} Call /auth/me
                </Button>
                <Button variant="destructive" onClick={() => void logoutCurrent()} disabled={!accessToken || busy("logout")}>
                  {busy("logout") ? <Loader2 className="animate-spin" /> : <LogOut />} Logout this session
                </Button>
                <Button variant="destructive" onClick={() => void logoutAll()} disabled={!accessToken || busy("logout all")}>
                  {busy("logout all") ? <Loader2 className="animate-spin" /> : <ShieldCheck />} Logout all devices
                </Button>
                <Button variant="outline" className="sm:col-span-2" onClick={clearLocalOnly}><Trash2 /> Clear local access token only</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-lg border-[#d9d8d0] bg-[#171815] text-[#f7f7f4] shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl"><Server className="size-5" /> API response log</CardTitle>
              <CardDescription className="text-[#c1c6bb]">Logout, logout-all, refresh, and /auth/me responses show here.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading === "boot" ? (
                <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 p-4 text-sm text-[#c1c6bb]"><Loader2 className="size-4 animate-spin" /> Checking token and refresh cookie</div>
              ) : log ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className={log.ok ? "bg-[#2f6b4f]" : "bg-[#9b2f2f]"}>{log.ok ? "OK" : "ERROR"}</Badge>
                    <span className="font-mono text-xs text-[#d3d8ce]">{log.action}</span>
                    <span className="font-mono text-xs text-[#9fa797]">{log.at}</span>
                    {log.status ? <span className="font-mono text-xs text-[#9fa797]">HTTP {log.status}</span> : null}
                  </div>
                  <pre className="max-h-[34rem] overflow-auto rounded-md bg-black/35 p-4 text-xs leading-5 text-[#ebece8]">{JSON.stringify(log.payload, null, 2)}</pre>
                </div>
              ) : (
                <div className="rounded-md border border-white/10 bg-white/5 p-4 text-sm text-[#c1c6bb]">No session API has been called yet.</div>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
function StatusCard({ icon, label, value, detail }: { icon: ReactNode; label: string; value: string; detail: string }) {
  return (
    <Card className="rounded-lg border-[#d9d8d0] bg-white shadow-none">
      <CardContent className="p-5">
        <div className="mb-4 flex size-9 items-center justify-center rounded-md bg-[#18563f] text-white [&_svg]:size-4">{icon}</div>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#777d70]">{label}</p>
        <p className="mt-1 text-lg font-semibold">{value}</p>
        <p className="mt-2 break-words font-mono text-xs leading-5 text-[#5d6258]">{detail}</p>
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 rounded-md border border-[#e1e0d8] bg-[#f9faf7] p-3 sm:grid-cols-[120px_minmax(0,1fr)]">
      <span className="text-xs font-medium uppercase tracking-[0.1em] text-[#777d70]">{label}</span>
      <span className="break-words font-mono text-xs text-[#171815]">{value}</span>
    </div>
  );
}

function ProfileAvatar({ profile, initials }: { profile: UserProfile; initials: string }) {
  return (
    <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#cfd3ca] bg-[#e8ece4] text-2xl font-semibold text-[#18563f] shadow-sm">
      {profile.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profile.avatarUrl} alt={`${profile.fullName || profile.email || profile.username || "User"} avatar`} className="size-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
