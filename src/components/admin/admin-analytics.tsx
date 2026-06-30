import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Download,
  Info,
  FileDown,
  Filter,
  Flag,
  Leaf,
  LineChart,
  MapPinned,
  Megaphone,
  MousePointerClick,
  PieChart,
  PiggyBank,
  ReceiptText,
  RefreshCcw,
  Send,
  ShieldAlert,
  Store,
  Table2,
  TrendingUp,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";

import { cn } from "@/lib/utils";

type View =
  | "overview"
  | "sales"
  | "funnel"
  | "merchants"
  | "refunds"
  | "impact"
  | "users"
  | "campaigns"
  | "finance"
  | "notifications"
  | "export";
type Tone = "green" | "blue" | "amber" | "violet" | "red" | "slate";
type Metric = {
  label: string;
  value: string;
  helper: string;
  description?: string;
  trend?: string;
  down?: boolean;
  tone: Tone;
  icon: ComponentType<{ className?: string }>;
};
type Point = { label: string; value: number; previous?: number };
type ChartUnit = "number" | "million" | "percent";
type RangeKey = "today" | "7d" | "30d" | "quarter";
type Bar = { label: string; value: number; color?: string; helper?: string };
type Row = Record<string, string>;
type Stage = { label: string; value: number; conversion: string; loss: string };

const brand = "#1A5C3A";
const danger = "#C0392B";
const warning = "#D68910";
const blue = "#2563EB";
const violet = "#7C3AED";

const nav: { label: string; href: string; view: View }[] = [
  { label: "Tổng quan", href: "/admin/analytics", view: "overview" },
  { label: "Doanh số", href: "/admin/analytics/sales", view: "sales" },
  { label: "Người dùng", href: "/admin/analytics/users", view: "users" },
  { label: "Tài chính", href: "/admin/analytics/finance", view: "finance" },
  { label: "Chiến dịch", href: "/admin/analytics/campaigns", view: "campaigns" },
  { label: "Phễu đơn hàng", href: "/admin/analytics/funnel", view: "funnel" },
  { label: "Đối tác & cửa hàng", href: "/admin/analytics/merchants", view: "merchants" },
  { label: "Hoàn tiền", href: "/admin/analytics/refunds", view: "refunds" },
  { label: "Tác động", href: "/admin/analytics/impact", view: "impact" },
  { label: "Thông báo", href: "/admin/analytics/notifications", view: "notifications" },
  { label: "Xuất báo cáo", href: "/admin/analytics/export", view: "export" },
];

const meta: Record<View, { title: string; description: string }> = {
  overview: {
    title: "Tổng quan phân tích",
    description: "Theo dõi sức khỏe nền tảng, khách mua lại, tỷ lệ bán hết, phí nền tảng và khu vực tăng trưởng.",
  },
  sales: {
    title: "Phân tích doanh số",
    description: "Phân tích tổng doanh số, doanh thu ròng, tỷ lệ phí, tỷ lệ bán hết và hiệu quả từng chế độ giá.",
  },
  users: {
    title: "Phân tích người dùng",
    description: "Theo dõi giữ chân người dùng, vòng đời khách hàng, nguồn thu hút và tín hiệu rời bỏ.",
  },
  finance: {
    title: "Phân tích tài chính",
    description: "Đối soát doanh số, hoàn tiền, khuyến mãi, phí nền tảng và thanh toán cho đối tác.",
  },
  campaigns: {
    title: "Phân tích chiến dịch",
    description: "Đo hiệu quả chiến dịch, lượt dùng voucher, doanh số tăng thêm và ngân sách đã chi.",
  },
  funnel: {
    title: "Phân tích phễu đơn hàng",
    description: "Theo dõi luồng chuyển đổi xem túi, bắt đầu đặt túi, thanh toán và các điểm rơi chính.",
  },
  merchants: {
    title: "Phân tích đối tác & cửa hàng",
    description: "Theo dõi độ ổn định vận hành, độ đều listing, rủi ro rời bỏ và tình trạng thanh toán.",
  },
  refunds: {
    title: "Phân tích hoàn tiền",
    description: "Theo dõi SLA, liability split, dispute rate và fraud signal từ khách hoàn tiền lặp lại.",
  },
  impact: {
    title: "Phân tích tác động",
    description: "Tổng hợp bữa ăn đã cứu, lượng CO2 giảm, hiệu quả bán hết và bảng xếp hạng đối tác.",
  },
  notifications: {
    title: "Phân tích thông báo",
    description: "Theo dõi tỷ lệ mở thông báo, chuyển đổi mua hàng, tỷ lệ tắt nhận và khung giờ gửi tốt nhất.",
  },
  export: {
    title: "Xuất báo cáo",
    description: "Chọn loại báo cáo, trường dữ liệu và định dạng để tải hoặc lên lịch gửi định kỳ.",
  },
};

const dailyGmv: Point[] = [
  { label: "01/06", value: 9.8, previous: 8.1 },
  { label: "02/06", value: 10.4, previous: 8.4 },
  { label: "03/06", value: 10.1, previous: 8.9 },
  { label: "04/06", value: 10.8, previous: 9.1 },
  { label: "05/06", value: 11.2, previous: 9.3 },
  { label: "06/06", value: 11.7, previous: 9.7 },
  { label: "07/06", value: 12.4, previous: 10.1 },
  { label: "08/06", value: 11.6, previous: 9.9 },
  { label: "09/06", value: 10.7, previous: 9.8 },
  { label: "10/06", value: 11.3, previous: 10.2 },
  { label: "11/06", value: 12.1, previous: 10.6 },
  { label: "12/06", value: 13.2, previous: 10.9 },
  { label: "13/06", value: 14.4, previous: 11.2 },
  { label: "14/06", value: 15.1, previous: 11.6 },
  { label: "15/06", value: 14.6, previous: 12.0 },
  { label: "16/06", value: 14.2, previous: 12.4 },
  { label: "17/06", value: 13.9, previous: 12.7 },
  { label: "18/06", value: 14.8, previous: 12.5 },
  { label: "19/06", value: 15.6, previous: 12.8 },
  { label: "20/06", value: 16.1, previous: 12.9 },
  { label: "21/06", value: 16.8, previous: 13.1 },
  { label: "22/06", value: 17.3, previous: 13.5 },
  { label: "23/06", value: 17.1, previous: 13.9 },
  { label: "24/06", value: 17.6, previous: 14.2 },
  { label: "25/06", value: 18.2, previous: 14.5 },
  { label: "26/06", value: 18.7, previous: 15.0 },
  { label: "27/06", value: 18.4, previous: 15.3 },
  { label: "28/06", value: 19.1, previous: 15.7 },
  { label: "29/06", value: 19.3, previous: 16.0 },
  { label: "30/06", value: 19.6, previous: 16.2 },
];

const hourlyGmv: Point[] = [
  { label: "00h", value: 0.4, previous: 0.3 },
  { label: "01h", value: 0.2, previous: 0.2 },
  { label: "02h", value: 0.1, previous: 0.1 },
  { label: "03h", value: 0.1, previous: 0.1 },
  { label: "04h", value: 0.2, previous: 0.1 },
  { label: "05h", value: 0.5, previous: 0.4 },
  { label: "06h", value: 1.1, previous: 0.8 },
  { label: "07h", value: 1.8, previous: 1.4 },
  { label: "08h", value: 2.4, previous: 1.9 },
  { label: "09h", value: 2.9, previous: 2.2 },
  { label: "10h", value: 3.6, previous: 2.8 },
  { label: "11h", value: 4.8, previous: 3.9 },
  { label: "12h", value: 5.5, previous: 4.4 },
  { label: "13h", value: 4.7, previous: 4.0 },
  { label: "14h", value: 3.8, previous: 3.4 },
  { label: "15h", value: 3.2, previous: 2.9 },
  { label: "16h", value: 3.5, previous: 3.0 },
  { label: "17h", value: 4.4, previous: 3.6 },
  { label: "18h", value: 5.7, previous: 4.8 },
  { label: "19h", value: 6.3, previous: 5.2 },
  { label: "20h", value: 5.9, previous: 4.9 },
  { label: "21h", value: 4.6, previous: 4.1 },
  { label: "22h", value: 2.8, previous: 2.4 },
  { label: "23h", value: 1.3, previous: 1.1 },
];

const weekGmv: Point[] = [
  { label: "20/06", value: 16.1, previous: 12.9 },
  { label: "21/06", value: 16.8, previous: 13.1 },
  { label: "22/06", value: 17.3, previous: 13.5 },
  { label: "23/06", value: 17.1, previous: 13.9 },
  { label: "24/06", value: 17.6, previous: 14.2 },
  { label: "25/06", value: 18.2, previous: 14.5 },
  { label: "26/06", value: 18.7, previous: 15.0 },
];

const quarterGmv: Point[] = [
  { label: "T04", value: 312.4, previous: 286.8 },
  { label: "T05", value: 371.2, previous: 318.6 },
  { label: "T06", value: 428.6, previous: 381.4 },
];

const dailyRefundRequests: Point[] = [
  { label: "01/06", value: 4 },
  { label: "02/06", value: 5 },
  { label: "03/06", value: 3 },
  { label: "04/06", value: 4 },
  { label: "05/06", value: 6 },
  { label: "06/06", value: 5 },
  { label: "07/06", value: 4 },
  { label: "08/06", value: 6 },
  { label: "09/06", value: 5 },
  { label: "10/06", value: 7 },
  { label: "11/06", value: 6 },
  { label: "12/06", value: 8 },
  { label: "13/06", value: 9 },
  { label: "14/06", value: 7 },
  { label: "15/06", value: 6 },
  { label: "16/06", value: 8 },
  { label: "17/06", value: 7 },
  { label: "18/06", value: 9 },
  { label: "19/06", value: 8 },
  { label: "20/06", value: 7 },
  { label: "21/06", value: 8 },
  { label: "22/06", value: 10 },
  { label: "23/06", value: 9 },
  { label: "24/06", value: 11 },
  { label: "25/06", value: 12 },
  { label: "26/06", value: 10 },
  { label: "27/06", value: 9 },
  { label: "28/06", value: 11 },
  { label: "29/06", value: 12 },
  { label: "30/06", value: 10 },
];

