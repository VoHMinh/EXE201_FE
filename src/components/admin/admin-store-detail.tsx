"use client";

import {
  Building2, CheckCircle2, ExternalLink, FileText, Landmark,
  Loader2, MessageSquareWarning, XCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { GoongMap } from "@/components/map/goong-map";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AdminStoreReview, StoreDetail, adminStoreApi, authApi, mediaApi,
} from "@/lib/auth-api";
import { getStoredAccessToken, setStoredAccessToken } from "@/lib/auth-session";

export function AdminStoreDetail() {
  const params = useParams<{ storeId: string }>();
  const router = useRouter();
  const [token, setToken] = useState("");
  const [detail, setDetail] = useState<AdminStoreReview | null>(null);
  const [reason, setReason] = useState("");
  const [fieldPath, setFieldPath] = useState("store.");
  const [loading, setLoading] = useState("boot");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      try {
        let accessToken = getStoredAccessToken();
        if (!accessToken) {
          const refresh = await authApi.refresh();
          accessToken = refresh.result?.access_token ?? "";
          if (accessToken) setStoredAccessToken(accessToken);
        }
        setToken(accessToken);
        const response = await adminStoreApi.detail(accessToken, params.storeId);
        setDetail(response.result ?? null);
      } catch (error) {
        setMessage(error instanceof Error ? error.message : String(error));
      } finally {
        setLoading("");
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [params.storeId]);

  function replaceStore(store: StoreDetail | undefined) {
    if (store) setDetail((old) => old ? { ...old, store } : old);
  }

  async function approve() {
    setLoading("approve");
    try { replaceStore((await adminStoreApi.approve(token, params.storeId)).result); }
    finally { setLoading(""); }
  }

  async function reject() {
    setLoading("reject");
    try { replaceStore((await adminStoreApi.reject(token, params.storeId, reason)).result); }
    finally { setLoading(""); }
  }

  async function requestChanges() {
    setLoading("changes");
    try {
      replaceStore((await adminStoreApi.requestChanges(token, params.storeId, [{
        section: fieldPath.startsWith("business") ? "BUSINESS" : "STORE",
        fieldPath,
        message: reason,
      }])).result);
    } finally { setLoading(""); }
  }

  async function openDocument(uploadId: string) {
    try {
      const response = await mediaApi.privateAccess(token, uploadId);
      if (response.result?.accessUrl) window.open(response.result.accessUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  if (loading === "boot") {
    return <main className="flex min-h-[100dvh] items-center justify-center gap-2"><Loader2 className="animate-spin" /> Đang tải hồ sơ</main>;
  }
  if (!detail) {
    return <main className="p-8"><Alert variant="destructive"><AlertTitle>Không tải được hồ sơ</AlertTitle><AlertDescription>{message}</AlertDescription></Alert></main>;
  }

  const {
    store, businessProfile, bankAccounts, documents,
    pendingBusinessProfileSnapshot, pendingStoreSnapshot,
  } = detail;
  const images = [
    store.storefrontImageUrl, store.coverImageUrl, store.logoUrl,
    store.menuImageUrl, ...(store.galleryImageUrls ?? []),
  ].filter(Boolean) as string[];

  return (
    <main className="min-h-[100dvh] bg-[#f7f7f4] px-4 py-6 text-[#171815] md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_420px]">
        <section className="space-y-6">
          <Button variant="outline" onClick={() => router.back()}>Quay lại</Button>
          {message ? <Alert variant="destructive"><AlertTitle>Cần kiểm tra</AlertTitle><AlertDescription>{message}</AlertDescription></Alert> : null}

          <Card className="rounded-lg border-[#d9d8d0] shadow-none">
            <CardHeader>
              <Building2 className="size-5 text-[#18563f]" />
              <CardTitle className="text-3xl">{store.name}</CardTitle>
              <div className="flex flex-wrap gap-2">
                <Badge>{store.verificationStatus}</Badge>
                <Badge variant="secondary">{store.status}</Badge>
                <Badge variant="secondary">{store.category}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{store.description}</p>
              <div className="grid gap-3 md:grid-cols-2">
                <Info label="Địa chỉ đã geocode" value={store.address} />
                <Info label="Thành phố" value={store.city} />
                <Info label="Hướng dẫn pickup" value={store.pickupInstructions} />
                <Info label="Liên hệ vận hành" value={[store.phone, store.email].filter(Boolean).join(" · ")} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {images.map((src) => <Image key={src} unoptimized src={src} alt="Store evidence" width={640} height={360} className="h-40 w-full object-cover" />)}
              </div>
            </CardContent>
          </Card>

          {pendingBusinessProfileSnapshot || pendingStoreSnapshot ? (
            <Card className="rounded-lg border-amber-300 bg-amber-50 shadow-none">
              <CardHeader><CardTitle>Thay đổi đang chờ duyệt</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {pendingBusinessProfileSnapshot ? <Snapshot label="Business Profile version" value={pendingBusinessProfileSnapshot} /> : null}
                {pendingStoreSnapshot ? <Snapshot label="Store version" value={pendingStoreSnapshot} /> : null}
              </CardContent>
            </Card>
          ) : null}

          <Card className="rounded-lg border-[#d9d8d0] shadow-none">
            <CardHeader><CardTitle>Business Profile</CardTitle></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              <Info label="Loại hình" value={businessProfile.legalType} />
              <Info label="Trạng thái" value={businessProfile.reviewStatus} />
              <Info label="Tên pháp lý" value={businessProfile.legalName} />
              <Info label="Người đại diện" value={businessProfile.representativeFullName} />
              <Info label="Liên hệ đại diện" value={[businessProfile.representativePhone, businessProfile.representativeEmail].filter(Boolean).join(" · ")} />
              <Info label="Số định danh" value={businessProfile.maskedIdentityDocumentNumber} />
              <Info label="Mã số thuế" value={businessProfile.taxCode} />
              <Info label="Số đăng ký" value={businessProfile.registrationNumber} />
              <div className="md:col-span-2"><Info label="Địa chỉ chủ thể" value={businessProfile.businessAddress} /></div>
            </CardContent>
          </Card>

          <Card className="rounded-lg border-[#d9d8d0] shadow-none">
            <CardHeader><Landmark className="size-5 text-[#18563f]" /><CardTitle>Tài khoản nhận tiền</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {bankAccounts.map((account) => <div key={account.id} className="flex items-center justify-between border border-[#e1e0d8] bg-[#f9faf7] p-3 text-sm"><div><p className="font-medium">{account.bankName} · {account.maskedAccountNumber}</p><p className="text-[#687063]">{account.accountHolderName}</p></div><Badge variant="secondary">{account.verificationStatus}</Badge></div>)}
              {!bankAccounts.length ? <p className="text-sm text-[#687063]">Chưa khai báo tài khoản.</p> : null}
            </CardContent>
          </Card>

          <Card className="rounded-lg border-[#d9d8d0] shadow-none">
            <CardHeader><FileText className="size-5 text-[#18563f]" /><CardTitle>Tài liệu private</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {documents.map((document) => <div key={document.id} className="grid items-center gap-3 border border-[#e1e0d8] p-3 sm:grid-cols-[1fr_auto_auto]"><div><p className="font-medium">{document.documentType}</p><p className="text-xs text-[#687063]">{document.expiresAt ? `Hết hạn ${document.expiresAt}` : "Không khai báo ngày hết hạn"}</p></div><Badge variant="secondary">{document.reviewStatus}</Badge><Button variant="outline" size="sm" onClick={() => void openDocument(document.uploadId)}><ExternalLink /> Mở</Button></div>)}
            </CardContent>
          </Card>
        </section>

        <aside className="space-y-6">
          <GoongMap points={[{ lat: store.lat, lng: store.lng, label: store.name }]} />
          <Card className="rounded-lg border-[#d9d8d0] shadow-none">
            <CardHeader><CardTitle>Duyệt hồ sơ</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" onClick={() => void approve()} disabled={Boolean(loading)}>{loading === "approve" ? <Loader2 className="animate-spin" /> : <CheckCircle2 />} Approve</Button>
              <Input placeholder="Field cần sửa, ví dụ store.address" value={fieldPath} onChange={(event) => setFieldPath(event.target.value)} />
              <Textarea placeholder="Lý do hoặc hướng dẫn chỉnh sửa" value={reason} onChange={(event) => setReason(event.target.value)} />
              <Button variant="outline" className="w-full" onClick={() => void requestChanges()} disabled={!reason || !fieldPath || Boolean(loading)}>{loading === "changes" ? <Loader2 className="animate-spin" /> : <MessageSquareWarning />} Yêu cầu chỉnh sửa</Button>
              <Button variant="destructive" className="w-full" onClick={() => void reject()} disabled={!reason || Boolean(loading)}>{loading === "reject" ? <Loader2 className="animate-spin" /> : <XCircle />} Reject toàn hồ sơ</Button>
              <Link href="/admin/stores"><Button variant="outline" className="w-full">Danh sách</Button></Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value?: string | null }) {
  return <div className="border border-[#e1e0d8] bg-[#f9faf7] p-3"><p className="text-xs uppercase text-[#777d70]">{label}</p><p className="break-words text-sm">{value || "Chưa cung cấp"}</p></div>;
}

function Snapshot({ label, value }: { label: string; value: string }) {
  let formatted = value;
  try { formatted = JSON.stringify(JSON.parse(value), null, 2); } catch { }
  return <div><p className="mb-2 text-sm font-medium">{label}</p><pre className="max-h-80 overflow-auto border border-amber-200 bg-white p-3 text-xs">{formatted}</pre></div>;
}
