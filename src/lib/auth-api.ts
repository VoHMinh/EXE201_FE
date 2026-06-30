export type ApiResponse<T> = {
  code: number;
  message?: string;
  result?: T;
  errors?: Record<string, string>;
  timestamp?: string;
  path?: string;
};

export type PageResponse<T> = {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export type AuthResult = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

export type UserProfile = {
  id: string;
  email?: string | null;
  username?: string | null;
  fullName: string;
  phone?: string | null;
  avatarUrl?: string | null;
  accountType: "PLATFORM" | "STORE_MEMBER";
  roles: string[];
  status: "ACTIVE" | "INACTIVE" | "BANNED" | string;
  authProvider: "LOCAL" | "GOOGLE" | "ZALO" | string;
  emailVerified: boolean;
  phoneVerified: boolean;
  mustChangePassword: boolean;
  createdAt?: string;
};

export type StoreCategory = "BAKERY" | "RESTAURANT" | "CAFE" | "GROCERY" | "CONVENIENCE";
export type StoreStatus = "DRAFT" | "ACTIVE" | "PAUSED" | "CLOSED" | "SUSPENDED" | string;
export type VerificationStatus = "DRAFT" | "PENDING" | "CHANGES_REQUESTED" | "VERIFIED" | "REJECTED" | string;

export type Schedule = { dayOfWeek: number; openTime: string; closeTime: string; isOpen: boolean };

export type StoreDetail = {
  id: string;
  ownerId?: string;
  businessProfileId?: string;
  name: string;
  slug: string;
  description?: string | null;
  category: StoreCategory;
  phone?: string | null;
  email?: string | null;
  address: string;
  district?: string | null;
  city?: string | null;
  lat?: number | null;
  lng?: number | null;
  pickupInstructions?: string | null;
  storefrontImageUrl?: string | null;
  menuImageUrl?: string | null;
  coverImageUrl?: string | null;
  logoUrl?: string | null;
  galleryImageUrls?: string[];
  businessLicenseNumber?: string | null;
  businessLicenseImageUrl?: string | null;
  status: StoreStatus;
  verificationStatus?: VerificationStatus;
  rejectionReason?: string | null;
  avgRating?: number;
  totalRatings?: number;
  createdAt?: string;
  updatedAt?: string;
  schedules?: Schedule[];
};

export type PublicBagSummary = {
  bagId: string;
  storeId: string;
  storeName: string;
  storeSlug: string;
  storeAddress: string;
  storeLogoUrl?: string | null;
  storeCoverImageUrl?: string | null;
  district?: string | null;
  city?: string | null;
  lat?: number | null;
  lng?: number | null;
  name: string;
  description?: string | null;
  category: StoreCategory;
  bagType: string;
  dietType: string;
  bagSize: string;
  photos?: string[];
  currentSalePrice: number;
  minimumValue?: number;
  pickupStartTime: string;
  pickupEndTime: string;
  available: number;
  soldOut: boolean;
  distanceKm?: number | null;
  minutesUntilPickup?: number;
  pickupActive?: boolean;
};

export type MerchantBag = {
  id: string;
  storeId: string;
  storeName: string;
  name: string;
  description?: string;
  category: StoreCategory;
  bagType: string;
  dietType: string;
  bagSize: string;
  photos: string[];
  currentSalePrice: number;
  minimumValue: number;
  pickupStartTime: string;
  pickupEndTime: string;
  availableDays: number[];
  status: string;
  todayStock?: { id: string; quantity: number; reserved: number; sold: number; available: number; status: string } | null;
};

export type EngagementEventType = "STORE_VIEW" | "STORE_CARD_CLICK" | "BAG_VIEW" | "BAG_CARD_CLICK";

export type StoreEngagementAnalytics = {
  storeId: string;
  from: string;
  to: string;
  timezone: string;
  overview: {
    storeViews: number;
    storeCardClicks: number;
    bagViews: number;
    bagCardClicks: number;
    totalEngagements: number;
    knownUsers: number;
    anonymousSessions: number;
    totalOrders: number;
    paidOrders: number;
    bagsSold: number;
    grossRevenue: number;
    paidOrderConversionRate: number;
  };
  hourly: Array<{ hour: number; storeViews: number; bagViews: number; cardClicks: number; totalEvents: number }>;
  daily: Array<{ date: string; storeViews: number; bagViews: number; cardClicks: number; totalEvents: number }>;
  sources: Array<{ source: string; totalEvents: number }>;
  topBags: Array<{ bagId: string; bagName: string; views: number; cardClicks: number; totalEvents: number }>;
};

export type BusinessProfile = {
  id: string;
  ownerUserId: string;
  legalType: "INDIVIDUAL" | "HOUSEHOLD_BUSINESS" | "COMPANY" | "COMPANY_BRANCH";
  legalName?: string | null;
  representativeFullName: string;
  representativePhone?: string | null;
  representativeEmail?: string | null;
  identityDocumentType?: string | null;
  maskedIdentityDocumentNumber?: string | null;
  taxCode?: string | null;
  registrationNumber?: string | null;
  parentCompanyName?: string | null;
  parentCompanyTaxCode?: string | null;
  businessAddress?: string | null;
  reviewStatus: "DRAFT" | "PENDING_REVIEW" | "CHANGES_REQUESTED" | "APPROVED" | "REJECTED";
  rejectionReason?: string | null;
};

export type StoreMember = {
  id: string;
  userId: string;
  storeId: string;
  username: string;
  fullName: string;
  phone?: string | null;
  role: "MANAGER" | "STAFF";
  status: string;
  mustChangePassword: boolean;
  temporaryPassword?: string;
};

export type BankAccount = {
  id: string;
  storeId?: string | null;
  bankCode: string;
  bankName: string;
  accountHolderName: string;
  maskedAccountNumber: string;
  defaultAccount: boolean;
  verificationStatus: string;
  rejectionReason?: string | null;
};

export type AdminDocument = {
  id: string;
  uploadId: string;
  documentType: string;
  reviewStatus: string;
  expiresAt?: string | null;
  rejectionReason?: string | null;
};

export type AdminStoreReview = {
  store: StoreDetail;
  businessProfile: BusinessProfile;
  bankAccounts: BankAccount[];
  documents: AdminDocument[];
  pendingBusinessProfileSnapshot?: string | null;
  pendingStoreSnapshot?: string | null;
};

export type PresignedUpload = { uploadId: string; uploadUrl: string; key: string; publicUrl?: string | null; expiresInSeconds: number };
export type MediaUpload = { uploadId: string; publicUrl?: string | null; key: string; purpose: string; status: string };

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://localhost:8080";
const ENGAGEMENT_SESSION_KEY = "lastbite.engagementSessionId";

export class ApiError extends Error {
  status: number;
  response?: ApiResponse<unknown>;

  constructor(status: number, response?: ApiResponse<unknown>) {
    super(response?.message ?? `Request failed with status ${status}`);
    this.status = status;
    this.response = response;
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}, accessToken?: string | null): Promise<ApiResponse<T>> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && options.body) headers.set("Content-Type", "application/json");
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  if (typeof window !== "undefined" && !headers.has("X-LastBite-Session-Id")) {
    const sessionId = getEngagementSessionId();
    if (sessionId) headers.set("X-LastBite-Session-Id", sessionId);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers, credentials: "include" });
  const text = await response.text();
  const payload = text ? (JSON.parse(text) as ApiResponse<T>) : undefined;
  if (!response.ok) throw new ApiError(response.status, payload as ApiResponse<unknown>);
  return payload ?? ({ code: 1000 } as ApiResponse<T>);
}

