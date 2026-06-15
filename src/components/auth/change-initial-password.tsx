"use client";

import { KeyRound, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/lib/auth-api";
import { clearStoredAccessToken, getStoredAccessToken } from "@/lib/auth-session";

export function ChangeInitialPassword() {
  const router = useRouter();
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      setMessage("Mật khẩu xác nhận không khớp.");
      return;
    }
    setLoading(true);
    try {
      await authApi.changeInitialPassword(getStoredAccessToken(), {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      clearStoredAccessToken();
      router.replace("/login");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-[#f5f6f2] p-4">
      <Card className="w-full max-w-md rounded-lg border-[#d7dbd2] shadow-none">
        <CardHeader><KeyRound className="size-7 text-[#18563f]" /><CardTitle>Đặt mật khẩu của bạn</CardTitle><CardDescription>Mật khẩu tạm thời chỉ dùng cho lần đăng nhập đầu tiên.</CardDescription></CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <PasswordField label="Mật khẩu tạm thời" value={form.currentPassword} onChange={(currentPassword) => setForm((old) => ({ ...old, currentPassword }))} />
            <PasswordField label="Mật khẩu mới" value={form.newPassword} onChange={(newPassword) => setForm((old) => ({ ...old, newPassword }))} />
            <PasswordField label="Xác nhận mật khẩu mới" value={form.confirmPassword} onChange={(confirmPassword) => setForm((old) => ({ ...old, confirmPassword }))} />
            {message ? <Alert variant="destructive"><AlertTitle>Không thể đổi mật khẩu</AlertTitle><AlertDescription>{message}</AlertDescription></Alert> : null}
            <Button className="w-full" disabled={loading}>{loading ? <Loader2 className="animate-spin" /> : <KeyRound />} Đổi mật khẩu</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}

function PasswordField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <div className="space-y-2"><Label>{label}</Label><Input type="password" minLength={8} required value={value} onChange={(event) => onChange(event.target.value)} /></div>;
}
