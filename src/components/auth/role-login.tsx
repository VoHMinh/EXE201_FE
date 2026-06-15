"use client";

import { GoogleLogin, GoogleOAuthProvider, type CredentialResponse } from "@react-oauth/google";
import { Loader2, LogIn, ShieldCheck, Store, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiError, AuthResult, UserProfile, authApi } from "@/lib/auth-api";
import { redirectPathForRole, setStoredAccessToken } from "@/lib/auth-session";

type Role = "CUSTOMER" | "MERCHANT_OWNER" | "ADMIN";
const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

const roleCopy: Record<Role, { label: string; description: string }> = {
  CUSTOMER: { label: "Khách hàng", description: "Khám phá cửa hàng và Surprise Bag gần bạn." },
  MERCHANT_OWNER: { label: "Cửa hàng", description: "Chủ doanh nghiệp hoặc nhân sự vận hành cửa hàng." },
  ADMIN: { label: "Quản trị", description: "Kiểm tra và duyệt hồ sơ cửa hàng." },
};

export function RoleLogin() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("CUSTOMER");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [merchantLoginType, setMerchantLoginType] = useState<"owner" | "staff">("owner");
  const [form, setForm] = useState({ email: "", password: "", fullName: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function completeAuth(auth: AuthResult, expectedRole: Role) {
    setStoredAccessToken(auth.access_token);
    const me = await authApi.me(auth.access_token);
    const profile = me.result as UserProfile;
    if (!profile || !profile.roles?.includes(expectedRole)) {
      throw new Error(`Tài khoản này không có quyền ${expectedRole}.`);
    }
    router.replace(redirectPathForRole(expectedRole));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      if (mode === "register") {
        if (role === "ADMIN") throw new Error("Admin không đăng ký công khai.");
        const body = { email: form.email, password: form.password, fullName: form.fullName, phone: form.phone || undefined };
        if (role === "MERCHANT_OWNER") await authApi.registerMerchant(body);
        else await authApi.registerCustomer(body);
        setMessage({ ok: true, text: "Đăng ký thành công. Hãy mở email và bấm link xác minh." });
        return;
      }
      const response = role === "MERCHANT_OWNER" && merchantLoginType === "staff"
        ? await authApi.storeLogin({ username: form.email, password: form.password })
        : await authApi.login({ email: form.email, password: form.password });
      if (!response.result) throw new Error("Backend không trả access token.");
      if (role === "MERCHANT_OWNER" && merchantLoginType === "staff") {
        setStoredAccessToken(response.result.access_token);
        const me = await authApi.me(response.result.access_token);
        const storeRole = me.result?.roles?.find((item) => item === "MANAGER" || item === "STAFF");
        if (!storeRole) throw new Error("Tài khoản không có quyền vận hành cửa hàng.");
        router.replace(me.result?.mustChangePassword ? "/change-initial-password" : "/store-workspace");
        return;
      }
      await completeAuth(response.result, role);
    } catch (error) {
      const text = error instanceof ApiError ? error.response?.message ?? error.message : error instanceof Error ? error.message : String(error);
      setMessage({ ok: false, text });
    } finally {
      setLoading(false);
    }
  }

  async function googleSuccess(response: CredentialResponse) {
    if (!response.credential) return;
    setLoading(true);
    setMessage(null);
    try {
      const auth = await authApi.google(response.credential);
      if (!auth.result) throw new Error("Backend không trả access token.");
      await completeAuth(auth.result, "CUSTOMER");
    } catch (error) {
      setMessage({ ok: false, text: error instanceof Error ? error.message : String(error) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[100dvh] bg-[#f5f6f2] px-4 py-8 text-[#171815]">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_480px]">
        <section className="flex min-h-[420px] flex-col justify-between border border-[#d7dbd2] bg-[#e9eee7] p-7 lg:min-h-[720px] lg:p-10">
          <div className="space-y-5">
            <Badge className="rounded-md bg-[#18563f] text-white">LastBite</Badge>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">Một cổng đăng nhập, ba không gian làm việc rõ ràng.</h1>
            <p className="max-w-xl text-base leading-7 text-[#596157]">Chọn đúng vai trò để hệ thống kiểm tra quyền và đưa bạn đến customer app, merchant workspace hoặc admin review.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <RoleNote icon={<UserRound />} title="Khách hàng" text="Bag discovery và map" />
            <RoleNote icon={<Store />} title="Cửa hàng" text="Hồ sơ và xét duyệt" />
            <RoleNote icon={<ShieldCheck />} title="Admin" text="Approve hoặc reject" />
          </div>
        </section>

        <Card className="h-fit rounded-lg border-[#d7dbd2] bg-white shadow-none">
          <CardHeader>
            <CardTitle className="text-2xl">Đăng nhập LastBite</CardTitle>
            <CardDescription>{roleCopy[role].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <Tabs value={role} onValueChange={(value) => { setRole(value as Role); setMessage(null); }}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="CUSTOMER">Customer</TabsTrigger>
                <TabsTrigger value="MERCHANT_OWNER">Store</TabsTrigger>
                <TabsTrigger value="ADMIN">Admin</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="grid grid-cols-2 gap-2">
              <Button variant={mode === "login" ? "default" : "outline"} onClick={() => setMode("login")}>Đăng nhập</Button>
              <Button variant={mode === "register" ? "default" : "outline"} onClick={() => setMode("register")} disabled={role === "ADMIN"}>Đăng ký</Button>
            </div>

            {role === "MERCHANT_OWNER" && mode === "login" ? (
              <div className="grid grid-cols-2 gap-2 border border-[#d7dbd2] bg-[#f6f7f4] p-1">
                <Button type="button" variant={merchantLoginType === "owner" ? "default" : "ghost"} onClick={() => setMerchantLoginType("owner")}>Chủ doanh nghiệp</Button>
                <Button type="button" variant={merchantLoginType === "staff" ? "default" : "ghost"} onClick={() => setMerchantLoginType("staff")}>Nhân viên</Button>
              </div>
            ) : null}

            {role === "CUSTOMER" && mode === "login" && googleClientId ? (
              <GoogleOAuthProvider clientId={googleClientId}>
                <div className="overflow-hidden border border-[#d7dbd2] p-3">
                  <GoogleLogin onSuccess={(response) => void googleSuccess(response)} onError={() => setMessage({ ok: false, text: "Google OAuth thất bại." })} />
                </div>
              </GoogleOAuthProvider>
            ) : null}

            <form className="space-y-4" onSubmit={submit}>
              {mode === "register" ? (
                <>
                  <Field label="Họ tên" value={form.fullName} onChange={(fullName) => setForm((old) => ({ ...old, fullName }))} />
                  <Field label="Số điện thoại" value={form.phone} onChange={(phone) => setForm((old) => ({ ...old, phone }))} />
                </>
              ) : null}
              <Field label={role === "MERCHANT_OWNER" && merchantLoginType === "staff" && mode === "login" ? "Tên đăng nhập" : "Email"} type={role === "MERCHANT_OWNER" && merchantLoginType === "staff" && mode === "login" ? "text" : "email"} value={form.email} onChange={(email) => setForm((old) => ({ ...old, email }))} />
              <Field label="Mật khẩu" type="password" value={form.password} onChange={(password) => setForm((old) => ({ ...old, password }))} />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : <LogIn />}
                {mode === "login" ? `Đăng nhập ${roleCopy[role].label}` : `Đăng ký ${roleCopy[role].label}`}
              </Button>
            </form>

            {message ? (
              <Alert variant={message.ok ? "default" : "destructive"}>
                <AlertTitle>{message.ok ? "Thành công" : "Không thể tiếp tục"}</AlertTitle>
                <AlertDescription>{message.text}</AlertDescription>
              </Alert>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return <div className="space-y-2"><Label htmlFor={id}>{label}</Label><Input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} required /></div>;
}

function RoleNote({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <div className="border border-[#cdd4c9] bg-white/60 p-4"><div className="mb-3 text-[#18563f] [&_svg]:size-5">{icon}</div><p className="font-semibold">{title}</p><p className="mt-1 text-xs text-[#596157]">{text}</p></div>;
}