const categoryOrders: Bar[] = [
  { label: "Tiệm bánh", value: 2460, color: brand, helper: "Giá trị đơn TB 49.800đ | +14,2%" },
  { label: "Nhà hàng", value: 2140, color: blue, helper: "Giá trị đơn TB 52.400đ | +9,8%" },
  { label: "Quán cà phê", value: 1760, color: warning, helper: "Giá trị đơn TB 44.100đ | +7,5%" },
  { label: "Tạp hóa", value: 1310, color: violet, helper: "Giá trị đơn TB 57.600đ | +11,3%" },
  { label: "Cửa hàng tiện lợi", value: 822, color: "#64748B", helper: "Giá trị đơn TB 39.200đ | -2,1%" },
];

const topStores: Bar[] = [
  { label: "Tiệm Bánh Hạnh Phúc", value: 48.2, helper: "Quận 1" },
  { label: "Cơm Tấm Bụi Sài Gòn", value: 43.7, helper: "Quận 1" },
  { label: "The Coffee House Pasteur", value: 39.4, helper: "Quận 1" },
  { label: "FreshMart Bình Thạnh", value: 32.6, helper: "Bình Thạnh" },
  { label: "GS25 Nguyễn Trãi", value: 28.1, helper: "Quận 5" },
];

const districtRows: Row[] = [
  { district: "Quận 1", orders: "2.184", share: "25,7%", aov: "52.800đ", growth: "+14,1%" },
  { district: "Bình Thạnh", orders: "1.428", share: "16,8%", aov: "48.900đ", growth: "+9,4%" },
  { district: "Quận 3", orders: "1.102", share: "13,0%", aov: "51.200đ", growth: "+7,5%" },
  { district: "Quận 5", orders: "894", share: "10,5%", aov: "46.300đ", growth: "+11,2%" },
  { district: "Thủ Đức", orders: "762", share: "9,0%", aov: "44.700đ", growth: "+18,6%" },
];

const merchantRows: Row[] = [
  { merchant: "Thực Phẩm Xanh Việt", orders: "1.284", gmv: "64,8 triệu", share: "15,1%", sellThrough: "86,4%", aov: "50.500đ", change: "+14,2%" },
  { merchant: "Bánh Mì Sài Gòn", orders: "1.106", gmv: "52,1 triệu", share: "12,2%", sellThrough: "83,8%", aov: "47.100đ", change: "+8,9%" },
  { merchant: "Highlands Pasteur", orders: "912", gmv: "46,3 triệu", share: "10,8%", sellThrough: "95,0%", aov: "50.800đ", change: "+11,4%" },
  { merchant: "Đồ Ăn Nhanh Việt", orders: "754", gmv: "35,6 triệu", share: "8,3%", sellThrough: "80,0%", aov: "47.200đ", change: "-2,1%" },
];

const reliabilityRows: Row[] = [
  { store: "The Coffee House Pasteur", fulfillment: "98,2%", rating: "4,7", consistency: "91%", late: "0", sellThrough: "95,0%", status: "Ổn" },
  { store: "Cơm Tấm Bụi Sài Gòn", fulfillment: "97,2%", rating: "4,2", consistency: "84%", late: "1", sellThrough: "86,6%", status: "Ổn" },
  { store: "Tiệm Bánh Hạnh Phúc", fulfillment: "96,1%", rating: "4,5", consistency: "88%", late: "0", sellThrough: "84,4%", status: "Ổn" },
  { store: "FreshMart Bình Thạnh", fulfillment: "95,8%", rating: "3,9", consistency: "63%", late: "2", sellThrough: "80,0%", status: "Theo dõi" },
  { store: "Nhà Hàng Phở Hà Nội", fulfillment: "87,5%", rating: "3,1", consistency: "49%", late: "3", sellThrough: "80,0%", status: "Xem xét" },
];

const refundRows: Row[] = [
  { order: "LB-20260618-006", merchant: "Cơm Tấm Bụi Sài Gòn", amount: "32.000đ", reason: "Sai mô tả", liability: "Đối tác", status: "Đang xử lý", time: "3,1 giờ" },
  { order: "LB-20260618-004", merchant: "FreshMart Bình Thạnh", amount: "29.000đ", reason: "Đóng đột xuất", liability: "Đối tác", status: "Đã duyệt", time: "5,6 giờ" },
  { order: "LB-20260617-002", merchant: "Nhà Hàng Phở Hà Nội", amount: "39.000đ", reason: "Không nhận được đơn", liability: "Nền tảng", status: "Đang xử lý", time: "9,4 giờ" },
  { order: "LB-20260616-001", merchant: "Tiệm Bánh Hạnh Phúc", amount: "25.000đ", reason: "Chất lượng", liability: "Đối tác", status: "Từ chối", time: "12,8 giờ" },
];

const campaignRows: Row[] = [
  { campaign: "Cứu bữa trưa Q1", type: "Nền tảng", budget: "80 triệu", spend: "62,4 triệu", orders: "1.482", gmv: "104,2 triệu", roi: "167%" },
  { campaign: "Tiệm bánh sau 20h", type: "Đối tác", budget: "28 triệu", spend: "21,1 triệu", orders: "642", gmv: "43,6 triệu", roi: "207%" },
  { campaign: "Voucher khách mới", type: "Nền tảng", budget: "120 triệu", spend: "91,8 triệu", orders: "2.304", gmv: "138,9 triệu", roi: "151%" },
  { campaign: "Giờ vàng cà phê", type: "Đối tác", budget: "18 triệu", spend: "12,6 triệu", orders: "388", gmv: "21,8 triệu", roi: "173%" },
];

const payoutRows: Row[] = [
  { merchant: "Thực Phẩm Xanh Việt", gmv: "64,8 triệu", takeRate: "9,0%", due: "58,9 triệu", status: "Chờ thanh toán" },
  { merchant: "Bánh Mì Sài Gòn", gmv: "52,1 triệu", takeRate: "8,5%", due: "47,7 triệu", status: "Đang xử lý" },
  { merchant: "Highlands Pasteur", gmv: "46,3 triệu", takeRate: "9,0%", due: "42,1 triệu", status: "Đã thanh toán" },
  { merchant: "FreshMart Bình Thạnh", gmv: "32,6 triệu", takeRate: "7,5%", due: "30,1 triệu", status: "Đang giữ" },
];

const notificationRows: Row[] = [
  { segment: "Khách at-risk", sent: "18.420", open: "31,4%", conversion: "7,8%", optOut: "0,8%" },
  { segment: "Quận 1 lunch buyers", sent: "9.860", open: "42,1%", conversion: "11,2%", optOut: "0,4%" },
  { segment: "New users D1", sent: "12.310", open: "28,6%", conversion: "5,9%", optOut: "1,1%" },
  { segment: "Người theo dõi đối tác", sent: "7.420", open: "38,7%", conversion: "9,4%", optOut: "0,5%" },
];

const heatmap = [
  [18, 22, 28, 34, 39, 44, 33],
  [21, 25, 31, 38, 42, 48, 35],
  [26, 32, 37, 49, 54, 58, 42],
  [36, 41, 46, 61, 68, 72, 55],
  [40, 48, 52, 74, 82, 88, 63],
  [31, 36, 43, 57, 64, 71, 49],
];

const cohortRows = [
  { cohort: "T01/26", values: [48, 36, 29, 22, 18, 14] },
  { cohort: "T02/26", values: [51, 39, 31, 25, 20, 16] },
  { cohort: "T03/26", values: [53, 41, 34, 27, 22, 18] },
  { cohort: "T04/26", values: [57, 44, 36, 30, 24, 19] },
  { cohort: "T05/26", values: [60, 47, 39, 33, 27, 21] },
  { cohort: "T06/26", values: [63, 49, 41, 35, 0, 0] },
];

const orderFunnel: Stage[] = [
  { label: "Túi được đăng", value: 18420, conversion: "100%", loss: "0%" },
  { label: "Túi được xem", value: 12680, conversion: "68,8%", loss: "31,2%" },
  { label: "Bắt đầu đặt túi", value: 6120, conversion: "48,3%", loss: "51,7%" },
  { label: "Thanh toán", value: 5068, conversion: "82,8%", loss: "17,2%" },
  { label: "Hoàn tất", value: 4805, conversion: "94,8%", loss: "5,2%" },
];

const onboardingFunnel: Stage[] = [
  { label: "Nháp", value: 248, conversion: "100%", loss: "0%" },
  { label: "Chờ duyệt", value: 196, conversion: "79,0%", loss: "21,0%" },
  { label: "Cần chỉnh sửa", value: 68, conversion: "34,7%", loss: "65,3%" },
  { label: "Đã duyệt", value: 180, conversion: "91,8%", loss: "8,2%" },
];

