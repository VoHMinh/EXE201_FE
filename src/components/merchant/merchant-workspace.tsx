"use client";

import {
  ArrowLeft, Building2, CheckCircle2, ChevronRight, FileCheck2, ImageUp,
  Landmark, Loader2, LogOut, Plus, Save, Send, Store, UserCog, Users,
} from "lucide-react";
import { ChangeEvent, ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { AddressPicker } from "@/components/map/address-picker";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ApiError, BankAccount, BusinessProfile, Schedule, StoreCategory, StoreDetail, StoreMember,
  authApi, businessProfileApi, merchantBankApi, merchantMemberApi, merchantStoreApi, uploadMedia,
} from "@/lib/auth-api";
import { clearStoredAccessToken, getStoredAccessToken, setStoredAccessToken } from "@/lib/auth-session";

type View = "overview" | "business" | "store" | "team";
type LegalType = BusinessProfile["legalType"];
type StoreFormState = {
  name: string;
  description: string | null;
  category: StoreCategory;
  phone: string | null;
  email: string | null;
  address: string;
  city: string;
  district: string;
  lat?: number;
  lng?: number;
  locationConfirmed: boolean;
  pickupInstructions: string | null;
  businessLicenseNumber: string | null;
};
const categories: StoreCategory[] = ["BAKERY", "RESTAURANT", "CAFE", "GROCERY", "CONVENIENCE"];
const legalTypes: Array<{ value: LegalType; label: string; description: string }> = [
  { value: "INDIVIDUAL", label: "Cá nhân", description: "Cá nhân bán hàng, chưa đăng ký hộ kinh doanh hoặc doanh nghiệp." },
  { value: "HOUSEHOLD_BUSINESS", label: "Hộ kinh doanh", description: "Hồ sơ theo giấy chứng nhận đăng ký hộ kinh doanh." },
  { value: "COMPANY", label: "Công ty", description: "Pháp nhân doanh nghiệp và người đại diện theo pháp luật." },
  { value: "COMPANY_BRANCH", label: "Chi nhánh công ty", description: "Chi nhánh trực thuộc một công ty mẹ." },
];
const defaultSchedules: Schedule[] = Array.from({ length: 7 }, (_, day) => ({
  dayOfWeek: day, openTime: "08:00", closeTime: "21:00", isOpen: day !== 0,
}));

const emptyBusiness = {
  legalType: "INDIVIDUAL" as LegalType, legalName: "", representativeFullName: "",
  representativePhone: "", representativeEmail: "", identityDocumentType: "CCCD",
  identityDocumentNumber: "", taxCode: "", registrationNumber: "",
  parentCompanyName: "", parentCompanyTaxCode: "", businessAddress: "",
};
const emptyStore: StoreFormState = {
  name: "", description: "", category: "BAKERY" as StoreCategory, phone: "", email: "",
  address: "", city: "", district: "", lat: undefined as number | undefined,
  lng: undefined as number | undefined, locationConfirmed: false,
  pickupInstructions: "", businessLicenseNumber: "",
};