function qs(params: Record<string, string | number | undefined | null>) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value) !== "") search.set(key, String(value));
  });
  const value = search.toString();
  return value ? `?${value}` : "";
}

export const authApi = {
  login: (body: { email: string; password: string }) => apiRequest<AuthResult>("/api/v1/auth/login", { method: "POST", body: JSON.stringify(body) }),
  storeLogin: (body: { username: string; password: string }) => apiRequest<AuthResult>("/api/v1/auth/store-login", { method: "POST", body: JSON.stringify(body) }),
  changeInitialPassword: (token: string, body: { currentPassword: string; newPassword: string }) => apiRequest<void>("/api/v1/auth/change-initial-password", { method: "POST", body: JSON.stringify(body) }, token),
  registerCustomer: (body: { email: string; password: string; fullName: string; phone?: string }) => apiRequest<void>("/api/v1/auth/register", { method: "POST", body: JSON.stringify(body) }),
  registerMerchant: (body: { email: string; password: string; fullName: string; phone?: string }) => apiRequest<void>("/api/v1/auth/register-merchant", { method: "POST", body: JSON.stringify(body) }),
  registerPartner: (body: Record<string, unknown>) => apiRequest<void>("/api/v1/auth/register-partner", { method: "POST", body: JSON.stringify(body) }),
  verifyOtp: (body: { email: string; otpCode: string }) => apiRequest<AuthResult>("/api/v1/auth/verify-email", { method: "POST", body: JSON.stringify(body) }),
  verifyLink: (token: string) => apiRequest<AuthResult>(`/api/v1/auth/verify-email-link?token=${encodeURIComponent(token)}`, { method: "GET" }),
  resendOtp: (email: string) => apiRequest<void>("/api/v1/auth/resend-otp", { method: "POST", body: JSON.stringify({ email }) }),
  resendVerificationLink: (email: string) => apiRequest<void>("/api/v1/auth/resend-verification-link", { method: "POST", body: JSON.stringify({ email }) }),
  google: (idToken: string) => apiRequest<AuthResult>("/api/v1/auth/google", { method: "POST", body: JSON.stringify({ idToken }) }),
  refresh: () => apiRequest<AuthResult>("/api/v1/auth/refresh", { method: "POST" }),
  me: (accessToken: string) => apiRequest<UserProfile>("/api/v1/auth/me", { method: "GET" }, accessToken),
  logout: (accessToken: string) => apiRequest<void>("/api/v1/auth/logout", { method: "POST" }, accessToken),
  logoutAll: (accessToken: string) => apiRequest<void>("/api/v1/auth/logout-all", { method: "POST" }, accessToken),
};