const metrics: Record<View, Metric[]> = {
  overview: [
    { label: "Tổng doanh số", value: "428,6 triệu", helper: "Tổng tiền giao dịch trong kỳ", description: "Tổng giá trị đơn hàng phát sinh trên nền tảng, chưa trừ hoàn tiền hoặc khuyến mãi.", trend: "+12,4%", tone: "green", icon: CircleDollarSign },
    { label: "Tỷ lệ mua lại", value: "38,6%", helper: "Khách có từ 2 đơn trở lên", description: "Cho biết bao nhiêu khách quay lại mua thêm. Chỉ số này càng cao thì tệp khách càng khỏe.", trend: "+4,8 điểm", tone: "blue", icon: RefreshCcw },
    { label: "Tỷ lệ bán hết", value: "84,7%", helper: "Túi đã bán / túi đã đăng", description: "Đo hiệu quả tiêu thụ hàng tồn. Nếu thấp, cần xem lại giá, khung giờ pickup hoặc chất lượng listing.", trend: "+3,1 điểm", tone: "green", icon: ReceiptText },
    { label: "Tỷ lệ phí nền tảng", value: "9,0%", helper: "Phí nền tảng / doanh số", description: "Phần trăm doanh số LastBite giữ lại làm doanh thu phí trước khi trừ chi phí khác.", trend: "+0,4 điểm", tone: "amber", icon: ReceiptText },
    { label: "Túi/cửa hàng/ngày", value: "7,4", helper: "Sản lượng trung bình mỗi cửa hàng", description: "Số túi bán trung bình trên mỗi cửa hàng hoạt động trong một ngày.", trend: "+0,8", tone: "violet", icon: Store },
    { label: "Khách mới / khách cũ", value: "42/58", helper: "Cơ cấu khách mua hàng", description: "So sánh tỷ trọng khách mua lần đầu và khách quay lại trong kỳ.", trend: "+6% khách cũ", tone: "slate", icon: Users },
  ],
  sales: [
    { label: "Tổng doanh số", value: "428,6 triệu", helper: "Tổng tiền giao dịch", description: "Tổng giá trị đơn hàng phát sinh trong kỳ đang chọn.", trend: "+12,4%", tone: "green", icon: CircleDollarSign },
    { label: "Doanh thu ròng", value: "30,1 triệu", helper: "Sau phí, hoàn tiền, khuyến mãi", description: "Doanh thu thực nhận ước tính của nền tảng sau khi trừ hoàn tiền và phần khuyến mãi do nền tảng chịu.", trend: "+8,6%", tone: "green", icon: Wallet },
    { label: "Tỷ lệ phí nền tảng", value: "9,0%", helper: "Phí nền tảng / doanh số", description: "Phần trăm doanh số chuyển thành phí nền tảng.", trend: "+0,4 điểm", tone: "amber", icon: ReceiptText },
    { label: "Tỷ lệ bán hết", value: "84,7%", helper: "Túi đã bán / túi đã đăng", description: "Đo lượng túi được bán so với lượng túi đối tác đăng bán.", trend: "+3,1 điểm", tone: "blue", icon: ReceiptText },
  ],
  users: [
    { label: "Người dùng hoạt động", value: "42.860", helper: "Có phiên truy cập hoặc đơn hàng", trend: "+11,8%", tone: "green", icon: Users },
    { label: "Người dùng mới", value: "8.420", helper: "So với 6.980 kỳ trước", trend: "+20,6%", tone: "blue", icon: Activity },
    { label: "Khách quay lại", value: "58,4%", helper: "Tỷ lệ khách mua lại", trend: "+5,2 điểm", tone: "green", icon: RefreshCcw },
    { label: "Khách rời bỏ", value: "3.184", helper: "Không mua trong 30 ngày", trend: "+7,1%", down: true, tone: "red", icon: ShieldAlert },
    { label: "Đơn / người dùng", value: "2,7", helper: "Trung bình theo tháng", trend: "+0,3", tone: "violet", icon: ReceiptText },
    { label: "Giá trị vòng đời / chi phí", value: "3,4x", helper: "Ước tính toàn kênh", trend: "+0,4x", tone: "amber", icon: TrendingUp },
  ],
  campaigns: [
    { label: "Chiến dịch đang chạy", value: "14", helper: "Đang hoạt động hôm nay", trend: "+3", tone: "blue", icon: Megaphone },
    { label: "Chi phí chiến dịch", value: "188 triệu", helper: "Nền tảng + đối tác", trend: "+18,4%", down: true, tone: "amber", icon: Wallet },
    { label: "Doanh số tăng thêm", value: "308 triệu", helper: "So với mốc 7 ngày trước", trend: "+24,1%", tone: "green", icon: TrendingUp },
    { label: "Hiệu suất đầu tư", value: "164%", helper: "Doanh số tăng thêm / chi phí", trend: "+12 điểm", tone: "green", icon: CircleDollarSign },
    { label: "Voucher đã dùng", value: "6.284", helper: "Mã đã sử dụng", trend: "+16,9%", tone: "violet", icon: Check },
    { label: "Chi phí / lượt dùng", value: "29.900đ", helper: "Chi phí / mã đã dùng", trend: "-2.400đ", tone: "green", icon: ReceiptText },
  ],
  finance: [
    { label: "Tổng doanh số", value: "428,6 triệu", helper: "Trước hoàn tiền / khuyến mãi", trend: "+12,4%", tone: "green", icon: CircleDollarSign },
    { label: "Hoàn tiền", value: "7,8 triệu", helper: "Khoản hoàn đã duyệt", trend: "+4,4%", down: true, tone: "red", icon: RefreshCcw },
    { label: "Khuyến mãi nền tảng", value: "8,6 triệu", helper: "Voucher do nền tảng chịu", trend: "+10,1%", down: true, tone: "amber", icon: Megaphone },
    { label: "Doanh thu ròng", value: "30,1 triệu", helper: "Sau hoàn tiền và khuyến mãi", trend: "+8,6%", tone: "green", icon: Wallet },
  ],
  merchants: [
    { label: "Tổng đối tác", value: "248", helper: "72,6% đã duyệt", trend: "+14", tone: "green", icon: Building2 },
    { label: "Rủi ro rời bỏ", value: "21", helper: "Không hoạt động hoặc đăng bán kém đều", trend: "+5", down: true, tone: "red", icon: AlertTriangle },
    { label: "Độ đều đăng bán", value: "78,4%", helper: "Ngày có túi / tổng ngày", trend: "+3,6 điểm", tone: "blue", icon: CalendarDays },
    { label: "Cửa hàng bị khóa", value: "3,1%", helper: "Trên tổng cửa hàng", trend: "+0,4 điểm", down: true, tone: "red", icon: AlertTriangle },
  ],
  refunds: [
    { label: "Yêu cầu hoàn tiền", value: "184", helper: "Trong 30 ngày", trend: "+6,7%", down: true, tone: "red", icon: RefreshCcw },
    { label: "Tỷ lệ hoàn tiền", value: "2,16%", helper: "Trên tổng đơn", trend: "+0,3 điểm", down: true, tone: "amber", icon: PieChart },
    { label: "Xử lý dưới 24h", value: "82,4%", helper: "Phân bổ thời gian xử lý", trend: "+6,2 điểm", tone: "green", icon: Clock3 },
    { label: "Tỷ lệ tranh chấp", value: "6,8%", helper: "Hoàn tiền bị đối tác phản hồi", trend: "-1,1 điểm", tone: "green", icon: ShieldAlert },
  ],
  impact: [
    { label: "Bữa ăn đã cứu", value: "128.420", helper: "Tương đương 38,5 tấn thực phẩm", trend: "+21,6%", tone: "green", icon: Utensils },
    { label: "CO2 đã giảm", value: "321 tấn", helper: "2,5 kg CO2e / bữa ăn", trend: "+18,4%", tone: "green", icon: Leaf },
    { label: "Chuyến bay HN-HCM", value: "1.284", helper: "CO2e tương đương", trend: "+18,4%", tone: "blue", icon: TrendingUp },
    { label: "Giảm lãng phí thực phẩm", value: "84,7%", helper: "Túi bán / lượng chuẩn bị ước tính", trend: "+3,1 điểm", tone: "amber", icon: PiggyBank },
  ],
  notifications: [
    { label: "Thông báo đã gửi", value: "48.010", helper: "Trong 30 ngày", trend: "+13,2%", tone: "blue", icon: Send },
    { label: "Tỷ lệ mở", value: "34,7%", helper: "Bình quân có trọng số", trend: "+4,1 điểm", tone: "green", icon: Bell },
    { label: "Mở rồi mua", value: "8,4%", helper: "Tỷ lệ click dẫn tới đơn", trend: "+1,6 điểm", tone: "green", icon: MousePointerClick },
    { label: "Tỷ lệ tắt nhận", value: "0,72%", helper: "Sau khi nhận thông báo", trend: "-0,2 điểm", tone: "green", icon: Flag },
  ],
  funnel: [],
  export: [],
};

function number(value: number) {
  return new Intl.NumberFormat("vi-VN").format(value);
}

function max(items: { value: number }[]) {
  return Math.max(...items.map((item) => item.value), 1);
}

function formatChartValue(value: number, unit: ChartUnit = "number") {
  const formatted = value.toLocaleString("vi-VN", { maximumFractionDigits: 1 });

  if (unit === "million") {
    return `${formatted}tr`;
  }

  if (unit === "percent") {
    return `${formatted}%`;
  }

  return formatted;
}

function niceStep(rawStep: number) {
  const power = 10 ** Math.floor(Math.log10(rawStep || 1));
  const normalized = rawStep / power;

  if (normalized <= 1) {
    return power;
  }

  if (normalized <= 2) {
    return 2 * power;
  }

  if (normalized <= 5) {
    return 5 * power;
  }

  return 10 * power;
}

function chartTicks(values: number[], count = 6) {
  const high = Math.max(...values, 1);
  const low = Math.min(...values);
  const anchorZero = low >= 0 && low / high < 0.15;
  const scaleLow = anchorZero ? 0 : low;
  const step = niceStep((high - scaleLow || high || 1) / Math.max(count - 1, 1));
  const start = Math.floor(scaleLow / step) * step;
  const end = Math.ceil(high / step) * step;
  const ticks: number[] = [];

  for (let value = start; value <= end + step / 2; value += step) {
    ticks.push(Number(value.toFixed(4)));
  }

  return ticks;
}