export function MerchantWorkspace() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [stores, setStores] = useState<StoreDetail[]>([]);
  const [selectedStore, setSelectedStore] = useState<StoreDetail | null>(null);
  const [view, setView] = useState<View>("overview");
  const [loading, setLoading] = useState("boot");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function boot() {
    setLoading("boot");
    try {
      let accessToken = getStoredAccessToken();
      if (!accessToken) {
        const refreshed = await authApi.refresh();
        accessToken = refreshed.result?.access_token ?? "";
        if (accessToken) setStoredAccessToken(accessToken);
      }
      const me = await authApi.me(accessToken);
      if (!me.result?.roles?.includes("MERCHANT_OWNER")) throw new Error("Tài khoản không có quyền MERCHANT_OWNER.");
      setToken(accessToken);
      let currentProfile: BusinessProfile | null = null;
      try {
        currentProfile = (await businessProfileApi.get(accessToken)).result ?? null;
      } catch (error) {
        if (!(error instanceof ApiError && error.status === 404)) throw error;
      }
      setProfile(currentProfile);
      if (!currentProfile) {
        setView("business");
      } else {
        const storeResult = await merchantStoreApi.list(accessToken);
        setStores(storeResult.result ?? []);
      }
    } catch (error) {
      setMessage({ ok: false, text: errorText(error) });
    } finally {
      setLoading("");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => void boot(), 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function reloadStores() {
    const result = await merchantStoreApi.list(token);
    const next = result.result ?? [];
    setStores(next);
    if (selectedStore) setSelectedStore(next.find((item) => item.id === selectedStore.id) ?? null);
  }

  function openStore(store?: StoreDetail) {
    setSelectedStore(store ?? null);
    setView("store");
    setMessage(null);
  }

  function logout() {
    clearStoredAccessToken();
    router.replace("/login");
  }

  if (loading === "boot") {
    return <main className="flex min-h-[100dvh] items-center justify-center gap-2"><Loader2 className="animate-spin" /> Đang tải Merchant Dashboard</main>;
  }

  return (
    <main className="min-h-[100dvh] bg-[#f4f6f2] text-[#171a17]">
      <header className="border-b border-[#d5dbd2] bg-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 md:px-8">
          <div><p className="text-xs font-semibold uppercase text-[#18563f]">LastBite Partner</p><h1 className="text-xl font-semibold">Merchant Dashboard</h1></div>
          <Button variant="outline" onClick={logout}><LogOut /> Đăng xuất</Button>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1400px] md:grid-cols-[240px_1fr]">
        <aside className="border-r border-[#d5dbd2] bg-[#eef1ec] p-3 md:min-h-[calc(100dvh-73px)]">
          <nav className="grid gap-1">
            <Nav active={view === "overview"} icon={<Building2 />} label="Tổng quan" onClick={() => setView("overview")} />
            <Nav active={view === "business"} icon={<FileCheck2 />} label="Business Profile" onClick={() => setView("business")} />
            <Nav active={view === "store"} icon={<Store />} label="Cửa hàng" onClick={() => setView("store")} />
            <Nav active={view === "team"} icon={<Users />} label="Nhân sự" onClick={() => setView("team")} disabled={!selectedStore && !stores.length} />
          </nav>
          <div className="mt-5 border-t border-[#d5dbd2] pt-4">
            <p className="px-3 text-xs font-semibold uppercase text-[#697167]">Chi nhánh</p>
            <div className="mt-2 grid gap-1">{stores.map((store) => <button key={store.id} className={`flex items-center justify-between px-3 py-2 text-left text-sm ${selectedStore?.id === store.id ? "bg-white font-medium" : "hover:bg-white/70"}`} onClick={() => { setSelectedStore(store); setView("store"); }}><span className="truncate">{store.name}</span><StatusDot status={store.verificationStatus} /></button>)}</div>
          </div>
        </aside>
        <section className="min-w-0 p-4 md:p-8">
          {message ? <Alert className="mb-5" variant={message.ok ? "default" : "destructive"}><AlertTitle>{message.ok ? "Hoàn tất" : "Không thể tiếp tục"}</AlertTitle><AlertDescription>{message.text}</AlertDescription></Alert> : null}
          {view === "overview" ? <Overview profile={profile} stores={stores} onCreateProfile={() => setView("business")} onCreateStore={() => openStore()} onOpenStore={openStore} /> : null}
          {view === "business" ? <BusinessForm token={token} profile={profile} onSaved={(next) => { setProfile(next); setView(stores.length ? "overview" : "store"); setMessage({ ok: true, text: "Đã lưu Business Profile." }); }} onBack={() => setView("overview")} /> : null}
          {view === "store" ? <StoreForm token={token} profile={profile} store={selectedStore} onSaved={async (next) => { setSelectedStore(next); await reloadStores(); }} onDone={() => setView("overview")} onMessage={setMessage} /> : null}
          {view === "team" ? <TeamPanel token={token} store={selectedStore ?? stores[0] ?? null} onBack={() => setView("overview")} /> : null}
        </section>
      </div>
    </main>
  );
}

