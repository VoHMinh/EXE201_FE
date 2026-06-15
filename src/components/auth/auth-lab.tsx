"use client";

import { GoogleLogin, GoogleOAuthProvider, type CredentialResponse } from "@react-oauth/google";
import {
  AlertCircle,
  BadgeCheck,
  Cookie,
  KeyRound,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  RefreshCcw,
  Server,
  ShieldCheck,
  UserPlus,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { redirectPathForRole } from "@/lib/auth-session";
import {
  ApiError,
  ApiResponse,
  AuthResult,
  UserProfile,
  authApi,
  getApiBaseUrl,
} from "@/lib/auth-api";

type AuthTab = "login" | "register" | "verify";

type AuthLabProps = {
  defaultTab?: AuthTab;
  initialLinkToken?: string;
};

type RequestLog = {
  action: string;
  ok: boolean;
  status?: number;
  payload?: unknown;
  at: string;
};

const ACCESS_TOKEN_KEY = "lastbite.accessToken";
const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

const emptyPartner = {
  email: "merchant@example.com",
  password: "Password@123",
  fullName: "Merchant Owner",
  ownerPhone: "0900000001",
  storeName: "LastBite Test Bakery",
  storeCategory: "BAKERY",
  storeAddress: "123 Nguyen Trai",
  storeDistrict: "District 1",
  storeCity: "Ho Chi Minh City",
};

export function AuthLab({ defaultTab = "login", initialLinkToken = "" }: AuthLabProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AuthTab>(initialLinkToken ? "verify" : defaultTab);
  const [accessToken, setAccessToken] = useState("");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [log, setLog] = useState<RequestLog | null>(null);
  const [manualIdToken, setManualIdToken] = useState("");
  const [linkToken, setLinkToken] = useState(initialLinkToken);
  const [loginForm, setLoginForm] = useState({
    email: "customer@example.com",
    password: "Password@123",
  });
  const [registerForm, setRegisterForm] = useState({
    email: "customer@example.com",
    password: "Password@123",
    fullName: "Customer Test",
    phone: "0900000000",
  });
  const [partnerForm, setPartnerForm] = useState(emptyPartner);
  const [otpForm, setOtpForm] = useState({
    email: "customer@example.com",
    otpCode: "",
  });

  const tokenPreview = useMemo(() => {
    if (!accessToken) return "No access token in memory";
    return `${accessToken.slice(0, 26)}...${accessToken.slice(-16)}`;
  }, [accessToken]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = window.localStorage.getItem(ACCESS_TOKEN_KEY);
      if (stored) setAccessToken(stored);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function persistAccessToken(token: string) {
    setAccessToken(token);
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }

  function clearSessionState() {
    setAccessToken("");
    setProfile(null);
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  }

  function writeLog(action: string, ok: boolean, payload?: unknown, status?: number) {
    setLog({ action, ok, payload, status, at: new Date().toLocaleTimeString() });
  }

  async function run<T>(action: string, task: () => Promise<ApiResponse<T>>) {
    setLoading(action);
    try {
      const response = await task();
      writeLog(action, true, response);
      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        writeLog(action, false, error.response, error.status);
      } else {
        writeLog(action, false, { message: String(error) });
      }
      throw error;
    } finally {
      setLoading(null);
    }
  }

  async function applyAuthResponse(action: string, response: ApiResponse<AuthResult>) {
    const token = response.result?.access_token;
    if (token) {
      persistAccessToken(token);
      const me = await authApi.me(token);
      router.push(redirectPathForRole(me.result?.roles?.[0] ?? "CUSTOMER"));
    }
    writeLog(action, true, response);
  }

  async function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await run("login", () => authApi.login(loginForm));
    await applyAuthResponse("login", response);
  }

  async function submitRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await run("register customer", () => authApi.registerCustomer(registerForm));
    setActiveTab("verify");
  }

  async function submitPartner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await run("register partner", () => authApi.registerPartner(partnerForm));
    setActiveTab("verify");
  }

  async function submitOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await run("verify otp", () => authApi.verifyOtp(otpForm));
    await applyAuthResponse("verify otp", response);
  }

  async function verifyEmailLink() {
    const response = await run("verify email link", () => authApi.verifyLink(linkToken));
    await applyAuthResponse("verify email link", response);
  }

  async function loginWithGoogleIdToken(idToken: string, action = "google oauth") {
    const response = await run(action, () => authApi.google(idToken));
    await applyAuthResponse(action, response);
  }

  function onGoogleSuccess(response: CredentialResponse) {
    if (!response.credential) {
      writeLog("google oauth", false, { message: "Google did not return an ID token credential." });
      return;
    }
    void loginWithGoogleIdToken(response.credential);
  }

  async function refreshToken() {
    const response = await run("refresh", () => authApi.refresh());
    await applyAuthResponse("refresh", response);
  }

  async function loadMe() {
    if (!accessToken) {
      writeLog("me", false, { message: "Missing access token. Login or refresh first." });
      return;
    }
    const response = await run("me", () => authApi.me(accessToken));
    setProfile(response.result ?? null);
  }

  async function logout() {
    if (!accessToken) return;
    await run("logout", () => authApi.logout(accessToken));
    clearSessionState();
  }

  async function logoutAll() {
    if (!accessToken) return;
    await run("logout all", () => authApi.logoutAll(accessToken));
    clearSessionState();
  }

  const busy = (key: string) => loading === key;

  return (
    <main className="min-h-[100dvh] bg-[#f6f5f2] text-[#191916]">
      <div className="mx-auto grid min-h-[100dvh] max-w-7xl grid-cols-1 gap-6 px-4 py-5 md:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] md:px-8 lg:py-8">
        <section className="flex min-h-[42vh] flex-col justify-between border border-[#d8d5cc] bg-[#efede7] p-6 md:min-h-0 md:p-8">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="rounded-md border border-[#cfcbc1] bg-white/70 text-[#39362f]">
                LastBite auth sandbox
              </Badge>
              <Badge className="rounded-md bg-[#194b37] text-white">OAuth focus</Badge>
            </div>
            <div className="max-w-2xl space-y-4">
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                Test login, register, cookie refresh, and Google OAuth in one place.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#5f5b52]">
                Built for the LastBite backend at <span className="font-mono text-[#191916]">{getApiBaseUrl()}</span>.
                Access token stays in the browser state; refresh token stays in the HttpOnly cookie set by Spring.
              </p>
            </div>
          </div>

          <div className="grid gap-3 pt-8 sm:grid-cols-3">
            <StatusTile icon={<KeyRound />} label="Access token" value={accessToken ? "present" : "missing"} />
            <StatusTile icon={<Cookie />} label="Refresh cookie" value="browser-managed" />
            <StatusTile icon={<Server />} label="BE target" value={getApiBaseUrl().replace("http://", "")} />
          </div>
        </section>

        <section className="space-y-6">
          <Card className="rounded-lg border-[#d8d5cc] bg-white shadow-none">
            <CardHeader className="space-y-2">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <ShieldCheck className="size-5" /> Auth control
              </CardTitle>
              <CardDescription>
                Login/Register/Verify all call the real backend endpoints.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as AuthTab)}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="login"><LogIn /> Login</TabsTrigger>
                  <TabsTrigger value="register"><UserPlus /> Register</TabsTrigger>
                  <TabsTrigger value="verify"><Mail /> Verify</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="mt-5 space-y-5">
                  <OAuthPanel
                    disabled={!googleClientId}
                    onSuccess={onGoogleSuccess}
                    onError={() => writeLog("google oauth", false, { message: "Google OAuth popup failed." })}
                    manualIdToken={manualIdToken}
                    setManualIdToken={setManualIdToken}
                    submitManual={() => void loginWithGoogleIdToken(manualIdToken, "manual google id token")}
                    loading={busy("google oauth") || busy("manual google id token")}
                  />
                  <Separator />
                  <form className="space-y-4" onSubmit={submitLogin}>
                    <Field label="Email" value={loginForm.email} onChange={(email) => setLoginForm((form) => ({ ...form, email }))} />
                    <Field label="Password" type="password" value={loginForm.password} onChange={(password) => setLoginForm((form) => ({ ...form, password }))} />
                    <Button type="submit" className="w-full" disabled={busy("login")}>
                      {busy("login") ? <Loader2 className="animate-spin" /> : <LogIn />}
                      Login with email
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="register" className="mt-5 space-y-5">
                  <form className="space-y-4" onSubmit={submitRegister}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Email" value={registerForm.email} onChange={(email) => setRegisterForm((form) => ({ ...form, email }))} />
                      <Field label="Phone" value={registerForm.phone} onChange={(phone) => setRegisterForm((form) => ({ ...form, phone }))} />
                    </div>
                    <Field label="Full name" value={registerForm.fullName} onChange={(fullName) => setRegisterForm((form) => ({ ...form, fullName }))} />
                    <Field label="Password" type="password" value={registerForm.password} onChange={(password) => setRegisterForm((form) => ({ ...form, password }))} />
                    <Button type="submit" className="w-full" disabled={busy("register customer")}>
                      {busy("register customer") ? <Loader2 className="animate-spin" /> : <UserPlus />}
                      Register customer
                    </Button>
                  </form>

                  <Separator />

                  <form className="space-y-4" onSubmit={submitPartner}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Partner email" value={partnerForm.email} onChange={(email) => setPartnerForm((form) => ({ ...form, email }))} />
                      <Field label="Owner phone" value={partnerForm.ownerPhone} onChange={(ownerPhone) => setPartnerForm((form) => ({ ...form, ownerPhone }))} />
                    </div>
                    <Field label="Owner name" value={partnerForm.fullName} onChange={(fullName) => setPartnerForm((form) => ({ ...form, fullName }))} />
                    <Field label="Password" type="password" value={partnerForm.password} onChange={(password) => setPartnerForm((form) => ({ ...form, password }))} />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Store name" value={partnerForm.storeName} onChange={(storeName) => setPartnerForm((form) => ({ ...form, storeName }))} />
                      <Field label="Category" value={partnerForm.storeCategory} onChange={(storeCategory) => setPartnerForm((form) => ({ ...form, storeCategory }))} />
                    </div>
                    <Field label="Store address" value={partnerForm.storeAddress} onChange={(storeAddress) => setPartnerForm((form) => ({ ...form, storeAddress }))} />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="District" value={partnerForm.storeDistrict} onChange={(storeDistrict) => setPartnerForm((form) => ({ ...form, storeDistrict }))} />
                      <Field label="City" value={partnerForm.storeCity} onChange={(storeCity) => setPartnerForm((form) => ({ ...form, storeCity }))} />
                    </div>
                    <Button type="submit" variant="outline" className="w-full" disabled={busy("register partner")}>
                      {busy("register partner") ? <Loader2 className="animate-spin" /> : <UserPlus />}
                      Register partner
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="verify" className="mt-5 space-y-5">
                  <div className="space-y-3">
                    <Label htmlFor="link-token">Email link token</Label>
                    <Textarea
                      id="link-token"
                      className="min-h-24 font-mono text-xs"
                      value={linkToken}
                      onChange={(event) => setLinkToken(event.target.value)}
                      placeholder="Paste token from /verify-email?token=..."
                    />
                    <Button onClick={verifyEmailLink} className="w-full" disabled={!linkToken || busy("verify email link")}>
                      {busy("verify email link") ? <Loader2 className="animate-spin" /> : <BadgeCheck />}
                      Verify email link
                    </Button>
                  </div>

                  <Separator />

                  <form className="space-y-4" onSubmit={submitOtp}>
                    <Field label="Email" value={otpForm.email} onChange={(email) => setOtpForm((form) => ({ ...form, email }))} />
                    <Field label="OTP code" value={otpForm.otpCode} onChange={(otpCode) => setOtpForm((form) => ({ ...form, otpCode }))} />
                    <div className="grid gap-2 sm:grid-cols-3">
                      <Button type="submit" disabled={busy("verify otp")}>
                        {busy("verify otp") ? <Loader2 className="animate-spin" /> : <BadgeCheck />}
                        Verify OTP
                      </Button>
                      <Button type="button" variant="outline" onClick={() => void run("resend otp", () => authApi.resendOtp(otpForm.email))}>
                        <Mail /> Resend OTP
                      </Button>
                      <Button type="button" variant="outline" onClick={() => void run("resend link", () => authApi.resendVerificationLink(otpForm.email))}>
                        <Mail /> Resend link
                      </Button>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6 md:col-span-2">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <Card className="rounded-lg border-[#d8d5cc] bg-white shadow-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><UserRound className="size-5" /> Session</CardTitle>
                <CardDescription>{tokenPreview}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <Button variant="outline" onClick={refreshToken} disabled={busy("refresh")}>
                    {busy("refresh") ? <Loader2 className="animate-spin" /> : <RefreshCcw />}
                    Refresh
                  </Button>
                  <Button variant="outline" onClick={loadMe} disabled={!accessToken || busy("me")}>
                    {busy("me") ? <Loader2 className="animate-spin" /> : <UserRound />}
                    /auth/me
                  </Button>
                  <Button variant="destructive" onClick={logout} disabled={!accessToken || busy("logout")}>
                    {busy("logout") ? <Loader2 className="animate-spin" /> : <LogOut />}
                    Logout
                  </Button>
                  <Button variant="destructive" onClick={logoutAll} disabled={!accessToken || busy("logout all")}>
                    {busy("logout all") ? <Loader2 className="animate-spin" /> : <LogOut />}
                    Logout all
                  </Button>
                </div>

                {profile ? (
                  <div className="rounded-lg border border-[#dfdcd3] bg-[#faf9f6] p-4 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{profile.roles?.join(", ")}</Badge>
                      <Badge variant="secondary">{profile.authProvider}</Badge>
                      <Badge variant={profile.emailVerified ? "default" : "secondary"}>
                        {profile.emailVerified ? "email verified" : "email pending"}
                      </Badge>
                    </div>
                    <div className="mt-3 space-y-1 text-[#4d4a43]">
                      <p className="font-medium text-[#191916]">{profile.fullName}</p>
                      <p>{profile.email}</p>
                      <p>{profile.id}</p>
                    </div>
                  </div>
                ) : null}
              </CardContent>
            </Card>

            <Card className="rounded-lg border-[#d8d5cc] bg-[#181713] text-[#f6f5ef] shadow-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Server className="size-5" /> Response log</CardTitle>
                <CardDescription className="text-[#b9b4a8]">
                  Latest backend response, including API code and validation errors.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {log ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={log.ok ? "bg-[#2f6b4f]" : "bg-[#9b2f2f]"}>{log.ok ? "OK" : "ERROR"}</Badge>
                      <span className="font-mono text-xs text-[#c9c4b8]">{log.action}</span>
                      <span className="font-mono text-xs text-[#817b6f]">{log.at}</span>
                      {log.status ? <span className="font-mono text-xs text-[#817b6f]">HTTP {log.status}</span> : null}
                    </div>
                    <pre className="max-h-96 overflow-auto rounded-md bg-black/35 p-4 text-xs leading-5 text-[#e8e2d7]">
                      {JSON.stringify(log.payload, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="rounded-md border border-white/10 bg-white/5 p-4 text-sm text-[#b9b4a8]">
                    No request has been sent yet.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}

function StatusTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#d8d5cc] bg-white/60 p-4">
      <div className="mb-3 flex size-8 items-center justify-center rounded-md bg-[#194b37] text-white [&_svg]:size-4">
        {icon}
      </div>
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#817b6f]">{label}</p>
      <p className="mt-1 truncate font-mono text-sm text-[#191916]">{value}</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function OAuthPanel({
  disabled,
  onSuccess,
  onError,
  manualIdToken,
  setManualIdToken,
  submitManual,
  loading,
}: {
  disabled: boolean;
  onSuccess: (credentialResponse: CredentialResponse) => void;
  onError: () => void;
  manualIdToken: string;
  setManualIdToken: (value: string) => void;
  submitManual: () => void;
  loading: boolean;
}) {
  return (
    <div className="space-y-4 rounded-lg border border-[#d8d5cc] bg-[#faf9f6] p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 font-semibold"><ShieldCheck className="size-4" /> Google OAuth</h2>
          <p className="mt-1 text-sm leading-6 text-[#5f5b52]">
            Google returns an ID token; this screen sends it to `/api/v1/auth/google`.
          </p>
        </div>
        <Badge variant={disabled ? "secondary" : "default"}>{disabled ? "missing client id" : "configured"}</Badge>
      </div>

      {disabled ? (
        <Alert>
          <AlertCircle className="size-4" />
          <AlertTitle>Missing Google client id</AlertTitle>
          <AlertDescription>Set `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in `.env.local`, then restart Next.</AlertDescription>
        </Alert>
      ) : (
        <div className="overflow-hidden rounded-md border border-[#dfdcd3] bg-white p-3">
          <GoogleOAuthProvider clientId={googleClientId}>
            <GoogleLogin onSuccess={onSuccess} onError={onError} useOneTap />
          </GoogleOAuthProvider>
        </div>
      )}

      <div className="space-y-3">
        <Label htmlFor="manual-id-token">Manual Google ID token</Label>
        <Textarea
          id="manual-id-token"
          value={manualIdToken}
          onChange={(event) => setManualIdToken(event.target.value)}
          placeholder="Paste credential from Google Identity Services for direct BE testing"
          className="min-h-20 font-mono text-xs"
        />
        <Button type="button" variant="outline" className="w-full" onClick={submitManual} disabled={!manualIdToken || loading}>
          {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck />}
          Send ID token to backend
        </Button>
      </div>
    </div>
  );
}