export const businessProfileApi = {
  get: (token: string) => apiRequest<BusinessProfile>("/api/v1/merchant/business-profile", { method: "GET" }, token),
  create: (token: string, body: Record<string, unknown>) => apiRequest<BusinessProfile>("/api/v1/merchant/business-profile", { method: "POST", body: JSON.stringify(body) }, token),
  update: (token: string, body: Record<string, unknown>) => apiRequest<BusinessProfile>("/api/v1/merchant/business-profile", { method: "PUT", body: JSON.stringify(body) }, token),
};

export const merchantStoreApi = {
  list: (token: string) => apiRequest<StoreDetail[]>("/api/v1/merchant/stores", { method: "GET" }, token),
  detail: (token: string, storeId: string) => apiRequest<StoreDetail>(`/api/v1/merchant/stores/${storeId}`, { method: "GET" }, token),
  create: (token: string, body: Partial<StoreDetail>) => apiRequest<StoreDetail>("/api/v1/merchant/stores", { method: "POST", body: JSON.stringify(body) }, token),
  update: (token: string, storeId: string, body: Partial<StoreDetail>) => apiRequest<StoreDetail>(`/api/v1/merchant/stores/${storeId}`, { method: "PATCH", body: JSON.stringify(body) }, token),
  schedules: (token: string, storeId: string, body: Schedule[]) => apiRequest<StoreDetail>(`/api/v1/merchant/stores/${storeId}/schedules`, { method: "PUT", body: JSON.stringify(body) }, token),
  submitReview: (token: string, storeId: string) => apiRequest<StoreDetail>(`/api/v1/merchant/stores/${storeId}/submit-review`, { method: "POST" }, token),
};