function Overview({ profile, stores, onCreateProfile, onCreateStore, onOpenStore }: {
  profile: BusinessProfile | null; stores: StoreDetail[]; onCreateProfile: () => void;
  onCreateStore: () => void; onOpenStore: (store: StoreDetail) => void;
}) {
  return <div className="space-y-6">
    <div><Badge className="bg-[#18563f]">Merchant root</Badge><h2 className="mt-3 text-3xl font-semibold">Xin chào, hãy hoàn tất hồ sơ bán hàng</h2><p className="mt-2 max-w-2xl text-[#5d655b]">Business Profile là chủ thể pháp lý; mỗi địa điểm bán và pickup là một store riêng.</p></div>
    {!profile ? <EmptyState icon={<FileCheck2 />} title="Bạn chưa có Business Profile" description="Chọn loại hình kinh doanh và khai báo chủ thể trước khi tạo cửa hàng." action="Tạo Business Profile" onClick={onCreateProfile} /> :
      !stores.length ? <EmptyState icon={<Store />} title="Bạn chưa có cửa hàng nào" description="Tạo cửa hàng đầu tiên, ghim vị trí pickup và bổ sung ảnh để gửi duyệt." action="Tạo cửa hàng đầu tiên" onClick={onCreateStore} /> :
        <><div className="grid gap-4 md:grid-cols-3"><Metric label="Business Profile" value={profile.reviewStatus} /><Metric label="Số chi nhánh" value={String(stores.length)} /><Metric label="Đã được duyệt" value={String(stores.filter((item) => item.verificationStatus === "VERIFIED").length)} /></div>
        <div className="border border-[#d5dbd2] bg-white"><div className="flex items-center justify-between border-b border-[#d5dbd2] p-5"><div><h3 className="font-semibold">Cửa hàng và chi nhánh</h3><p className="text-sm text-[#5d655b]">Admin duyệt trạng thái riêng cho từng store.</p></div><Button onClick={onCreateStore}><Plus /> Tạo cửa hàng</Button></div><div className="divide-y divide-[#e3e7e0]">{stores.map((store) => <button key={store.id} onClick={() => onOpenStore(store)} className="grid w-full items-center gap-3 p-4 text-left hover:bg-[#f7f8f5] md:grid-cols-[1fr_auto_auto]"><div><p className="font-medium">{store.name}</p><p className="text-sm text-[#697167]">{store.address}</p></div><Badge variant="secondary">{store.verificationStatus}</Badge><ChevronRight className="size-4" /></button>)}</div></div></>}
  </div>;
}

function BusinessForm({ token, profile, onSaved, onBack }: { token: string; profile: BusinessProfile | null; onSaved: (value: BusinessProfile) => void; onBack: () => void }) {
  const [form, setForm] = useState(() => profile ? {
    ...emptyBusiness, ...profile, identityDocumentNumber: "",
  } : emptyBusiness);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function save() {
    setLoading(true); setMessage("");
    try {
      const response = profile ? await businessProfileApi.update(token, form) : await businessProfileApi.create(token, form);
      if (response.result) onSaved(response.result);
    } catch (error) { setMessage(errorText(error)); } finally { setLoading(false); }
  }

  const company = form.legalType === "COMPANY" || form.legalType === "COMPANY_BRANCH";
  return <div className="max-w-4xl space-y-6">
    <PageHeading title="Business Profile" description="Chọn đúng loại hình. Hồ sơ đã duyệt khi thay đổi sẽ tạo version mới để admin xem xét." onBack={onBack} />
    <section className="grid gap-3 md:grid-cols-2">{legalTypes.map((item) => <button key={item.value} type="button" onClick={() => setForm((old) => ({ ...old, legalType: item.value }))} className={`border p-4 text-left ${form.legalType === item.value ? "border-[#18563f] bg-[#edf5ef]" : "border-[#d5dbd2] bg-white"}`}><p className="font-semibold">{item.label}</p><p className="mt-1 text-sm text-[#626a60]">{item.description}</p></button>)}</section>
    <section className="border border-[#d5dbd2] bg-white p-5">
      <h3 className="font-semibold">Chủ thể và người đại diện</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field label={form.legalType === "INDIVIDUAL" ? "Tên người đại diện" : "Tên pháp lý"} value={form.legalName ?? ""} onChange={(legalName) => setForm((old) => ({ ...old, legalName }))} />
        <Field label="Họ tên người đại diện" value={form.representativeFullName} onChange={(representativeFullName) => setForm((old) => ({ ...old, representativeFullName }))} />
        <Field label="Số điện thoại đại diện" value={form.representativePhone ?? ""} onChange={(representativePhone) => setForm((old) => ({ ...old, representativePhone }))} />
        <Field label="Email đại diện" type="email" value={form.representativeEmail ?? ""} onChange={(representativeEmail) => setForm((old) => ({ ...old, representativeEmail }))} />
        <SelectField label="Giấy tờ định danh" value={form.identityDocumentType ?? "CCCD"} options={["CCCD", "CMND", "PASSPORT"]} onChange={(identityDocumentType) => setForm((old) => ({ ...old, identityDocumentType }))} />
        <Field label={profile ? "Số định danh mới (để trống nếu không đổi)" : "Số định danh"} value={form.identityDocumentNumber} onChange={(identityDocumentNumber) => setForm((old) => ({ ...old, identityDocumentNumber }))} />
        {form.legalType !== "INDIVIDUAL" ? <Field label="Số đăng ký kinh doanh" value={form.registrationNumber ?? ""} onChange={(registrationNumber) => setForm((old) => ({ ...old, registrationNumber }))} /> : null}
        {company ? <Field label="Mã số thuế" value={form.taxCode ?? ""} onChange={(taxCode) => setForm((old) => ({ ...old, taxCode }))} /> : null}
        {form.legalType === "COMPANY_BRANCH" ? <><Field label="Tên công ty mẹ" value={form.parentCompanyName ?? ""} onChange={(parentCompanyName) => setForm((old) => ({ ...old, parentCompanyName }))} /><Field label="Mã số thuế công ty mẹ" value={form.parentCompanyTaxCode ?? ""} onChange={(parentCompanyTaxCode) => setForm((old) => ({ ...old, parentCompanyTaxCode }))} /></> : null}
      </div>
      <div className="mt-4"><Field label="Địa chỉ chủ thể kinh doanh" textarea value={form.businessAddress ?? ""} onChange={(businessAddress) => setForm((old) => ({ ...old, businessAddress }))} /></div>
    </section>
    {message ? <Alert variant="destructive"><AlertTitle>Chưa lưu được</AlertTitle><AlertDescription>{message}</AlertDescription></Alert> : null}
    <div className="flex justify-end"><Button onClick={() => void save()} disabled={loading}>{loading ? <Loader2 className="animate-spin" /> : <Save />} Lưu và tiếp tục</Button></div>
  </div>;
}

