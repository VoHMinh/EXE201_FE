// ─── Admin Mock Data ─────────────────────────────────────────────────
// Mock data for all admin screens. Replace with real API calls later.

// ─── Types ───────────────────────────────────────────────────────────

export type MerchantReviewStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "CHANGES_REQUESTED"
  | "APPROVED"
  | "REJECTED";

export type MerchantLegalType =
  | "INDIVIDUAL"
  | "HOUSEHOLD_BUSINESS"
  | "COMPANY"
  | "COMPANY_BRANCH";

export type MockMerchant = {
  id: string;
  legalName: string;
  legalType: MerchantLegalType;
  representativeFullName: string;
  representativePhone: string;
  representativeEmail: string;
  taxCode: string;
  registrationNumber: string;
  businessAddress: string;
  identityDocumentType: string;
  maskedIdentityDocumentNumber: string;
  reviewStatus: MerchantReviewStatus;
  rejectionReason?: string;
  submittedAt: string;
  createdAt: string;
};

export type StoreVerificationStatus =
  | "PENDING"
  | "VERIFIED"
  | "CHANGES_REQUESTED"
  | "REJECTED";

export type StoreOperationalStatus =
  | "DRAFT"
  | "ACTIVE"
  | "PAUSED"
  | "CLOSED"
  | "SUSPENDED";

export type StoreCategoryType =
  | "BAKERY"
  | "RESTAURANT"
  | "CAFE"
  | "GROCERY"
  | "CONVENIENCE";

export type MockStore = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: StoreCategoryType;
  phone: string;
  email: string;
  address: string;
  district: string;
  city: string;
  lat: number;
  lng: number;
  pickupInstructions: string;
  storefrontImageUrl: string;
  coverImageUrl: string;
  logoUrl: string;
  menuImageUrl: string;
  status: StoreOperationalStatus;
  verificationStatus: StoreVerificationStatus;
  merchantName: string;
  merchantId: string;
  avgRating: number;
  totalRatings: number;
  createdAt: string;
  schedules: { dayOfWeek: number; openTime: string; closeTime: string; isOpen: boolean }[];
  reliability: {
    totalBagsListed: number;
    totalBagsSold: number;
    totalBagsFulfilled: number;
    totalBagsNoShow: number;
    fulfillmentRate: number;
    warningCount: number;
  };
  isUnderReview: boolean;
};

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED"
  | "REFUNDED";

export type MockOrder = {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  storeName: string;
  bagName: string;
  salePrice: number;
  status: OrderStatus;
  paymentMethod: string;
  pickupWindow: string;
  createdAt: string;
};

export type RefundStatus = "PENDING" | "APPROVED" | "REJECTED";

export type MockRefund = {
  id: string;
  refundCode: string;
  orderId: string;
  orderCode: string;
  customerName: string;
  storeName: string;
  amount: number;
  reason: string;
  status: RefundStatus;
  createdAt: string;
  evidenceImages?: string[];
  adminNote?: string;
};

export type UserAccountStatus = "ACTIVE" | "INACTIVE" | "BANNED";
export type UserAuthProvider = "LOCAL" | "GOOGLE" | "ZALO";
export type UserAccountType = "PLATFORM" | "STORE_MEMBER";

export type MockUser = {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string;
  accountType: UserAccountType;
  authProvider: UserAuthProvider;
  status: UserAccountStatus;
  emailVerified: boolean;
  phoneVerified: boolean;
  roles: string[];
  lastLoginAt: string;
  createdAt: string;
};

export type StaffRole = "MANAGER" | "STAFF";
export type StaffStatus = "ACTIVE" | "SUSPENDED" | "TERMINATED";

export type MockStaff = {
  id: string;
  fullName: string;
  username: string;
  phone: string;
  storeName: string;
  storeId: string;
  role: StaffRole;
  status: StaffStatus;
  mustChangePassword: boolean;
  joinedAt: string;
  createdBy: string;
};

export type ReviewHistoryEntry = {
  action: string;
  adminName: string;
  date: string;
  note?: string;
};