function xTickIndexes(length: number) {
  if (length <= 8) {
    return Array.from({ length }, (_, index) => index);
  }

  return Array.from(new Set([0, Math.round((length - 1) * 0.25), Math.round((length - 1) * 0.5), Math.round((length - 1) * 0.75), length - 1]));
}

function normalizeRange(range?: string): RangeKey {
  return range === "today" || range === "7d" || range === "quarter" ? range : "30d";
}

function gmvSeries(range: RangeKey) {
  if (range === "today") return hourlyGmv;
  if (range === "7d") return weekGmv;
  if (range === "quarter") return quarterGmv;
  return dailyGmv;
}

function gmvSubtitle(range: RangeKey) {
  if (range === "today") return "Doanh số theo từng giờ trong hôm nay, so với cùng khung giờ hôm qua";
  if (range === "7d") return "Doanh số từng ngày trong 7 ngày gần nhất, so với 7 ngày trước";
  if (range === "quarter") return "Doanh số theo tháng trong quý này, so với quý trước";
  return "Doanh số hằng ngày trong 30 ngày, có so sánh kỳ trước";
}

function previousRangeLabel(range: RangeKey) {
  if (range === "today") return "Hôm qua";
  if (range === "7d") return "7 ngày trước";
  if (range === "quarter") return "Quý trước";
  return "Kỳ trước";
}

function currentRangeLabel(range: RangeKey) {
  if (range === "today") return "Hôm nay";
  if (range === "7d") return "7 ngày gần nhất";
  if (range === "quarter") return "Quý này";
  return "30 ngày hiện tại";
}

export function AdminAnalytics({ view = "overview", range: rawRange = "30d" }: { view?: View; range?: RangeKey }) {
  const copy = meta[view];
  const range = normalizeRange(rawRange);
  const metricColumns = view === "overview" || view === "users" || view === "campaigns" ? "xl:grid-cols-6" : "xl:grid-cols-4";

  return (
    <div className="space-y-5 text-[#171815]">
      <section className="rounded-xl border border-[#e1e0d8] bg-white px-5 py-4 shadow-sm shadow-[#1A5C3A]/5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A5C3A]">
              <BarChart3 className="size-4" />
              LastBite BI Dashboard
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#171815]">{copy.title}</h1>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-[#687063]">{copy.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DateRange view={view} range={range} />
            <Link
              href="/admin/analytics/export"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#1A5C3A] px-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#154b30]"
            >
              <Download className="size-4" />
              Xuất báo cáo
            </Link>
          </div>
        </div>
        <nav className="mt-4 flex gap-2 overflow-x-auto border-t border-[#f0efe8] pt-4">
          {nav.map((item) => (
            <Link
              key={item.view}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                view === item.view ? "bg-[#1A5C3A] text-white" : "text-[#687063] hover:bg-[#f0efe8] hover:text-[#171815]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </section>

      {metrics[view].length > 0 && <MetricGrid metrics={metrics[view]} columns={metricColumns} compact={view === "overview" || view === "users" || view === "campaigns"} />}
      {view === "overview" && <Overview range={range} />}
      {view === "sales" && <Sales range={range} />}
      {view === "users" && <UserAnalytics />}
      {view === "campaigns" && <Campaigns />}
      {view === "finance" && <Finance />}
      {view === "funnel" && <Funnel />}
      {view === "merchants" && <Merchants />}
      {view === "refunds" && <Refunds />}
      {view === "impact" && <Impact />}
      {view === "notifications" && <Notifications />}
      {view === "export" && <ExportBuilder />}
    </div>
  );
}

function DateRange({ view, range }: { view: View; range: RangeKey }) {
  const items: { label: string; value: RangeKey }[] = [
    { label: "Hôm nay", value: "today" },
    { label: "7 ngày", value: "7d" },
    { label: "30 ngày", value: "30d" },
    { label: "Quý này", value: "quarter" },
  ];
  const baseHref = nav.find((item) => item.view === view)?.href ?? "/admin/analytics";

  return (
    <div className="flex h-9 items-center gap-1 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] p-1 text-xs font-medium text-[#687063]">
      {items.map((item) => (
        <Link
          key={item.value}
          href={`${baseHref}?range=${item.value}`}
          className={cn("inline-flex h-7 items-center rounded-md px-2 transition-colors hover:bg-white hover:text-[#171815]", range === item.value && "bg-white text-[#171815] shadow-sm")}
        >
          {item.label}
        </Link>
      ))}
      <button className="inline-flex h-7 items-center gap-1 rounded-md px-2 transition-colors hover:bg-white hover:text-[#171815]">
        Tùy chỉnh
        <CalendarDays className="size-3.5" />
      </button>
    </div>
  );
}

function FilterBar({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#e1e0d8] bg-white p-3">
      <span className="inline-flex items-center gap-2 px-1 text-sm font-semibold text-[#171815]">
        <Filter className="size-4 text-[#1A5C3A]" />
        Bộ lọc
      </span>
      {items.map((item) => (
        <button key={item} className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm font-medium text-[#687063] transition-colors hover:border-[#1A5C3A]/30 hover:text-[#171815]">
          {item}
          <ChevronDown className="size-4" />
        </button>
      ))}
    </div>
  );
}

function Overview({ range }: { range: RangeKey }) {
  const chartData = gmvSeries(range);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <LinePanel title={range === "today" ? "Doanh số theo giờ" : "Doanh số theo thời gian"} subtitle={gmvSubtitle(range)} data={chartData} compare unit="million" currentLabel={currentRangeLabel(range)} previousLabel={previousRangeLabel(range)} fillHeight />
        <VerticalBars title="Đơn hàng theo nhóm cửa hàng" subtitle="Số đơn, tỷ trọng và giá trị đơn trung bình theo từng nhóm" data={categoryOrders} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <HorizontalBars title="Top cửa hàng theo doanh số" subtitle="Doanh số theo cửa hàng, đơn vị triệu đồng" data={topStores} suffix=" triệu" />
        <DataTable title="Top quận theo số đơn" icon={MapPinned} columns={["district", "orders", "share", "aov", "growth"]} labels={{ district: "Khu vực", orders: "Đơn", share: "Tỷ trọng", aov: "Giá trị đơn TB", growth: "Tăng" }} rows={districtRows} />
      </div>
    </div>
  );
}

function Sales({ range }: { range: RangeKey }) {
  const chartData = gmvSeries(range);

  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Nhóm cửa hàng", "Quận/Huyện", "Đối tác"]} />
      <LinePanel title={range === "today" ? "Doanh số theo giờ" : "Doanh số theo thời gian"} subtitle={gmvSubtitle(range)} data={chartData} compare unit="million" currentLabel={currentRangeLabel(range)} previousLabel={previousRangeLabel(range)} />
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <StackedMode />
        <RevenueBreakdown />
      </div>
      <DataTable
        title="Chi tiết doanh số theo đối tác"
        icon={Table2}
        columns={["merchant", "orders", "gmv", "share", "sellThrough", "aov", "change"]}
        labels={{ merchant: "Đối tác", orders: "Đơn", gmv: "Doanh số", share: "Tỷ trọng", sellThrough: "Tỷ lệ bán hết", aov: "Giá trị đơn TB", change: "Thay đổi" }}
        rows={merchantRows}
      />
    </div>
  );
}

function UserAnalytics() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Kênh thu hút", "Nhóm khách", "Thành phố"]} />
      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <CohortHeatmap />
        <LifecycleStack />
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Donut
          title="Kênh thu hút khách"
          data={[
            { label: "Tự nhiên", value: 38, color: brand },
            { label: "Giới thiệu", value: 18, color: blue },
            { label: "Mã khuyến mãi", value: 24, color: warning },
            { label: "Thông báo đẩy", value: 14, color: violet },
            { label: "Khác", value: 6, color: "#64748B" },
          ]}
        />
        <AlertList
          title="Tín hiệu rời bỏ cần xử lý"
          items={[
            { label: "Khách có nguy cơ rời bỏ tăng 12,4% theo tháng", helper: "Kích hoạt voucher kéo khách quay lại cho nhóm không mua 14 ngày.", tone: "red" },
            { label: "Giữ chân D30 của nhóm T04 giảm còn 30%", helper: "Kiểm tra chất lượng đơn đầu tiên và trải nghiệm nhận hàng.", tone: "amber" },
            { label: "Khách từ giới thiệu có hiệu quả 4,8x", helper: "Nên tăng ngân sách giới thiệu ở quận 1 và Bình Thạnh.", tone: "green" },
          ]}
        />
      </div>
    </div>
  );
}

function Campaigns() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Nền tảng/Đối tác", "Trạng thái", "Loại chiến dịch"]} />
      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <LinePanel title="Doanh số tăng thêm theo chiến dịch" subtitle="Mốc so sánh là doanh số trung bình 7 ngày trước chiến dịch" data={[{ label: "T1", value: 42, previous: 31 }, { label: "T2", value: 58, previous: 38 }, { label: "T3", value: 71, previous: 43 }, { label: "T4", value: 84, previous: 51 }]} compare unit="million" currentLabel="Doanh số tăng thêm" previousLabel="Mốc so sánh" />
        <Donut
          title="Nguồn ngân sách chiến dịch"
          data={[
            { label: "Nền tảng", value: 62, color: brand },
            { label: "Đối tác", value: 31, color: blue },
            { label: "Đồng tài trợ", value: 7, color: warning },
          ]}
        />
      </div>
      <DataTable title="Hiệu quả chiến dịch" icon={Megaphone} columns={["campaign", "type", "budget", "spend", "orders", "gmv", "roi"]} labels={{ campaign: "Chiến dịch", type: "Loại", budget: "Ngân sách", spend: "Đã chi", orders: "Đơn", gmv: "Doanh số", roi: "Hiệu suất" }} rows={campaignRows} />
    </div>
  );
}