export const merchantMemberApi = {
  list: (token: string, storeId: string) => apiRequest<StoreMember[]>(`/api/v1/merchant/stores/${storeId}/members`, { method: "GET" }, token),
  create: (token: string, storeId: string, body: { username: string; fullName: string; phone?: string; role: "MANAGER" | "STAFF" }) => apiRequest<StoreMember>(`/api/v1/merchant/stores/${storeId}/members`, { method: "POST", body: JSON.stringify(body) }, token),
  suspend: (token: string, storeId: string, memberId: string) => apiRequest<StoreMember>(`/api/v1/merchant/stores/${storeId}/members/${memberId}/suspend`, { method: "PATCH" }, token),
};

export const merchantBankApi = {
  list: (token: string) => apiRequest<BankAccount[]>("/api/v1/merchant/bank-accounts", { method: "GET" }, token),
  create: (token: string, body: {
    bankCode: string;
    bankName: string;
    accountHolderName: string;
    accountNumber: string;
    storeId?: string;
    defaultAccount: boolean;
  }) => apiRequest<BankAccount>("/api/v1/merchant/bank-accounts", {
    method: "POST",
    body: JSON.stringify(body),
  }, token),
};

export const storeWorkspaceApi = {
  me: (token: string) => apiRequest<StoreDetail>("/api/v1/store-workspace/me", { method: "GET" }, token),
  bags: (token: string, storeId: string) => apiRequest<PageResponse<MerchantBag>>(`/api/v1/merchant/stores/${storeId}/bags`, { method: "GET" }, token),
  engagementAnalytics: (token: string, storeId: string, params: { from?: string; to?: string; timezone?: string } = {}) =>
    apiRequest<StoreEngagementAnalytics>(`/api/v1/merchant/stores/${storeId}/analytics/engagement${qs({ timezone: "Asia/Ho_Chi_Minh", ...params })}`, { method: "GET" }, token),
};

export const storeOwnerApi = {
  getStore: (token: string) => apiRequest<StoreDetail>("/api/v1/store-owner/store", { method: "GET" }, token),
  createStore: (token: string, body: Partial<StoreDetail>) => apiRequest<StoreDetail>("/api/v1/store-owner/store", { method: "POST", body: JSON.stringify(body) }, token),
  updateStore: (token: string, body: Partial<StoreDetail>) => apiRequest<StoreDetail>("/api/v1/store-owner/store", { method: "PUT", body: JSON.stringify(body) }, token),
  updateSchedules: (token: string, body: Schedule[]) => apiRequest<StoreDetail>("/api/v1/store-owner/store/schedules", { method: "PUT", body: JSON.stringify(body) }, token),
  submitReview: (token: string) => apiRequest<StoreDetail>("/api/v1/store-owner/store/submit-review", { method: "POST" }, token),
  pause: (token: string) => apiRequest<StoreDetail>("/api/v1/store-owner/store/pause", { method: "PATCH" }, token),
  activate: (token: string) => apiRequest<StoreDetail>("/api/v1/store-owner/store/activate", { method: "PATCH" }, token),
};