// ─── Mock Data ───────────────────────────────────────────────────────

export const mockMerchants: MockMerchant[] = [
  {
    id: "MCH-001",
    legalName: "Công ty TNHH Thực Phẩm Xanh Việt",
    legalType: "COMPANY",
    representativeFullName: "Nguyễn Văn An",
    representativePhone: "0901234567",
    representativeEmail: "an.nguyen@xanhviet.vn",
    taxCode: "031****890",
    registrationNumber: "0316543210",
    businessAddress: "123 Nguyễn Huệ, Quận 1, TP.HCM",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "079****1234",
    reviewStatus: "PENDING_REVIEW",
    submittedAt: "2026-06-18T09:30:00",
    createdAt: "2026-06-15T14:00:00",
  },
  {
    id: "MCH-002",
    legalName: "Hộ Kinh Doanh Bánh Mì Sài Gòn",
    legalType: "HOUSEHOLD_BUSINESS",
    representativeFullName: "Trần Thị Bích",
    representativePhone: "0912345678",
    representativeEmail: "bich.tran@gmail.com",
    taxCode: "032****456",
    registrationNumber: "0317654321",
    businessAddress: "45 Lê Lợi, Quận 1, TP.HCM",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "079****5678",
    reviewStatus: "PENDING_REVIEW",
    submittedAt: "2026-06-18T08:15:00",
    createdAt: "2026-06-14T10:00:00",
  },
  {
    id: "MCH-003",
    legalName: "Cá Nhân Lê Minh Tuấn",
    legalType: "INDIVIDUAL",
    representativeFullName: "Lê Minh Tuấn",
    representativePhone: "0923456789",
    representativeEmail: "tuan.le@outlook.com",
    taxCode: "033****789",
    registrationNumber: "",
    businessAddress: "78 Hai Bà Trưng, Quận 3, TP.HCM",
    identityDocumentType: "CMND",
    maskedIdentityDocumentNumber: "025****9012",
    reviewStatus: "CHANGES_REQUESTED",
    rejectionReason: "Thiếu ảnh chụp mặt sau CMND",
    submittedAt: "2026-06-17T14:20:00",
    createdAt: "2026-06-12T09:00:00",
  },
  {
    id: "MCH-004",
    legalName: "Chi Nhánh Công Ty CP Đồ Ăn Nhanh Việt",
    legalType: "COMPANY_BRANCH",
    representativeFullName: "Phạm Hoàng Dũng",
    representativePhone: "0934567890",
    representativeEmail: "dung.pham@fastfoodvn.com",
    taxCode: "034****012",
    registrationNumber: "0318765432",
    businessAddress: "200 Điện Biên Phủ, Bình Thạnh, TP.HCM",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "079****3456",
    reviewStatus: "APPROVED",
    submittedAt: "2026-06-10T11:00:00",
    createdAt: "2026-06-05T08:30:00",
  },
  {
    id: "MCH-005",
    legalName: "Công ty TNHH Cà Phê Highlands",
    legalType: "COMPANY",
    representativeFullName: "Võ Thị Mai",
    representativePhone: "0945678901",
    representativeEmail: "mai.vo@highlands.vn",
    taxCode: "035****345",
    registrationNumber: "0319876543",
    businessAddress: "56 Pasteur, Quận 1, TP.HCM",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "079****7890",
    reviewStatus: "APPROVED",
    submittedAt: "2026-06-08T15:30:00",
    createdAt: "2026-06-01T12:00:00",
  },
  {
    id: "MCH-006",
    legalName: "Hộ Kinh Doanh Chè Bưởi Cần Thơ",
    legalType: "HOUSEHOLD_BUSINESS",
    representativeFullName: "Đặng Văn Hùng",
    representativePhone: "0956789012",
    representativeEmail: "hung.dang@yahoo.com",
    taxCode: "036****678",
    registrationNumber: "0320987654",
    businessAddress: "12 Trần Hưng Đạo, Ninh Kiều, Cần Thơ",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "092****1234",
    reviewStatus: "REJECTED",
    rejectionReason: "Giấy phép kinh doanh hết hạn",
    submittedAt: "2026-06-16T10:00:00",
    createdAt: "2026-06-10T07:00:00",
  },
  {
    id: "MCH-007",
    legalName: "Cá Nhân Hoàng Thị Lan",
    legalType: "INDIVIDUAL",
    representativeFullName: "Hoàng Thị Lan",
    representativePhone: "0967890123",
    representativeEmail: "lan.hoang@gmail.com",
    taxCode: "037****901",
    registrationNumber: "",
    businessAddress: "34 Nguyễn Trãi, Quận 5, TP.HCM",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "079****5678",
    reviewStatus: "DRAFT",
    submittedAt: "",
    createdAt: "2026-06-17T16:00:00",
  },
  {
    id: "MCH-008",
    legalName: "Công ty CP Nông Sản Sạch Đà Lạt",
    legalType: "COMPANY",
    representativeFullName: "Bùi Quang Hải",
    representativePhone: "0978901234",
    representativeEmail: "hai.bui@nongsansach.vn",
    taxCode: "038****234",
    registrationNumber: "0321098765",
    businessAddress: "89 Phan Đình Phùng, Đà Lạt, Lâm Đồng",
    identityDocumentType: "CCCD",
    maskedIdentityDocumentNumber: "049****9012",
    reviewStatus: "PENDING_REVIEW",
    submittedAt: "2026-06-18T07:00:00",
    createdAt: "2026-06-13T11:00:00",
  },
];