function Finance() {
  return (
    <div className="space-y-5">
      <FilterBar items={["Tháng này", "Đối tác", "Trạng thái thanh toán", "Loại phí"]} />
      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Waterfall />
        <VerticalBars title="Cơ cấu doanh thu" subtitle="Phí giao dịch / gói thành viên / phí chiến dịch" data={[{ label: "Phí giao dịch", value: 26.4, color: brand }, { label: "Gói thành viên", value: 5.2, color: blue }, { label: "Phí chiến dịch", value: 4.6, color: warning }, { label: "Khác", value: 1.1, color: "#64748B" }]} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <HorizontalBars title="Lịch thanh toán" subtitle="Theo trạng thái thanh toán" data={[{ label: "Chờ thanh toán kỳ này", value: 186.4 }, { label: "Đang xử lý", value: 92.1 }, { label: "Đã thanh toán", value: 244.8 }, { label: "Đang giữ", value: 30.1 }]} suffix=" triệu" />
        <DataTable title="Chi tiết thanh toán đối tác" icon={Wallet} columns={["merchant", "gmv", "takeRate", "due", "status"]} labels={{ merchant: "Đối tác", gmv: "Doanh số", takeRate: "Tỷ lệ phí", due: "Cần thanh toán", status: "Trạng thái" }} rows={payoutRows} />
      </div>
    </div>
  );
}

function Funnel() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Chế độ giá", "Khung giờ nhận"]} />
      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <FunnelPanel title="Phễu đơn hàng" stages={orderFunnel} />
        <SplitStat title="Tín hiệu nhu cầu" stats={[["Thời gian tới khi mua", "46 phút"], ["Mua lại cùng cửa hàng", "21,8%"], ["Rời trước thanh toán", "17,2%"]]} />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <HorizontalBars title="Hủy đơn theo bên chịu trách nhiệm" subtitle="Tách theo đối tác, khách hàng và nền tảng" data={[{ label: "Đối tác đóng cửa", value: 42 }, { label: "Khách hủy", value: 31 }, { label: "Hết túi trước giờ nhận", value: 18 }, { label: "Thanh toán lỗi", value: 9 }]} suffix="%" tone="red" />
        <LinePanel title="Chi phí khách không đến nhận" subtitle="Ước tính doanh số mất đi, đơn vị triệu đồng" data={[{ label: "T1", value: 4.1 }, { label: "T2", value: 4.8 }, { label: "T3", value: 5.4 }, { label: "T4", value: 4.9 }, { label: "T5", value: 5.8 }, { label: "T6", value: 5.2 }]} unit="million" />
      </div>
    </div>
  );
}

function Merchants() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Loại hình kinh doanh", "Cờ rủi ro"]} />
      <div className="grid gap-5 xl:grid-cols-2">
        <FunnelPanel title="Phễu duyệt đối tác" stages={onboardingFunnel} compact />
        <AlertList
          title="Rủi ro đối tác rời bỏ"
          items={[
            { label: "FreshMart Bình Thạnh", helper: "Độ đều đăng bán 63%, tỷ lệ hoàn tiền 5,8%.", tone: "red" },
            { label: "Nhà Hàng Phở Hà Nội", helper: "Hoàn tất đơn 87,5%, đánh giá 3,1, đang bị khóa.", tone: "red" },
            { label: "GS25 Nguyễn Trãi", helper: "Hồ sơ nháp quá 8 ngày, chưa hoàn tất xác minh.", tone: "amber" },
          ]}
        />
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <HorizontalBars title="Mật độ cửa hàng theo quận" subtitle="TP.HCM, số cửa hàng đang hoạt động" data={[{ label: "Quận 1", value: 74 }, { label: "Bình Thạnh", value: 46 }, { label: "Quận 3", value: 38 }, { label: "Thủ Đức", value: 31 }, { label: "Quận 5", value: 29 }]} suffix=" cửa hàng" />
        <Scatter />
      </div>
      <DataTable title="Xếp hạng độ ổn định cửa hàng" icon={Activity} columns={["store", "fulfillment", "rating", "consistency", "late", "sellThrough", "status"]} labels={{ store: "Cửa hàng", fulfillment: "Hoàn tất đơn", rating: "Đánh giá", consistency: "Độ đều đăng bán", late: "Đăng trễ", sellThrough: "Tỷ lệ bán hết", status: "Cờ" }} rows={reliabilityRows} />
    </div>
  );
}

function Refunds() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Trạng thái", "Đối tác", "Bên chịu trách nhiệm"]} />
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <LinePanel title="Yêu cầu hoàn tiền theo ngày" subtitle="Số yêu cầu và xu hướng xử lý" data={dailyRefundRequests} currentLabel="Yêu cầu hoàn tiền" />
        <Donut title="Bên chịu hoàn tiền" data={[{ label: "Đối tác", value: 58, color: danger }, { label: "Nền tảng", value: 29, color: warning }, { label: "Khách hàng", value: 13, color: blue }]} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <AlertList
          title="Dấu hiệu gian lận"
          items={[
            { label: "12 khách có từ 3 lần hoàn tiền trở lên", helper: "Ưu tiên kiểm tra trước khi tự động duyệt hoàn tiền tiếp theo.", tone: "red" },
            { label: "Tỷ lệ hoàn tiền Phở Hà Nội tăng 2,1 điểm", helper: "Tín hiệu sớm cần kiểm tra vận hành nhận hàng.", tone: "amber" },
            { label: "82,4% refund xử lý dưới 24h", helper: "Đạt SLA hiện tại, tiếp tục giữ threshold 24h.", tone: "green" },
          ]}
        />
        <DataTable title="Nhật ký hoàn tiền" icon={RefreshCcw} columns={["order", "merchant", "amount", "reason", "liability", "status", "time"]} labels={{ order: "Mã đơn", merchant: "Đối tác", amount: "Số tiền", reason: "Lý do", liability: "Bên chịu", status: "Trạng thái", time: "Thời gian" }} rows={refundRows} />
      </div>
    </div>
  );
}

function Impact() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Nhóm cửa hàng", "Khu vực"]} />
      <LinePanel title="Tác động tích lũy theo thời gian" subtitle="Số bữa ăn đã cứu, cộng dồn theo tháng" data={[{ label: "T1", value: 42 }, { label: "T2", value: 57 }, { label: "T3", value: 71 }, { label: "T4", value: 88 }, { label: "T5", value: 106 }, { label: "T6", value: 128 }]} />
      <div className="grid gap-5 xl:grid-cols-2">
        <VerticalBars title="Tác động theo nhóm cửa hàng" subtitle="Bữa ăn đã cứu theo từng nhóm" data={[{ label: "Tiệm bánh", value: 38400, color: brand }, { label: "Nhà hàng", value: 32600, color: blue }, { label: "Quán cà phê", value: 24400, color: warning }, { label: "Tạp hóa", value: 21800, color: violet }, { label: "Cửa hàng tiện lợi", value: 11220, color: "#64748B" }]} />
        <HorizontalBars title="Bảng xếp hạng tác động đối tác" subtitle="Đối tác cứu nhiều bữa ăn nhất" data={[{ label: "Tiệm Bánh Hạnh Phúc", value: 18400 }, { label: "Cơm Tấm Bụi", value: 15600 }, { label: "The Coffee House", value: 12200 }, { label: "FreshMart", value: 9800 }, { label: "GS25 Nguyễn Trãi", value: 7200 }]} suffix=" bữa" />
      </div>
    </div>
  );
}

function Notifications() {
  return (
    <div className="space-y-5">
      <FilterBar items={["30 ngày", "Nhóm khách", "Kênh gửi", "Chiến dịch"]} />
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <LinePanel title="Tỷ lệ mở và chuyển đổi" subtitle="Tỷ lệ mở thông báo theo tuần" data={[{ label: "T1", value: 29, previous: 6.8 }, { label: "T2", value: 33, previous: 7.4 }, { label: "T3", value: 36, previous: 8.2 }, { label: "T4", value: 38, previous: 8.9 }]} compare unit="percent" currentLabel="Tỷ lệ mở" previousLabel="Tỷ lệ mua" />
        <Heatmap title="Khung giờ gửi tốt nhất" subtitle="Tỷ lệ mở theo giờ và theo ngày" />
      </div>
      <DataTable title="Hiệu quả theo nhóm khách" icon={Bell} columns={["segment", "sent", "open", "conversion", "optOut"]} labels={{ segment: "Nhóm khách", sent: "Đã gửi", open: "Tỷ lệ mở", conversion: "Tỷ lệ mua", optOut: "Tắt nhận" }} rows={notificationRows} />
    </div>
  );
}