function StoreForm({ token, profile, store, onSaved, onDone, onMessage }: {
  token: string; profile: BusinessProfile | null; store: StoreDetail | null;
  onSaved: (store: StoreDetail) => Promise<void>; onDone: () => void;
  onMessage: (message: { ok: boolean; text: string } | null) => void;
}) {
  const [step, setStep] = useState(1);
  const [current, setCurrent] = useState<StoreDetail | null>(store);
  const [form, setForm] = useState<StoreFormState>(() => {
    if (store) return { ...emptyStore, ...store, locationConfirmed: Boolean(store.lat && store.lng) } as StoreFormState;
    if (typeof window !== "undefined") {
      const draft = window.localStorage.getItem("lastbite.storeDraft.new");
      if (draft) return { ...emptyStore, ...JSON.parse(draft) } as StoreFormState;
    }
    return emptyStore;
  });
  const [schedules, setSchedules] = useState<Schedule[]>(store?.schedules?.length ? store.schedules : defaultSchedules);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [bankForm, setBankForm] = useState({
    bankCode: "", bankName: "", accountHolderName: "", accountNumber: "",
  });
  const [loading, setLoading] = useState("");
  const [useOwnerContact, setUseOwnerContact] = useState(!store?.phone && !store?.email);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void merchantBankApi.list(token).then((response) => setBankAccounts(response.result ?? []));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [token]);
  useEffect(() => {
    window.localStorage.setItem(`lastbite.storeDraft.${current?.id ?? "new"}`, JSON.stringify(form));
  }, [form, current?.id]);

  async function saveBasics() {
    if (!profile) { onMessage({ ok: false, text: "Cần tạo Business Profile trước." }); return; }
    if (!form.locationConfirmed || form.lat == null || form.lng == null) { onMessage({ ok: false, text: "Hãy chọn địa chỉ và kéo pin để xác nhận điểm pickup." }); return; }
    setLoading("save");
    try {
      const body = {
        name: form.name, description: form.description, category: form.category,
        phone: useOwnerContact ? null : form.phone, email: useOwnerContact ? null : form.email,
        address: form.address, city: form.city, district: form.district,
        lat: form.lat, lng: form.lng, pickupInstructions: form.pickupInstructions,
        businessLicenseNumber: form.businessLicenseNumber,
      };
      const response = current
        ? await merchantStoreApi.update(token, current.id, body)
        : await merchantStoreApi.create(token, body);
      if (!response.result) throw new Error("Backend không trả store.");
      setCurrent(response.result);
      await merchantStoreApi.schedules(token, response.result.id, schedules);
      await onSaved(response.result);
      setStep(3);
      onMessage({ ok: true, text: "Đã lưu store draft. Bạn có thể upload hồ sơ." });
    } catch (error) { onMessage({ ok: false, text: errorText(error) }); } finally { setLoading(""); }
  }

  async function upload(purpose: Parameters<typeof uploadMedia>[2], targetType: "STORE" | "BUSINESS_PROFILE", targetId: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    setLoading(purpose);
    try {
      await uploadMedia(token, file, purpose, targetType, targetId);
      if (current) {
        const refreshed = await merchantStoreApi.detail(token, current.id);
        if (refreshed.result) { setCurrent(refreshed.result); await onSaved(refreshed.result); }
      }
      onMessage({ ok: true, text: "Upload thành công." });
    } catch (error) { onMessage({ ok: false, text: errorText(error) }); } finally { setLoading(""); event.target.value = ""; }
  }

  async function addBankAccount() {
    setLoading("bank");
    try {
      const response = await merchantBankApi.create(token, {
        ...bankForm,
        defaultAccount: bankAccounts.length === 0,
      });
      if (response.result) setBankAccounts((old) => [...old, response.result!]);
      setBankForm({ bankCode: "", bankName: "", accountHolderName: "", accountNumber: "" });
      onMessage({ ok: true, text: "Đã lưu tài khoản nhận tiền để gửi duyệt." });
    } catch (error) {
      onMessage({ ok: false, text: errorText(error) });
    } finally {
      setLoading("");
    }
  }

  async function submitReview() {
    if (!current) return;
    setLoading("review");
    try {
      const response = await merchantStoreApi.submitReview(token, current.id);
      if (response.result) { setCurrent(response.result); await onSaved(response.result); }
      window.localStorage.removeItem(`lastbite.storeDraft.${current.id}`);
      onMessage({ ok: true, text: "Đã gửi Business Profile và store cho admin duyệt." });
      onDone();
    } catch (error) { onMessage({ ok: false, text: errorText(error) }); } finally { setLoading(""); }
  }

  return <div className="max-w-5xl space-y-6">
    <PageHeading title={current ? current.name : "Tạo cửa hàng mới"} description="Mỗi chi nhánh có địa chỉ, pin pickup, ảnh và trạng thái duyệt riêng." onBack={onDone} />
    <ol className="grid grid-cols-4 border border-[#d5dbd2] bg-white">{["Thông tin", "Vị trí", "Hồ sơ", "Kiểm tra"].map((label, index) => <li key={label} className={`border-r px-3 py-3 text-sm last:border-r-0 ${step === index + 1 ? "bg-[#eaf3ec] font-semibold text-[#18563f]" : "text-[#697167]"}`}>{index + 1}. {label}</li>)}</ol>
    {current?.verificationStatus === "CHANGES_REQUESTED" || current?.verificationStatus === "REJECTED" ? <Alert variant="destructive"><AlertTitle>Hồ sơ cần chỉnh sửa</AlertTitle><AlertDescription>{current.rejectionReason}</AlertDescription></Alert> : null}
    {step === 1 ? <section className="border border-[#d5dbd2] bg-white p-5"><h3 className="font-semibold">Thông tin cửa hàng</h3><div className="mt-4 grid gap-4 md:grid-cols-2"><Field label="Tên cửa hàng / chi nhánh" value={form.name} onChange={(name) => setForm((old) => ({ ...old, name }))} /><SelectField label="Loại cửa hàng" value={form.category} options={categories} onChange={(category) => setForm((old) => ({ ...old, category: category as StoreCategory }))} /><div className="md:col-span-2"><Field textarea label="Mô tả" value={form.description ?? ""} onChange={(description) => setForm((old) => ({ ...old, description }))} /></div><label className="md:col-span-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={useOwnerContact} onChange={(event) => setUseOwnerContact(event.target.checked)} /> Dùng email và số điện thoại của tài khoản root</label>{!useOwnerContact ? <><Field label="Số điện thoại store" value={form.phone ?? ""} onChange={(phone) => setForm((old) => ({ ...old, phone }))} /><Field label="Email thông báo store" type="email" value={form.email ?? ""} onChange={(email) => setForm((old) => ({ ...old, email }))} /></> : null}<div className="md:col-span-2"><Field textarea label="Hướng dẫn pickup" value={form.pickupInstructions ?? ""} onChange={(pickupInstructions) => setForm((old) => ({ ...old, pickupInstructions }))} /></div></div><div className="mt-6 border-t border-[#e0e4dd] pt-5"><h4 className="font-medium">Lịch mở cửa</h4><p className="mt-1 text-sm text-[#697167]">Lịch vận hành có thể cập nhật ngay sau khi store hoạt động.</p><div className="mt-3 divide-y border border-[#e0e4dd]">{schedules.map((schedule, index) => <div key={schedule.dayOfWeek} className="grid items-center gap-3 p-3 sm:grid-cols-[120px_90px_1fr_1fr]"><label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={schedule.isOpen} onChange={(event) => setSchedules((old) => old.map((item, itemIndex) => itemIndex === index ? { ...item, isOpen: event.target.checked } : item))} />{dayLabel(schedule.dayOfWeek)}</label><span className="text-xs uppercase text-[#697167]">{schedule.isOpen ? "Mở cửa" : "Đóng cửa"}</span><Input type="time" value={schedule.openTime} disabled={!schedule.isOpen} onChange={(event) => setSchedules((old) => old.map((item, itemIndex) => itemIndex === index ? { ...item, openTime: event.target.value } : item))} /><Input type="time" value={schedule.closeTime} disabled={!schedule.isOpen} onChange={(event) => setSchedules((old) => old.map((item, itemIndex) => itemIndex === index ? { ...item, closeTime: event.target.value } : item))} /></div>)}</div></div><div className="mt-5 flex justify-end"><Button onClick={() => setStep(2)}>Tiếp tục <ChevronRight /></Button></div></section> : null}
    {step === 2 ? <section className="border border-[#d5dbd2] bg-white p-5"><h3 className="font-semibold">Địa chỉ và điểm pickup</h3><p className="mb-4 mt-1 text-sm text-[#697167]">Tọa độ được lấy từ Goong và pin merchant xác nhận, không nhập tay.</p><AddressPicker value={{ address: form.address, city: form.city, district: form.district, lat: form.lat, lng: form.lng, confirmed: form.locationConfirmed }} onChange={(location) => setForm((old) => ({ ...old, ...location, locationConfirmed: location.confirmed }))} /><div className="mt-5 flex justify-between"><Button variant="outline" onClick={() => setStep(1)}><ArrowLeft /> Quay lại</Button><Button onClick={() => void saveBasics()} disabled={loading === "save"}>{loading === "save" ? <Loader2 className="animate-spin" /> : <Save />} Lưu store draft</Button></div></section> : null}
    {step === 3 ? <section className="border border-[#d5dbd2] bg-white p-5"><h3 className="font-semibold">Ảnh, tài liệu và thanh toán</h3><p className="mt-1 text-sm text-[#697167]">Ảnh hiển thị lưu public; giấy tờ định danh, pháp lý và ngân hàng lưu private.</p>{!current || !profile ? <Alert className="mt-4"><AlertTitle>Cần lưu store draft</AlertTitle><AlertDescription>Hoàn tất bước vị trí trước khi upload.</AlertDescription></Alert> : <><div className="mt-5 grid gap-4 md:grid-cols-2"><UploadField label="Ảnh mặt tiền cửa hàng *" onChange={(event) => void upload("STORE_STOREFRONT", "STORE", current.id, event)} /><UploadField label="Ảnh bìa cửa hàng *" onChange={(event) => void upload("STORE_COVER", "STORE", current.id, event)} /><UploadField label="Logo / ảnh đại diện *" onChange={(event) => void upload("STORE_LOGO", "STORE", current.id, event)} /><UploadField label="Thực đơn / danh sách sản phẩm *" onChange={(event) => void upload("STORE_MENU", "STORE", current.id, event)} /><UploadField label="Ảnh món ăn mẫu *" onChange={(event) => void upload("STORE_GALLERY", "STORE", current.id, event)} /><UploadField label="CCCD / hộ chiếu người đại diện *" onChange={(event) => void upload("REPRESENTATIVE_ID", "BUSINESS_PROFILE", profile.id, event)} />{profile.legalType !== "INDIVIDUAL" ? <UploadField label="Giấy phép đăng ký kinh doanh *" onChange={(event) => void upload("BUSINESS_LICENSE", "BUSINESS_PROFILE", profile.id, event)} /> : null}{profile.legalType === "COMPANY_BRANCH" ? <UploadField label="Giấy ủy quyền *" onChange={(event) => void upload("AUTHORIZATION_LETTER", "BUSINESS_PROFILE", profile.id, event)} /> : null}<UploadField label="Chứng từ tài khoản ngân hàng *" onChange={(event) => void upload("BANK_PROOF", "BUSINESS_PROFILE", profile.id, event)} /></div><div className="mt-6 border-t border-[#e0e4dd] pt-5"><div className="flex items-center gap-2"><Landmark className="size-5 text-[#18563f]" /><h4 className="font-medium">Tài khoản nhận tiền</h4></div>{bankAccounts.length ? <div className="mt-3 grid gap-2">{bankAccounts.map((account) => <div key={account.id} className="flex items-center justify-between border border-[#e0e4dd] bg-[#f8f9f6] p-3 text-sm"><div><p className="font-medium">{account.bankName} · {account.maskedAccountNumber}</p><p className="text-[#697167]">{account.accountHolderName}</p></div><Badge variant="secondary">{account.verificationStatus}</Badge></div>)}</div> : <div className="mt-3 grid gap-3 md:grid-cols-2"><Field label="Mã ngân hàng" value={bankForm.bankCode} onChange={(bankCode) => setBankForm((old) => ({ ...old, bankCode }))} /><Field label="Tên ngân hàng" value={bankForm.bankName} onChange={(bankName) => setBankForm((old) => ({ ...old, bankName }))} /><Field label="Tên chủ tài khoản" value={bankForm.accountHolderName} onChange={(accountHolderName) => setBankForm((old) => ({ ...old, accountHolderName }))} /><Field label="Số tài khoản" value={bankForm.accountNumber} onChange={(accountNumber) => setBankForm((old) => ({ ...old, accountNumber }))} /><div className="md:col-span-2"><Button variant="outline" onClick={() => void addBankAccount()} disabled={loading === "bank"}>{loading === "bank" ? <Loader2 className="animate-spin" /> : <Save />} Lưu tài khoản nhận tiền</Button></div></div>}</div></>}<div className="mt-5 flex justify-between"><Button variant="outline" onClick={() => setStep(2)}><ArrowLeft /> Quay lại</Button><Button onClick={() => setStep(4)}>Kiểm tra hồ sơ <ChevronRight /></Button></div></section> : null}
    {step === 4 ? <section className="border border-[#d5dbd2] bg-white p-5"><h3 className="font-semibold">Kiểm tra trước khi gửi</h3><div className="mt-4 grid gap-3 md:grid-cols-2"><ReviewLine label="Business Profile" value={profile?.reviewStatus ?? "Chưa có"} /><ReviewLine label="Store" value={current?.name ?? "Chưa lưu"} /><ReviewLine label="Vị trí pickup" value={form.locationConfirmed ? "Đã xác nhận pin" : "Chưa xác nhận"} /><ReviewLine label="Ảnh bắt buộc" value={current?.coverImageUrl && current.logoUrl && current.storefrontImageUrl && current.menuImageUrl ? "Đã đủ" : "Chưa đủ"} /><ReviewLine label="Lịch mở cửa" value={schedules.some((item) => item.isOpen) ? "Đã cấu hình" : "Chưa có ngày mở cửa"} /><ReviewLine label="Tài khoản nhận tiền" value={bankAccounts.length ? "Đã khai báo" : "Chưa khai báo"} /></div><div className="mt-5 flex justify-between"><Button variant="outline" onClick={() => setStep(3)}><ArrowLeft /> Quay lại</Button><Button onClick={() => void submitReview()} disabled={!current || !bankAccounts.length || loading === "review"}>{loading === "review" ? <Loader2 className="animate-spin" /> : <Send />} Gửi duyệt</Button></div></section> : null}
  </div>;
}

function TeamPanel({ token, store, onBack }: { token: string; store: StoreDetail | null; onBack: () => void }) {
  const [members, setMembers] = useState<StoreMember[]>([]);
  const [form, setForm] = useState({ username: "", fullName: "", phone: "", role: "STAFF" as "MANAGER" | "STAFF" });
  const [temporaryPassword, setTemporaryPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => { if (store) void merchantMemberApi.list(token, store.id).then((response) => setMembers(response.result ?? [])); }, [store, token]);
  async function create() {
    if (!store) return;
    try {
      const response = await merchantMemberApi.create(token, store.id, { ...form, phone: form.phone || undefined });
      if (response.result) { setTemporaryPassword(response.result.temporaryPassword ?? ""); setMembers((old) => [...old, response.result!]); }
      setForm({ username: "", fullName: "", phone: "", role: "STAFF" });
    } catch (error) { setMessage(errorText(error)); }
  }
  return <div className="max-w-5xl space-y-6"><PageHeading title={`Nhân sự ${store?.name ?? ""}`} description="Root tạo MANAGER/STAFF. MANAGER chỉ được tạo STAFF trong cùng store." onBack={onBack} />{temporaryPassword ? <Alert><CheckCircle2 /><AlertTitle>Tài khoản đã tạo</AlertTitle><AlertDescription>Mật khẩu tạm thời: <strong className="font-mono">{temporaryPassword}</strong>. Mật khẩu chỉ hiển thị lần này.</AlertDescription></Alert> : null}{message ? <Alert variant="destructive"><AlertTitle>Lỗi</AlertTitle><AlertDescription>{message}</AlertDescription></Alert> : null}<section className="grid gap-6 lg:grid-cols-[360px_1fr]"><Card className="rounded-lg shadow-none"><CardHeader><UserCog /><CardTitle>Tạo tài khoản nhân sự</CardTitle></CardHeader><CardContent className="space-y-4"><Field label="Username" value={form.username} onChange={(username) => setForm((old) => ({ ...old, username }))} /><Field label="Họ tên" value={form.fullName} onChange={(fullName) => setForm((old) => ({ ...old, fullName }))} /><Field label="Số điện thoại" value={form.phone} onChange={(phone) => setForm((old) => ({ ...old, phone }))} /><SelectField label="Quyền" value={form.role} options={["MANAGER", "STAFF"]} onChange={(role) => setForm((old) => ({ ...old, role: role as "MANAGER" | "STAFF" }))} /><Button className="w-full" onClick={() => void create()}><Plus /> Tạo tài khoản</Button></CardContent></Card><div className="border border-[#d5dbd2] bg-white"><div className="border-b p-4"><h3 className="font-semibold">Danh sách nhân sự</h3></div><div className="divide-y">{members.map((member) => <div key={member.id} className="grid gap-2 p-4 md:grid-cols-[1fr_auto_auto]"><div><p className="font-medium">{member.fullName}</p><p className="font-mono text-sm text-[#697167]">{member.username}</p></div><Badge variant="secondary">{member.role}</Badge><Badge>{member.status}</Badge></div>)}</div></div></section></div>;
}

function PageHeading({ title, description, onBack }: { title: string; description: string; onBack: () => void }) { return <div className="flex items-start gap-4"><Button variant="outline" size="icon" onClick={onBack} title="Quay lại"><ArrowLeft /></Button><div><h2 className="text-3xl font-semibold">{title}</h2><p className="mt-1 text-[#626a60]">{description}</p></div></div>; }
function Nav({ active, icon, label, onClick, disabled = false }: { active: boolean; icon: ReactNode; label: string; onClick: () => void; disabled?: boolean }) { return <button disabled={disabled} onClick={onClick} className={`flex items-center gap-3 px-3 py-2.5 text-left text-sm disabled:opacity-40 ${active ? "bg-[#18563f] text-white" : "hover:bg-white"}`}>{icon}{label}</button>; }
function StatusDot({ status }: { status?: string }) { const color = status === "VERIFIED" ? "bg-emerald-600" : status === "REJECTED" || status === "CHANGES_REQUESTED" ? "bg-red-600" : "bg-amber-500"; return <span title={status} className={`size-2 rounded-full ${color}`} />; }
function EmptyState({ icon, title, description, action, onClick }: { icon: ReactNode; title: string; description: string; action: string; onClick: () => void }) { return <div className="border border-[#d5dbd2] bg-white p-8"><div className="text-[#18563f] [&_svg]:size-8">{icon}</div><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-2 max-w-xl text-[#626a60]">{description}</p><Button className="mt-5" onClick={onClick}><Plus /> {action}</Button></div>; }
function Metric({ label, value }: { label: string; value: string }) { return <div className="border border-[#d5dbd2] bg-white p-5"><p className="text-sm text-[#697167]">{label}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div>; }
function Field({ label, value, onChange, type = "text", textarea = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; textarea?: boolean }) { return <div className="space-y-2"><Label>{label}</Label>{textarea ? <Textarea value={value} onChange={(event) => onChange(event.target.value)} /> : <Input type={type} value={value} onChange={(event) => onChange(event.target.value)} />}</div>; }
function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) { return <div className="space-y-2"><Label>{label}</Label><select className="h-10 w-full border border-input bg-background px-3 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></div>; }
function UploadField({ label, onChange }: { label: string; onChange: (event: ChangeEvent<HTMLInputElement>) => void }) { return <label className="flex min-h-24 cursor-pointer items-center gap-3 border border-dashed border-[#aeb7ab] bg-[#f8f9f6] p-4 hover:border-[#18563f]"><ImageUp className="size-5 text-[#18563f]" /><span className="text-sm font-medium">{label}</span><input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" onChange={onChange} /></label>; }
function ReviewLine({ label, value }: { label: string; value: string }) { return <div className="border border-[#e0e4dd] bg-[#f8f9f6] p-3"><p className="text-xs uppercase text-[#737a70]">{label}</p><p className="mt-1 font-medium">{value}</p></div>; }
function dayLabel(day: number) { return ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"][day] ?? `Ngày ${day}`; }
function errorText(error: unknown) { return error instanceof ApiError ? error.response?.message ?? error.message : error instanceof Error ? error.message : String(error); }