export const mockStores: MockStore[] = [
  {
    id: "STR-001",
    name: "Tiệm Bánh Ngọt Hạnh Phúc",
    slug: "tiem-banh-ngot-hanh-phuc",
    description: "Chuyên bánh ngọt thừa cuối ngày, vẫn thơm ngon",
    category: "BAKERY",
    phone: "0901111222",
    email: "hanhphuc@bakery.vn",
    address: "123 Nguyễn Huệ, Quận 1",
    district: "Quận 1",
    city: "TP.HCM",
    lat: 10.7769,
    lng: 106.7009,
    pickupInstructions: "Đến quầy thu ngân, nêu mã đơn LastBite",
    storefrontImageUrl: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800",
    logoUrl: "https://images.unsplash.com/photo-1486427944544-d2c246c4d261?w=200",
    menuImageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
    status: "ACTIVE",
    verificationStatus: "PENDING",
    merchantName: "Công ty TNHH Thực Phẩm Xanh Việt",
    merchantId: "MCH-001",
    avgRating: 4.5,
    totalRatings: 128,
    createdAt: "2026-06-15T10:00:00",
    schedules: [
      { dayOfWeek: 1, openTime: "07:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 2, openTime: "07:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 3, openTime: "07:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 4, openTime: "07:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 5, openTime: "07:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 6, openTime: "08:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 0, openTime: "08:00", closeTime: "20:00", isOpen: true },
    ],
    reliability: { totalBagsListed: 450, totalBagsSold: 380, totalBagsFulfilled: 365, totalBagsNoShow: 5, fulfillmentRate: 96.1, warningCount: 0 },
    isUnderReview: false,
  },
  {
    id: "STR-002",
    name: "Cơm Tấm Bụi Sài Gòn",
    slug: "com-tam-bui-sai-gon",
    description: "Cơm tấm sườn bì chả, suất ăn cuối ngày giá tốt",
    category: "RESTAURANT",
    phone: "0902222333",
    email: "comtambui@food.vn",
    address: "45 Lê Lợi, Quận 1",
    district: "Quận 1",
    city: "TP.HCM",
    lat: 10.7731,
    lng: 106.6980,
    pickupInstructions: "Nhận đồ tại cửa phụ bên hông, nói đơn LastBite",
    storefrontImageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    logoUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200",
    menuImageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    status: "ACTIVE",
    verificationStatus: "VERIFIED",
    merchantName: "Hộ Kinh Doanh Bánh Mì Sài Gòn",
    merchantId: "MCH-002",
    avgRating: 4.2,
    totalRatings: 256,
    createdAt: "2026-06-10T08:00:00",
    schedules: [
      { dayOfWeek: 1, openTime: "06:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 2, openTime: "06:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 3, openTime: "06:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 4, openTime: "06:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 5, openTime: "06:00", closeTime: "23:00", isOpen: true },
      { dayOfWeek: 6, openTime: "06:00", closeTime: "23:00", isOpen: true },
      { dayOfWeek: 0, openTime: "07:00", closeTime: "21:00", isOpen: true },
    ],
    reliability: { totalBagsListed: 820, totalBagsSold: 710, totalBagsFulfilled: 690, totalBagsNoShow: 12, fulfillmentRate: 97.2, warningCount: 1 },
    isUnderReview: false,
  },
  {
    id: "STR-003",
    name: "The Coffee House - Pasteur",
    slug: "the-coffee-house-pasteur",
    description: "Cà phê và bánh ngọt cuối ngày",
    category: "CAFE",
    phone: "0903333444",
    email: "pasteur@tch.vn",
    address: "56 Pasteur, Quận 1",
    district: "Quận 1",
    city: "TP.HCM",
    lat: 10.7756,
    lng: 106.6953,
    pickupInstructions: "Đến quầy bar, thông báo mã đơn",
    storefrontImageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    logoUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200",
    menuImageUrl: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400",
    status: "ACTIVE",
    verificationStatus: "PENDING",
    merchantName: "Công ty TNHH Cà Phê Highlands",
    merchantId: "MCH-005",
    avgRating: 4.7,
    totalRatings: 512,
    createdAt: "2026-06-12T14:00:00",
    schedules: [
      { dayOfWeek: 1, openTime: "07:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 2, openTime: "07:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 3, openTime: "07:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 4, openTime: "07:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 5, openTime: "07:00", closeTime: "23:00", isOpen: true },
      { dayOfWeek: 6, openTime: "08:00", closeTime: "23:00", isOpen: true },
      { dayOfWeek: 0, openTime: "08:00", closeTime: "21:00", isOpen: false },
    ],
    reliability: { totalBagsListed: 300, totalBagsSold: 285, totalBagsFulfilled: 280, totalBagsNoShow: 2, fulfillmentRate: 98.2, warningCount: 0 },
    isUnderReview: false,
  },
  {
    id: "STR-004",
    name: "Siêu Thị Mini FreshMart",
    slug: "sieu-thi-mini-freshmart",
    description: "Rau củ, trái cây sắp hết hạn giá rẻ",
    category: "GROCERY",
    phone: "0904444555",
    email: "freshmart@grocery.vn",
    address: "200 Điện Biên Phủ, Bình Thạnh",
    district: "Bình Thạnh",
    city: "TP.HCM",
    lat: 10.8010,
    lng: 106.7113,
    pickupInstructions: "Khu vực quầy thanh toán, hỏi nhân viên LastBite",
    storefrontImageUrl: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
    logoUrl: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200",
    menuImageUrl: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400",
    status: "PAUSED",
    verificationStatus: "VERIFIED",
    merchantName: "Chi Nhánh Công Ty CP Đồ Ăn Nhanh Việt",
    merchantId: "MCH-004",
    avgRating: 3.9,
    totalRatings: 87,
    createdAt: "2026-06-08T09:00:00",
    schedules: [
      { dayOfWeek: 1, openTime: "08:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 2, openTime: "08:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 3, openTime: "08:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 4, openTime: "08:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 5, openTime: "08:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 6, openTime: "08:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 0, openTime: "09:00", closeTime: "20:00", isOpen: true },
    ],
    reliability: { totalBagsListed: 150, totalBagsSold: 120, totalBagsFulfilled: 115, totalBagsNoShow: 8, fulfillmentRate: 95.8, warningCount: 2 },
    isUnderReview: false,
  },
  {
    id: "STR-005",
    name: "Cửa Hàng Tiện Lợi GS25 Nguyễn Trãi",
    slug: "gs25-nguyen-trai",
    description: "Đồ ăn nhanh, sandwich sắp hết hạn",
    category: "CONVENIENCE",
    phone: "0905555666",
    email: "gs25nt@convenience.vn",
    address: "34 Nguyễn Trãi, Quận 5",
    district: "Quận 5",
    city: "TP.HCM",
    lat: 10.7557,
    lng: 106.6812,
    pickupInstructions: "Nhận tại quầy, show mã QR",
    storefrontImageUrl: "https://images.unsplash.com/photo-1556767576-5ec41e3239ea?w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800",
    logoUrl: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=200",
    menuImageUrl: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400",
    status: "DRAFT",
    verificationStatus: "CHANGES_REQUESTED",
    merchantName: "Cá Nhân Hoàng Thị Lan",
    merchantId: "MCH-007",
    avgRating: 0,
    totalRatings: 0,
    createdAt: "2026-06-17T16:30:00",
    schedules: [],
    reliability: { totalBagsListed: 0, totalBagsSold: 0, totalBagsFulfilled: 0, totalBagsNoShow: 0, fulfillmentRate: 0, warningCount: 0 },
    isUnderReview: false,
  },
  {
    id: "STR-006",
    name: "Nhà Hàng Phở Hà Nội",
    slug: "nha-hang-pho-ha-noi",
    description: "Phở bò, phở gà — suất cuối ngày giảm giá",
    category: "RESTAURANT",
    phone: "0906666777",
    email: "phohanoi@food.vn",
    address: "78 Hai Bà Trưng, Quận 3",
    district: "Quận 3",
    city: "TP.HCM",
    lat: 10.7837,
    lng: 106.6937,
    pickupInstructions: "Gọi số trước khi đến, nhận tại cửa ra vào",
    storefrontImageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400",
    coverImageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    logoUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200",
    menuImageUrl: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400",
    status: "SUSPENDED",
    verificationStatus: "REJECTED",
    merchantName: "Cá Nhân Lê Minh Tuấn",
    merchantId: "MCH-003",
    avgRating: 3.1,
    totalRatings: 45,
    createdAt: "2026-06-05T07:00:00",
    schedules: [
      { dayOfWeek: 1, openTime: "06:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 2, openTime: "06:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 3, openTime: "06:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 4, openTime: "06:00", closeTime: "21:00", isOpen: true },
      { dayOfWeek: 5, openTime: "06:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 6, openTime: "06:00", closeTime: "22:00", isOpen: true },
      { dayOfWeek: 0, openTime: "00:00", closeTime: "00:00", isOpen: false },
    ],
    reliability: { totalBagsListed: 200, totalBagsSold: 160, totalBagsFulfilled: 140, totalBagsNoShow: 18, fulfillmentRate: 87.5, warningCount: 3 },
    isUnderReview: true,
  },
];

export const mockOrders: MockOrder[] = [
  { id: "ORD-001", orderCode: "LB-20260618-001", customerName: "Nguyễn Minh Anh", customerPhone: "0911222333", storeName: "Tiệm Bánh Ngọt Hạnh Phúc", bagName: "Túi Bánh Ngọt Bất Ngờ", salePrice: 49000, status: "COMPLETED", paymentMethod: "MOMO", pickupWindow: "18:00 - 19:30", createdAt: "2026-06-18T15:30:00" },
  { id: "ORD-002", orderCode: "LB-20260618-002", customerName: "Trần Quốc Bảo", customerPhone: "0922333444", storeName: "Cơm Tấm Bụi Sài Gòn", bagName: "Túi Cơm Tấm Sườn", salePrice: 35000, status: "CONFIRMED", paymentMethod: "ZALOPAY", pickupWindow: "19:00 - 20:30", createdAt: "2026-06-18T16:00:00" },
  { id: "ORD-003", orderCode: "LB-20260618-003", customerName: "Lê Thị Cẩm", customerPhone: "0933444555", storeName: "The Coffee House - Pasteur", bagName: "Túi Cà Phê & Bánh", salePrice: 39000, status: "PENDING", paymentMethod: "VNPAY", pickupWindow: "17:30 - 19:00", createdAt: "2026-06-18T14:45:00" },
  { id: "ORD-004", orderCode: "LB-20260618-004", customerName: "Phạm Đức Duy", customerPhone: "0944555666", storeName: "Siêu Thị Mini FreshMart", bagName: "Túi Rau Củ Tươi", salePrice: 29000, status: "CANCELLED", paymentMethod: "COD", pickupWindow: "16:00 - 17:30", createdAt: "2026-06-18T12:00:00" },
  { id: "ORD-005", orderCode: "LB-20260618-005", customerName: "Hoàng Thị Ema", customerPhone: "0955666777", storeName: "Tiệm Bánh Ngọt Hạnh Phúc", bagName: "Túi Bánh Mì Bất Ngờ", salePrice: 25000, status: "COMPLETED", paymentMethod: "MOMO", pickupWindow: "18:30 - 20:00", createdAt: "2026-06-18T15:00:00" },
  { id: "ORD-006", orderCode: "LB-20260618-006", customerName: "Võ Minh Phúc", customerPhone: "0966777888", storeName: "Cơm Tấm Bụi Sài Gòn", bagName: "Túi Cơm Văn Phòng", salePrice: 32000, status: "REFUNDED", paymentMethod: "ZALOPAY", pickupWindow: "12:00 - 13:30", createdAt: "2026-06-18T10:00:00" },
  { id: "ORD-007", orderCode: "LB-20260617-001", customerName: "Đặng Thị Giang", customerPhone: "0977888999", storeName: "The Coffee House - Pasteur", bagName: "Túi Trà & Snack", salePrice: 45000, status: "COMPLETED", paymentMethod: "VNPAY", pickupWindow: "17:00 - 18:30", createdAt: "2026-06-17T14:30:00" },
  { id: "ORD-008", orderCode: "LB-20260617-002", customerName: "Bùi Văn Hào", customerPhone: "0988999000", storeName: "Nhà Hàng Phở Hà Nội", bagName: "Túi Phở Cuối Ngày", salePrice: 39000, status: "COMPLETED", paymentMethod: "COD", pickupWindow: "20:00 - 21:00", createdAt: "2026-06-17T18:00:00" },
];

export const mockRefunds: MockRefund[] = [
  { id: "RF-001", refundCode: "RF-20260618-001", orderId: "ORD-006", orderCode: "LB-20260618-006", customerName: "Võ Minh Phúc", storeName: "Cơm Tấm Bụi Sài Gòn", amount: 32000, reason: "Đồ ăn bị hư, không đúng mô tả", status: "PENDING", createdAt: "2026-06-18T14:00:00" },
  { id: "RF-002", refundCode: "RF-20260618-002", orderId: "ORD-004", orderCode: "LB-20260618-004", customerName: "Phạm Đức Duy", storeName: "Siêu Thị Mini FreshMart", amount: 29000, reason: "Cửa hàng đóng cửa khi đến nhận", status: "APPROVED", createdAt: "2026-06-18T13:00:00" },
  { id: "RF-003", refundCode: "RF-20260617-001", orderId: "ORD-008", orderCode: "LB-20260617-002", customerName: "Bùi Văn Hào", storeName: "Nhà Hàng Phở Hà Nội", amount: 39000, reason: "Không nhận được đơn hàng", status: "PENDING", createdAt: "2026-06-17T22:00:00" },
  { id: "RF-004", refundCode: "RF-20260616-001", orderId: "ORD-005", orderCode: "LB-20260618-005", customerName: "Hoàng Thị Ema", storeName: "Tiệm Bánh Ngọt Hạnh Phúc", amount: 25000, reason: "Bánh bị mốc, không ăn được", status: "REJECTED", createdAt: "2026-06-16T10:00:00", adminNote: "Khách đã pickup đúng giờ, hình ảnh không rõ ràng" },
];

export const mockUsers: MockUser[] = [
  { id: "USR-001", fullName: "Nguyễn Minh Anh", username: "minhanh01", email: "minhanh@gmail.com", phone: "0911222333", avatarUrl: "", accountType: "PLATFORM", authProvider: "GOOGLE", status: "ACTIVE", emailVerified: true, phoneVerified: true, roles: ["CUSTOMER"], lastLoginAt: "2026-06-18T15:30:00", createdAt: "2026-03-01T10:00:00" },
  { id: "USR-002", fullName: "Trần Quốc Bảo", username: "quocbao92", email: "bao.tran@outlook.com", phone: "0922333444", avatarUrl: "", accountType: "PLATFORM", authProvider: "LOCAL", status: "ACTIVE", emailVerified: true, phoneVerified: false, roles: ["CUSTOMER"], lastLoginAt: "2026-06-18T16:00:00", createdAt: "2026-02-15T08:00:00" },
  { id: "USR-003", fullName: "Lê Thị Cẩm", username: "camle", email: "cam.le@yahoo.com", phone: "0933444555", avatarUrl: "", accountType: "PLATFORM", authProvider: "ZALO", status: "ACTIVE", emailVerified: false, phoneVerified: true, roles: ["CUSTOMER"], lastLoginAt: "2026-06-18T14:45:00", createdAt: "2026-04-10T12:00:00" },
  { id: "USR-004", fullName: "Nguyễn Văn An", username: "vanan_merchant", email: "an.nguyen@xanhviet.vn", phone: "0901234567", avatarUrl: "", accountType: "PLATFORM", authProvider: "LOCAL", status: "ACTIVE", emailVerified: true, phoneVerified: true, roles: ["MERCHANT_OWNER"], lastLoginAt: "2026-06-18T09:00:00", createdAt: "2026-01-10T14:00:00" },
  { id: "USR-005", fullName: "Trần Thị Bích", username: "bichtran_mc", email: "bich.tran@gmail.com", phone: "0912345678", avatarUrl: "", accountType: "PLATFORM", authProvider: "GOOGLE", status: "ACTIVE", emailVerified: true, phoneVerified: true, roles: ["MERCHANT_OWNER"], lastLoginAt: "2026-06-17T20:00:00", createdAt: "2026-01-20T09:00:00" },
  { id: "USR-006", fullName: "Phạm Đức Duy", username: "ducduy_cust", email: "duy.pham@gmail.com", phone: "0944555666", avatarUrl: "", accountType: "PLATFORM", authProvider: "LOCAL", status: "INACTIVE", emailVerified: true, phoneVerified: false, roles: ["CUSTOMER"], lastLoginAt: "2026-05-20T10:00:00", createdAt: "2026-03-25T16:00:00" },
  { id: "USR-007", fullName: "Hoàng Thị Ema", username: "ema_hoang", email: "ema@hotmail.com", phone: "0955666777", avatarUrl: "", accountType: "PLATFORM", authProvider: "ZALO", status: "BANNED", emailVerified: false, phoneVerified: true, roles: ["CUSTOMER"], lastLoginAt: "2026-06-10T08:00:00", createdAt: "2026-04-01T11:00:00" },
  { id: "USR-008", fullName: "Đặng Thị Giang", username: "giang_dang", email: "giang.dang@gmail.com", phone: "0977888999", avatarUrl: "", accountType: "PLATFORM", authProvider: "GOOGLE", status: "ACTIVE", emailVerified: true, phoneVerified: true, roles: ["CUSTOMER"], lastLoginAt: "2026-06-18T14:30:00", createdAt: "2026-05-05T07:00:00" },
  { id: "USR-009", fullName: "Nguyễn Hữu Tâm", username: "tam_staff01", email: "tam@store.vn", phone: "0909111222", avatarUrl: "", accountType: "STORE_MEMBER", authProvider: "LOCAL", status: "ACTIVE", emailVerified: false, phoneVerified: true, roles: ["STAFF"], lastLoginAt: "2026-06-18T07:00:00", createdAt: "2026-06-01T08:00:00" },
  { id: "USR-010", fullName: "Lê Quang Vinh", username: "vinh_mgr", email: "vinh@store.vn", phone: "0909222333", avatarUrl: "", accountType: "STORE_MEMBER", authProvider: "LOCAL", status: "ACTIVE", emailVerified: false, phoneVerified: true, roles: ["MANAGER"], lastLoginAt: "2026-06-18T08:30:00", createdAt: "2026-05-15T10:00:00" },
];

export const mockStaff: MockStaff[] = [
  { id: "SM-001", fullName: "Nguyễn Hữu Tâm", username: "tam_staff01", phone: "0909111222", storeName: "Tiệm Bánh Ngọt Hạnh Phúc", storeId: "STR-001", role: "STAFF", status: "ACTIVE", mustChangePassword: false, joinedAt: "2026-06-01T08:00:00", createdBy: "Nguyễn Văn An" },
  { id: "SM-002", fullName: "Lê Quang Vinh", username: "vinh_mgr", phone: "0909222333", storeName: "Tiệm Bánh Ngọt Hạnh Phúc", storeId: "STR-001", role: "MANAGER", status: "ACTIVE", mustChangePassword: false, joinedAt: "2026-05-15T10:00:00", createdBy: "Nguyễn Văn An" },
  { id: "SM-003", fullName: "Phan Thanh Sơn", username: "son_staff02", phone: "0909333444", storeName: "Cơm Tấm Bụi Sài Gòn", storeId: "STR-002", role: "STAFF", status: "ACTIVE", mustChangePassword: true, joinedAt: "2026-06-10T09:00:00", createdBy: "Trần Thị Bích" },
  { id: "SM-004", fullName: "Trương Thị Hoa", username: "hoa_mgr02", phone: "0909444555", storeName: "Cơm Tấm Bụi Sài Gòn", storeId: "STR-002", role: "MANAGER", status: "ACTIVE", mustChangePassword: false, joinedAt: "2026-05-20T08:00:00", createdBy: "Trần Thị Bích" },
  { id: "SM-005", fullName: "Đỗ Văn Khoa", username: "khoa_staff03", phone: "0909555666", storeName: "The Coffee House - Pasteur", storeId: "STR-003", role: "STAFF", status: "SUSPENDED", mustChangePassword: false, joinedAt: "2026-06-05T07:00:00", createdBy: "Võ Thị Mai" },
  { id: "SM-006", fullName: "Vũ Thị Linh", username: "linh_staff04", phone: "0909666777", storeName: "Siêu Thị Mini FreshMart", storeId: "STR-004", role: "STAFF", status: "TERMINATED", mustChangePassword: false, joinedAt: "2026-04-01T10:00:00", createdBy: "Phạm Hoàng Dũng" },
];

export const mockReviewHistory: ReviewHistoryEntry[] = [
  { action: "Submitted", adminName: "—", date: "2026-06-15T10:00:00", note: "Merchant nộp hồ sơ lần đầu" },
  { action: "Changes Requested", adminName: "Admin Quang", date: "2026-06-16T09:30:00", note: "Thiếu ảnh chụp mặt sau CCCD, cần bổ sung giấy phép ATTP" },
  { action: "Resubmitted", adminName: "—", date: "2026-06-17T14:00:00", note: "Merchant cập nhật tài liệu" },
  { action: "Approved", adminName: "Admin Linh", date: "2026-06-18T09:00:00", note: "Hồ sơ đầy đủ, đã xác minh" },
];

// ─── Dashboard KPIs ──────────────────────────────────────────────────

export const dashboardKPIs = {
  pendingMerchants: mockMerchants.filter((m) => m.reviewStatus === "PENDING_REVIEW").length,
  newStoresToday: 2,
  ordersToday: mockOrders.filter((o) => o.createdAt.startsWith("2026-06-18")).length,
  pendingRefunds: mockRefunds.filter((r) => r.status === "PENDING").length,
};