function ExportBuilder() {
  const fields = ["Mã đơn", "Đối tác", "Cửa hàng", "Doanh số", "Tỷ lệ phí", "Doanh thu ròng", "Bên chịu hoàn tiền", "Nhóm khách", "Hiệu suất chiến dịch", "Ngày tạo"];
  const saved = [
    { name: "Đối soát doanh thu cho tài chính", type: "Excel", date: "Thứ hai hằng tuần" },
    { name: "Giữ chân khách theo nhóm", type: "CSV", date: "Mỗi ngày 08:00" },
    { name: "Tóm tắt tác động ESG", type: "PDF", date: "Cuối tháng" },
  ];
  return (
    <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-xl border border-[#e1e0d8] bg-white p-5">
        <div className="flex items-center gap-2">
          <FileDown className="size-5 text-[#1A5C3A]" />
          <h2 className="text-base font-semibold">Thiết lập báo cáo</h2>
        </div>
        <div className="mt-5 space-y-4">
          <SelectLike label="Loại báo cáo" value="Financial analytics" />
          <SelectLike label="Khoảng thời gian" value="30 ngày gần nhất" icon={CalendarDays} />
          <div>
            <p className="mb-2 text-sm font-semibold text-[#171815]">Trường dữ liệu cần xuất</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {fields.map((field, index) => (
                <label key={field} className="flex items-center gap-2 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 py-2 text-sm text-[#687063]">
                  <span className={cn("flex size-4 items-center justify-center rounded border", index < 7 ? "border-[#1A5C3A] bg-[#1A5C3A] text-white" : "border-[#c9c8bf] bg-white")}>{index < 7 && <Check className="size-3" />}</span>
                  {field}
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-[#171815]">Định dạng file</p>
            <div className="grid grid-cols-3 gap-2">
              {["CSV", "PDF", "Excel"].map((format) => (
                <button key={format} className={cn("rounded-lg border px-3 py-2 text-sm font-semibold", format === "Excel" ? "border-[#1A5C3A] bg-[#1A5C3A] text-white" : "border-[#e1e0d8] bg-[#FAFAF8] text-[#687063]")}>
                  {format}
                </button>
              ))}
            </div>
          </div>
          <button className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#1A5C3A] text-sm font-semibold text-white transition-colors hover:bg-[#154b30]">
            <Download className="size-4" />
            Tải xuống báo cáo
          </button>
        </div>
      </section>
      <div className="space-y-5">
      <DataTable title="Xem trước dữ liệu xuất" icon={Table2} columns={["merchant", "gmv", "takeRate", "due", "status"]} labels={{ merchant: "Đối tác", gmv: "Doanh số", takeRate: "Tỷ lệ phí", due: "Cần thanh toán", status: "Trạng thái" }} rows={payoutRows} />
        <section className="rounded-xl border border-[#e1e0d8] bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold">Báo cáo đã lưu</h2>
            <button className="rounded-lg border border-[#e1e0d8] px-3 py-2 text-sm font-semibold text-[#1A5C3A] transition-colors hover:bg-[#f0efe8]">+ Lên lịch</button>
          </div>
          <div className="mt-4 divide-y divide-[#f0efe8]">
            {saved.map((report) => (
              <div key={report.name} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-[#171815]">{report.name}</p>
                  <p className="mt-1 text-xs text-[#687063]">
                    {report.type} - {report.date}
                  </p>
                </div>
                <button className="rounded-lg p-2 text-[#687063] transition-colors hover:bg-[#f0efe8] hover:text-[#1A5C3A]" title="Tải xuống">
                  <Download className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SelectLike({ label, value, icon: Icon = ChevronDown }: { label: string; value: string; icon?: ComponentType<{ className?: string }> }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#171815]">{label}</span>
      <button className="flex h-10 w-full items-center justify-between rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm font-medium text-[#687063]">
        {value}
        <Icon className="size-4" />
      </button>
    </label>
  );
}

function MetricGrid({ metrics, columns, compact }: { metrics: Metric[]; columns: string; compact?: boolean }) {
  return <div className={cn("grid gap-3 sm:grid-cols-2", columns)}>{metrics.map((metric) => <MetricCard key={metric.label} metric={metric} compact={compact} />)}</div>;
}

function MetricCard({ metric, compact }: { metric: Metric; compact?: boolean }) {
  const Icon = metric.icon;
  const TrendIcon = metric.down ? ArrowDownRight : ArrowUpRight;
  const tone = {
    green: "bg-[#eef8f1] text-[#1A5C3A] border-[#cce8d5]",
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    red: "bg-red-50 text-red-700 border-red-100",
    slate: "bg-slate-50 text-slate-700 border-slate-100",
  }[metric.tone];
  return (
    <section className="rounded-xl border border-[#e1e0d8] bg-white p-4 shadow-sm shadow-[#1A5C3A]/5" title={metric.description ?? metric.helper}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-xs font-semibold text-[#687063]">
            {metric.label}
            {metric.description && <Info className="size-3 text-[#9ca396]" />}
          </p>
          <p className={cn("mt-2 font-mono font-semibold tracking-tight text-[#171815]", compact ? "text-2xl" : "text-3xl")}>{metric.value}</p>
          <p className="mt-1 text-xs text-[#687063]">{metric.helper}</p>
        </div>
        <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg border", tone)}>
          <Icon className="size-5" />
        </div>
      </div>
      {metric.trend && (
        <div className={cn("mt-4 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold", metric.down ? "bg-red-50 text-red-700" : "bg-[#eef8f1] text-[#1A5C3A]")}>
          <TrendIcon className="size-3.5" />
          {metric.trend} so với kỳ trước
        </div>
      )}
    </section>
  );
}

function Panel({ title, subtitle, icon: Icon = LineChart, children }: { title: string; subtitle?: string; icon?: ComponentType<{ className?: string }>; children: ReactNode }) {
  return (
    <section className="flex h-full flex-col rounded-xl border border-[#e1e0d8] bg-white p-5 shadow-sm shadow-[#1A5C3A]/5">
      <div className="mb-4 shrink-0 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Icon className="size-4 text-[#1A5C3A]" />
            <h2 className="text-base font-semibold text-[#171815]">{title}</h2>
          </div>
          {subtitle && <p className="mt-1 text-sm text-[#687063]">{subtitle}</p>}
        </div>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}

function LinePanel({
  title,
  subtitle,
  data,
  compare,
  unit = "number",
  currentLabel = "Kỳ hiện tại",
  previousLabel = "Kỳ trước",
  fillHeight = false,
}: {
  title: string;
  subtitle: string;
  data: Point[];
  compare?: boolean;
  unit?: ChartUnit;
  currentLabel?: string;
  previousLabel?: string;
  fillHeight?: boolean;
}) {
  const width = 760;
  const height = 270;
  const plot = { left: 54, right: 16, top: 18, bottom: 36 };
  const values = data.flatMap((item) => (compare ? [item.value, item.previous ?? item.value] : [item.value]));
  const ticks = chartTicks(values);
  const minTick = ticks[0] ?? 0;
  const maxTick = ticks.at(-1) ?? 1;
  const innerWidth = width - plot.left - plot.right;
  const innerHeight = height - plot.top - plot.bottom;
  const fallbackPoint: Point = { label: "-", value: 0 };
  const latest = data.at(-1) ?? fallbackPoint;
  const xFor = (index: number) => plot.left + (index / Math.max(data.length - 1, 1)) * innerWidth;
  const yFor = (value: number) => plot.top + (1 - (value - minTick) / Math.max(maxTick - minTick, 1)) * innerHeight;
  const currentPoints = data.map((item, index) => `${xFor(index)},${yFor(item.value)}`).join(" ");
  const previousPoints = data.map((item, index) => `${xFor(index)},${yFor(item.previous ?? item.value)}`).join(" ");
  const visibleXIndexes = xTickIndexes(data.length);
  return (
    <Panel title={title} subtitle={subtitle} icon={LineChart}>
      <div className={cn("flex min-h-0 flex-col", fillHeight && "h-full")}>
      <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3 text-xs font-medium text-[#687063]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-7 rounded-full bg-[#1A5C3A]" />
            {currentLabel}
          </span>
          {compare && (
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-7 rounded-full border-t-2 border-dashed border-[#8da0b8]" />
              {previousLabel}
            </span>
          )}
        </div>
        <span className="font-mono text-[11px] text-[#687063]">{data.length} điểm dữ liệu</span>
      </div>
      <div className={cn("rounded-lg border border-[#f0efe8] bg-[#FAFAF8] px-1 py-2", fillHeight ? "min-h-[230px] flex-1" : "h-[260px]")}>
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="h-full w-full overflow-visible" role="img" aria-label={title}>
          <desc>{subtitle}</desc>
          {ticks.map((tick) => {
            const y = yFor(tick);
            return (
              <g key={tick}>
                <line x1={plot.left} x2={width - plot.right} y1={y} y2={y} stroke="#e3e6df" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <text x={plot.left - 7} y={y + 4} textAnchor="end" className="fill-[#687063] text-[11px] font-medium">
                  {formatChartValue(tick, unit)}
                </text>
              </g>
            );
          })}
          <line x1={plot.left} x2={plot.left} y1={plot.top} y2={height - plot.bottom} stroke="#cfd8cc" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <line x1={plot.left} x2={width - plot.right} y1={height - plot.bottom} y2={height - plot.bottom} stroke="#cfd8cc" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          {visibleXIndexes.map((index) => {
            const x = xFor(index);
            return (
              <g key={data[index]?.label}>
                <line x1={x} x2={x} y1={plot.top} y2={height - plot.bottom} stroke="#edf0ea" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <line x1={x} x2={x} y1={height - plot.bottom} y2={height - plot.bottom + 5} stroke="#cfd8cc" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <text x={x} y={height - 11} textAnchor="middle" className="fill-[#687063] text-[11px] font-medium">
                  {data[index]?.label}
                </text>
              </g>
            );
          })}
          {compare && <polyline points={previousPoints} fill="none" stroke="#8da0b8" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
          <polyline points={currentPoints} fill="none" stroke="#1A5C3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          {data.map((item, index) => {
            const previous = item.previous ?? item.value;
            const x = xFor(index);
            const y = yFor(item.value);
            const tipWidth = 176;
            const tipHeight = compare ? 78 : 58;
            const tipX = Math.min(Math.max(x - tipWidth / 2, plot.left), width - plot.right - tipWidth);
            const tipY = y > tipHeight + 26 ? y - tipHeight - 14 : y + 14;
            const change = item.value - previous;
            const tooltip = `${item.label} - ${currentLabel}: ${formatChartValue(item.value, unit)}${compare ? ` | ${previousLabel}: ${formatChartValue(previous, unit)}` : ""}`;

            return (
              <g key={item.label} className="chart-point outline-none" tabIndex={0}>
                <line x1={x} x2={x} y1={plot.top} y2={height - plot.bottom} stroke="#1A5C3A" strokeWidth="1" opacity="0" className="chart-guide" vectorEffect="non-scaling-stroke" />
                <circle cx={x} cy={y} r="12" fill="transparent" pointerEvents="all" className="cursor-crosshair" />
                <circle cx={x} cy={y} r={data.length > 12 ? 3.5 : 5} fill="#1A5C3A" stroke="white" strokeWidth="2.5">
                  <title>{tooltip}</title>
                </circle>
                <g className="chart-tooltip pointer-events-none">
                  <rect x={tipX} y={tipY} width={tipWidth} height={tipHeight} rx="8" fill="white" stroke="#d9ded6" strokeWidth="1" />
                  <text x={tipX + 10} y={tipY + 18} className="fill-[#171815] text-[12px] font-semibold">{item.label}</text>
                  <text x={tipX + 10} y={tipY + 38} className="fill-[#1A5C3A] text-[11px] font-medium">{currentLabel}</text>
                  <text x={tipX + tipWidth - 10} y={tipY + 38} textAnchor="end" className="fill-[#171815] text-[11px] font-semibold">{formatChartValue(item.value, unit)}</text>
                  {compare && (
                    <>
                      <text x={tipX + 10} y={tipY + 56} className="fill-[#687063] text-[11px] font-medium">{previousLabel}</text>
                      <text x={tipX + tipWidth - 10} y={tipY + 56} textAnchor="end" className="fill-[#687063] text-[11px] font-semibold">{formatChartValue(previous, unit)}</text>
                      <text x={tipX + 10} y={tipY + 72} className={cn("text-[11px] font-semibold", change >= 0 ? "fill-[#1A5C3A]" : "fill-red-700")}>
                        {change >= 0 ? "+" : ""}{formatChartValue(change, unit)} so với {previousLabel}
                      </text>
                    </>
                  )}
                </g>
              </g>
            );
          })}
          <text x={Math.min(xFor(data.length - 1) + 8, width - 62)} y={yFor(latest.value) - 8} className="fill-[#1A5C3A] text-[11px] font-semibold">
            {formatChartValue(latest.value, unit)}
          </text>
        </svg>
      </div>
      </div>
    </Panel>
  );
}
function VerticalBars({ title, subtitle, data }: { title: string; subtitle: string; data: Bar[] }) {
  const highest = max(data);
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const leader = data.reduce((best, item) => (item.value > best.value ? item : best), data[0] ?? { label: "-", value: 0 });
  return (
    <Panel title={title} subtitle={subtitle} icon={BarChart3}>
      <div className="flex h-full min-h-0 flex-col">
      <div className="mb-4 grid shrink-0 grid-cols-3 gap-2">
        <div className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] px-3 py-2" title="Tổng số đơn của tất cả nhóm cửa hàng trong kỳ đang xem.">
          <p className="text-[11px] font-semibold text-[#687063]">Tổng đơn</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#171815]">{number(total)}</p>
        </div>
        <div className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] px-3 py-2" title="Nhóm cửa hàng có nhiều đơn nhất trong kỳ đang xem.">
          <p className="text-[11px] font-semibold text-[#687063]">Dẫn đầu</p>
          <p className="mt-1 truncate text-sm font-semibold text-[#1A5C3A]">{leader.label}</p>
        </div>
        <div className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] px-3 py-2" title="Tỷ lệ đơn của nhóm dẫn đầu trên tổng số đơn.">
          <p className="text-[11px] font-semibold text-[#687063]">Tỷ trọng dẫn đầu</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#171815]">{total ? ((leader.value / total) * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) : 0}%</p>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-3 rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3">
        {data.map((item) => (
          <div key={item.label} className="rounded-md bg-white px-3 py-2" title={`${item.label}: ${number(item.value)} đơn, chiếm ${total ? ((item.value / total) * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) : 0}%. ${item.helper ?? ""}`}>
            <div className="mb-1 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#171815]">{item.label}</p>
                {item.helper && <p className="mt-0.5 truncate text-[11px] font-medium text-[#687063]">{item.helper}</p>}
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-semibold text-[#171815]">{number(item.value)}</p>
                <p className="font-mono text-[11px] font-medium text-[#687063]">{total ? ((item.value / total) * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) : 0}%</p>
              </div>
            </div>
            <div className="h-2 rounded-full bg-[#edf0ea]">
              <div
                className="h-2 rounded-full"
                style={{ width: `${Math.max((item.value / highest) * 100, 6)}%`, backgroundColor: item.color ?? brand }}
                title={`${item.label}: ${number(item.value)} đơn, ${total ? ((item.value / total) * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) : 0}%`}
              />
            </div>
          </div>
        ))}
      </div>
      </div>
    </Panel>
  );
}

function HorizontalBars({ title, subtitle, data, suffix = "", tone = "green" }: { title: string; subtitle: string; data: Bar[]; suffix?: string; tone?: "green" | "red" }) {
  const highest = max(data);
  const color = tone === "red" ? danger : brand;
  return (
    <Panel title={title} subtitle={subtitle} icon={BarChart3}>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label}>
            <div className="mb-1 flex items-center justify-between gap-3 text-sm">
              <span className="truncate font-medium text-[#171815]">{item.label}</span>
              <span className="font-mono text-xs font-semibold text-[#687063]">
                {number(item.value)}
                {suffix}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#edf0ea]">
              <div className="h-2 rounded-full" style={{ width: `${Math.max((item.value / highest) * 100, 6)}%`, backgroundColor: item.color ?? color }} />
            </div>
            {item.helper && <p className="mt-1 text-xs text-[#9ca396]">{item.helper}</p>}
          </div>
        ))}
      </div>
    </Panel>
  );
}

function DataTable({ title, icon, columns, labels, rows }: { title: string; icon: ComponentType<{ className?: string }>; columns: string[]; labels: Record<string, string>; rows: Row[] }) {
  const Icon = icon;
  return (
    <section className="overflow-hidden rounded-xl border border-[#e1e0d8] bg-white shadow-sm shadow-[#1A5C3A]/5">
      <div className="flex items-center gap-2 border-b border-[#f0efe8] px-5 py-4">
        <Icon className="size-4 text-[#1A5C3A]" />
        <h2 className="text-base font-semibold text-[#171815]">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAFAF8] text-xs font-semibold text-[#687063]">
            <tr>{columns.map((column) => <th key={column} className="whitespace-nowrap px-5 py-3">{labels[column]}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[#f0efe8]">
            {rows.map((row, index) => (
              <tr key={`${row[columns[0]]}-${index}`} className="transition-colors hover:bg-[#fbfbf7]">
                {columns.map((column) => (
                  <td key={column} className={cn("whitespace-nowrap px-5 py-3 text-[#687063]", column === columns[0] && "font-medium text-[#171815]")}>
                    {row[column]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function FunnelPanel({ title, stages, compact }: { title: string; stages: Stage[]; compact?: boolean }) {
  const highest = max(stages);
  const shades = [brand, "#26714A", "#3C8A60", "#73B487", "#A9D8B6"];
  return (
    <Panel title={title} subtitle="Tỷ lệ chuyển đổi và tỷ lệ rơi ở từng bước" icon={Activity}>
      <div className="space-y-3">
        {stages.map((stage, index) => {
          const width = Math.max((stage.value / highest) * 100, compact ? 30 : 24);
          return (
            <div key={stage.label} className="grid gap-3 rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3 sm:grid-cols-[170px_1fr_150px] sm:items-center">
              <div>
                <p className="text-sm font-semibold text-[#171815]">{stage.label}</p>
                <p className="mt-1 font-mono text-xs text-[#687063]">{number(stage.value)}</p>
              </div>
              <div className="h-8 rounded-lg bg-white p-1">
                <div className="h-full rounded-md" style={{ width: `${width}%`, backgroundColor: shades[index] ?? "#A9D8B6" }} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span className="rounded-md bg-[#eef8f1] px-2 py-1 font-semibold text-[#1A5C3A]">{stage.conversion}</span>
                <span className="rounded-md bg-red-50 px-2 py-1 font-semibold text-red-700">{stage.loss}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function Donut({ title, data }: { title: string; data: { label: string; value: number; color: string }[] }) {
  const segments = data.reduce<{ start: number; end: number; color: string }[]>((items, item) => {
    const start = items.at(-1)?.end ?? 0;
    return [...items, { start, end: start + item.value, color: item.color }];
  }, []);
  const gradient = segments.map((item) => `${item.color} ${item.start}% ${item.end}%`).join(", ");
  return (
    <Panel title={title} subtitle="Phân bổ theo tỷ trọng" icon={PieChart}>
      <div className="grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center">
        <div className="mx-auto flex size-40 items-center justify-center rounded-full" style={{ background: `conic-gradient(${gradient})` }}>
          <div className="flex size-24 items-center justify-center rounded-full bg-white text-center text-sm font-semibold text-[#171815]">100%</div>
        </div>
        <div className="space-y-2">
          {data.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3 rounded-lg bg-[#FAFAF8] px-3 py-2 text-sm">
              <span className="flex items-center gap-2 text-[#687063]">
                <span className="size-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </span>
              <span className="font-mono font-semibold text-[#171815]">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function Heatmap({ title = "Doanh số theo giờ x ngày", subtitle = "Heatmap nhu cầu pickup" }: { title?: string; subtitle?: string }) {
  const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const hours = ["08h", "11h", "14h", "17h", "19h", "21h"];
  const highest = Math.max(...heatmap.flat());
  return (
    <Panel title={title} subtitle={subtitle} icon={Activity}>
      <div className="overflow-x-auto rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3">
        <div className="grid min-w-[520px] grid-cols-[52px_repeat(7,1fr)] gap-1 text-xs">
          <span />
          {days.map((day) => <span key={day} className="text-center font-semibold text-[#687063]">{day}</span>)}
          {heatmap.map((row, rowIndex) => [
            <span key={`${hours[rowIndex]}-label`} className="flex items-center font-semibold text-[#687063]">{hours[rowIndex]}</span>,
            ...row.map((value, colIndex) => (
              <span key={`${rowIndex}-${colIndex}`} className="flex h-9 items-center justify-center rounded-md font-mono font-semibold text-[#17351f]" style={{ backgroundColor: `rgba(26, 92, 58, ${0.12 + (value / highest) * 0.72})` }}>
                {value}
              </span>
            )),
          ])}
        </div>
      </div>
    </Panel>
  );
}

function CohortHeatmap() {
  const columns = ["D1", "D7", "D14", "D30", "D60", "D90"];
  return (
    <Panel title="Cohort retention" subtitle="Hàng = tháng đăng ký, cột = retention theo ngày" icon={Users}>
      <div className="overflow-x-auto rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3">
        <div className="grid min-w-[640px] grid-cols-[82px_repeat(6,1fr)] gap-1 text-xs">
          <span />
          {columns.map((column) => <span key={column} className="text-center font-semibold text-[#687063]">{column}</span>)}
          {cohortRows.map((row) => [
            <span key={`${row.cohort}-label`} className="flex items-center font-semibold text-[#687063]">{row.cohort}</span>,
            ...row.values.map((value, index) => (
              <span key={`${row.cohort}-${columns[index]}`} className="flex h-10 items-center justify-center rounded-md font-mono font-semibold text-[#17351f]" style={{ backgroundColor: value === 0 ? "#edf0ea" : `rgba(26, 92, 58, ${0.12 + (value / 65) * 0.72})` }}>
                {value ? `${value}%` : "-"}
              </span>
            )),
          ])}
        </div>
      </div>
    </Panel>
  );
}

function LifecycleStack() {
  const rows = [
    { label: "New", value: 18, color: blue },
    { label: "Active", value: 54, color: brand },
    { label: "At-risk", value: 19, color: warning },
    { label: "Churned", value: 9, color: danger },
  ];
  return (
    <Panel title="User lifecycle" subtitle="New → Active → At-risk → Churned" icon={Activity}>
      <div className="space-y-4">
        <div className="flex h-10 overflow-hidden rounded-lg bg-[#edf0ea]">
          {rows.map((row) => <div key={row.label} style={{ width: `${row.value}%`, backgroundColor: row.color }} />)}
        </div>
        <div className="space-y-2">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between rounded-lg bg-[#FAFAF8] px-3 py-2 text-sm">
              <span className="flex items-center gap-2 text-[#687063]"><span className="size-2 rounded-full" style={{ backgroundColor: row.color }} />{row.label}</span>
              <span className="font-mono font-semibold text-[#171815]">{row.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function StackedMode() {
  const rows = [
    { label: "Mức giá nhanh", segments: [48, 31, 21], revenue: "19.800đ/túi" },
    { label: "Tự đặt giá", segments: [34, 42, 24], revenue: "17.400đ/túi" },
    { label: "AI gợi ý", segments: [56, 28, 16], revenue: "22.600đ/túi" },
  ];
  const colors = [brand, blue, warning];
  return (
    <Panel title="Doanh số theo chế độ định giá" subtitle="Tỷ lệ chuyển đổi = đặt thành công / bắt đầu đặt túi" icon={BarChart3}>
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold text-[#171815]">{row.label}</span>
              <span className="text-xs text-[#687063]">{row.revenue}</span>
            </div>
            <div className="flex h-7 overflow-hidden rounded-lg bg-[#edf0ea]">{row.segments.map((segment, index) => <div key={`${row.label}-${index}`} style={{ width: `${segment}%`, backgroundColor: colors[index] }} />)}</div>
          </div>
        ))}
        <div className="flex flex-wrap gap-3 text-xs text-[#687063]">{["Doanh số", "Số đơn", "Chuyển đổi"].map((label, index) => <span key={label} className="flex items-center gap-1"><span className="size-2 rounded-full" style={{ backgroundColor: colors[index] }} />{label}</span>)}</div>
        <p className="rounded-lg bg-[#FAFAF8] px-3 py-2 text-xs leading-5 text-[#687063]">AI gợi ý đang tạo 31% doanh số từ chế độ giá, với doanh thu trên mỗi túi cao nhất. Đây là điểm khác biệt nên giữ trong báo cáo cho nhà đầu tư.</p>
      </div>
    </Panel>
  );
}

function RevenueBreakdown() {
  return (
    <Panel title="Cơ cấu doanh thu ròng" subtitle="Doanh thu ròng theo nguồn phí" icon={ReceiptText}>
      <div className="grid gap-3 sm:grid-cols-3">
        {[["Phí giao dịch", "26,4 triệu", brand], ["Gói thành viên", "5,2 triệu", blue], ["Phí chiến dịch", "4,6 triệu", warning]].map(([label, value, color]) => (
          <div key={label} className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-4">
            <span className="block size-2 rounded-full" style={{ backgroundColor: color }} />
            <p className="mt-3 text-xs font-semibold text-[#687063]">{label}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#171815]">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-[#FAFAF8] px-3 py-2 text-xs leading-5 text-[#687063]">
        Phí giao dịch đang chiếm 73% cơ cấu doanh thu. Phí chiến dịch tăng nhưng cần theo dõi hiệu suất để không kéo giảm doanh thu ròng.
      </div>
    </Panel>
  );
}

function Waterfall() {
  const rows = [
    { label: "Tổng doanh số", value: 428.6, color: brand },
    { label: "Hoàn tiền", value: 7.8, color: danger },
    { label: "Khuyến mãi", value: 8.6, color: warning },
    { label: "Phí nền tảng", value: 38.5, color: blue },
    { label: "Doanh thu ròng", value: 30.1, color: brand },
  ];
  const highest = 428.6;
  return (
    <Panel title="Đối soát doanh thu" subtitle="Doanh số → hoàn tiền → khuyến mãi → doanh thu nền tảng" icon={ReceiptText}>
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-3 sm:grid-cols-[130px_1fr_90px] sm:items-center">
            <span className="text-sm font-semibold text-[#171815]">{row.label}</span>
            <div className="h-8 rounded-lg bg-[#edf0ea] p-1">
              <div className="h-full rounded-md" style={{ width: `${Math.max((row.value / highest) * 100, 8)}%`, backgroundColor: row.color }} />
            </div>
            <span className="font-mono text-sm font-semibold text-[#687063]">{row.value.toLocaleString("vi-VN")} triệu</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function AlertList({ title, items }: { title: string; items: { label: string; helper: string; tone: "green" | "amber" | "red" }[] }) {
  const tone = {
    green: "border-[#cce8d5] bg-[#eef8f1] text-[#1A5C3A]",
    amber: "border-amber-100 bg-amber-50 text-amber-700",
    red: "border-red-100 bg-red-50 text-red-700",
  };
  return (
    <Panel title={title} subtitle="Các cảnh báo có thể hành động" icon={AlertTriangle}>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3">
            <div className={cn("inline-flex rounded-md border px-2 py-1 text-xs font-semibold", tone[item.tone])}>{item.tone === "red" ? "Cao" : item.tone === "amber" ? "Theo dõi" : "Ổn"}</div>
            <p className="mt-2 text-sm font-semibold text-[#171815]">{item.label}</p>
            <p className="mt-1 text-sm leading-6 text-[#687063]">{item.helper}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SplitStat({ title, stats }: { title: string; stats: [string, string][] }) {
  return (
    <Panel title={title} subtitle="Demand, loyalty và abandonment" icon={Clock3}>
      <div className="space-y-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-4">
            <p className="text-xs font-semibold text-[#687063]">{label}</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-[#171815]">{value}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Scatter() {
  const plotted = [
    { store: "Hạnh Phúc", x: 88, y: 79 },
    { store: "Cơm Tấm", x: 82, y: 84 },
    { store: "Cà phê", x: 94, y: 92 },
    { store: "FreshMart", x: 64, y: 63 },
    { store: "Phở Hà Nội", x: 38, y: 34 },
  ];
  const ticks = [0, 25, 50, 75, 100];
  return (
    <Panel title="Đánh giá và tỷ lệ hoàn tất" subtitle="Điểm càng cao càng ổn định" icon={Activity}>
      <div className="relative h-[260px] rounded-lg border border-[#f0efe8] bg-[#FAFAF8]">
        <div className="absolute inset-x-10 bottom-10 top-6 border-l border-b border-[#dfe4dc]" />
        {ticks.map((tick) => (
          <div key={tick}>
            <span className="absolute text-[10px] font-medium text-[#687063]" style={{ left: `${10 + tick * 0.78}%`, bottom: "18px" }}>{tick}</span>
            <span className="absolute text-[10px] font-medium text-[#687063]" style={{ left: "12px", bottom: `${38 + tick * 1.86}px` }}>{tick}</span>
          </div>
        ))}
        {plotted.map((point) => (
          <div
            key={point.store}
            className="absolute size-4 rounded-full border-2 border-white bg-[#1A5C3A] shadow-md"
            style={{ left: `${10 + point.x * 0.78}%`, bottom: `${38 + point.y * 1.86}px` }}
            title={`${point.store}: điểm đánh giá ${point.x}/100, tỷ lệ hoàn tất ${point.y}%`}
          />
        ))}
        <span className="absolute bottom-2 left-10 text-xs text-[#687063]">Điểm đánh giá TB</span>
        <span className="absolute right-4 top-4 text-xs text-[#687063]">Tỷ lệ hoàn tất (%)</span>
      </div>
    </Panel>
  );
}