export const adminStoreApi = {
  list: (token: string, verificationStatus = "PENDING", page = 0, size = 20) => apiRequest<PageResponse<StoreDetail>>(`/api/v1/admin/stores${qs({ verificationStatus, page, size })}`, { method: "GET" }, token),
  detail: (token: string, storeId: string) => apiRequest<AdminStoreReview>(`/api/v1/admin/stores/${storeId}`, { method: "GET" }, token),
  approve: (token: string, storeId: string) => apiRequest<StoreDetail>(`/api/v1/admin/stores/${storeId}/approve`, { method: "PATCH" }, token),
  reject: (token: string, storeId: string, rejectionReason: string) => apiRequest<StoreDetail>(`/api/v1/admin/stores/${storeId}/reject`, { method: "PATCH", body: JSON.stringify({ rejectionReason }) }, token),
  requestChanges: (token: string, storeId: string, items: Array<{ section: string; fieldPath: string; message: string }>) => apiRequest<StoreDetail>(`/api/v1/admin/stores/${storeId}/request-changes`, { method: "PATCH", body: JSON.stringify({ items }) }, token),
};

export const mediaApi = {
  privateAccess: (token: string, uploadId: string) => apiRequest<{ accessUrl: string; expiresInSeconds: number }>(
    `/api/v1/media/uploads/${uploadId}/access-url`, { method: "GET" }, token),
};

export const publicApi = {
  nearbyBags: (params: { lat?: number; lng?: number; radius?: number; category?: string; district?: string; sort?: string; limit?: number }) => apiRequest<PublicBagSummary[]>(`/api/v1/bags/nearby${qs(params)}`),
  todayBags: (params: { lat?: number; lng?: number; radius?: number; sort?: string; limit?: number }) => apiRequest<PublicBagSummary[]>(`/api/v1/bags/today${qs(params)}`),
  bagDetail: (bagId: string, source?: string) => apiRequest<PublicBagSummary>(`/api/v1/bags/${bagId}${qs({ source })}`),
  storeBySlug: (slug: string, source?: string) => apiRequest<StoreDetail>(`/api/v1/stores/${slug}${qs({ source })}`),
  storeBags: (storeId: string, limit = 20) => apiRequest<PublicBagSummary[]>(`/api/v1/stores/${storeId}/bags${qs({ limit })}`),
  trackEngagement: (body: { eventType: EngagementEventType; storeId?: string; bagId?: string; source?: string; sessionId?: string }) =>
    apiRequest<{ eventId: string; occurredAt: string }>("/api/v1/analytics/engagement-events", { method: "POST", body: JSON.stringify(body) }),
};

export const merchantBagApi = {
  list: (token: string) => apiRequest<PageResponse<MerchantBag>>("/api/v1/merchant/bags", { method: "GET" }, token),
};

export async function uploadMedia(
  token: string,
  file: File,
  purpose: "STORE_COVER" | "STORE_LOGO" | "STORE_STOREFRONT" | "STORE_MENU" | "STORE_GALLERY" | "BUSINESS_LICENSE" | "REPRESENTATIVE_ID" | "AUTHORIZATION_LETTER" | "BANK_PROOF" | "FOOD_SAFETY_CERTIFICATE",
  targetType: "STORE" | "BUSINESS_PROFILE",
  targetId: string,
) {
  const presign = await apiRequest<PresignedUpload>("/api/v1/media/uploads/presigned-url", {
    method: "POST",
    body: JSON.stringify({ fileName: file.name, contentType: file.type, fileSize: file.size, purpose, targetType, targetId }),
  }, token);
  if (!presign.result) throw new Error("Missing presigned upload payload");

  const put = await fetch(presign.result.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
  if (!put.ok) throw new Error(`S3 upload failed with status ${put.status}`);

  return apiRequest<MediaUpload>("/api/v1/media/uploads/confirm", {
    method: "POST",
    body: JSON.stringify({ uploadId: presign.result.uploadId, key: presign.result.key }),
  }, token);
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function getEngagementSessionId() {
  if (typeof window === "undefined") return undefined;
  const current = window.localStorage.getItem(ENGAGEMENT_SESSION_KEY);
  if (current) return current;
  const next = crypto.randomUUID();
  window.localStorage.setItem(ENGAGEMENT_SESSION_KEY, next);
  return next;
}
