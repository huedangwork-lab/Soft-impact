export type PackageId = 'basic' | 'standard' | 'monthly_combo' | 'real_estate';
export type ComboTierQuantity = 10 | 20 | 30;

export interface ComboTier {
  quantity: ComboTierQuantity;
  label: string;
  shortLabel: string;
  totalPrice: number;
  unitPrice: number;
  tierSavings: number;
  savingsNote: string;
}

export interface PricingPackage {
  id: PackageId;
  index: string;
  kicker: string;
  name: string;
  shortName: string;
  subtitle?: string;
  pricePerVideo: number;
  originalPricePerVideo?: number;
  isStartingFrom?: boolean;
  minQuantity: number;
  featured?: boolean;
  trackLabel: string;
  comboTiers?: ComboTier[];
  features: string[];
  suitability: string;
}

export interface WorkflowTerm {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const MONTHLY_COMBO_TIERS: ComboTier[] = [
  {
    quantity: 10,
    label: 'Gói 10 Video',
    shortLabel: '10 Video',
    totalPrice: 1500000,
    unitPrice: 150000,
    tierSavings: 0,
    savingsNote: 'Tiết kiệm 500.000đ (25%)',
  },
  {
    quantity: 20,
    label: 'Gói 20 Video',
    shortLabel: '20 Video',
    totalPrice: 3000000,
    unitPrice: 150000,
    tierSavings: 0,
    savingsNote: 'Tiết kiệm 1.000.000đ (25%)',
  },
  {
    quantity: 30,
    label: 'Gói 30 Video',
    shortLabel: '30 Video',
    totalPrice: 4500000,
    unitPrice: 150000,
    tierSavings: 0,
    savingsNote: 'Tiết kiệm 1.500.000đ (25%)',
  },
];

export function getMonthlyComboTierForQuantity(quantity: number): ComboTier {
  if (quantity >= 30) {
    return MONTHLY_COMBO_TIERS[2];
  }
  if (quantity >= 20) {
    return MONTHLY_COMBO_TIERS[1];
  }
  return MONTHLY_COMBO_TIERS[0];
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    index: '01',
    kicker: 'Khởi đầu nhanh',
    name: 'Gói Cơ Bản',
    shortName: 'Cơ Bản',
    pricePerVideo: 100000,
    minQuantity: 1,
    trackLabel: 'V1 · CUT',
    features: [
      'Cắt ghép, lọc đoạn thừa giữ nhịp gọn gàng',
      'Sắp xếp bố cục khung hình dọc chuẩn 9:16',
      'Lồng nhạc nền cơ bản phù hợp nội dung',
      'Xuất thành phẩm sắc nét 1080p – 60fps',
    ],
    suitability: 'Phù hợp vlog đơn giản, bắt trend nhanh.',
  },
  {
    id: 'standard',
    index: '02',
    kicker: 'Viral Standard',
    name: 'Gói Tiêu Chuẩn',
    shortName: 'Tiêu Chuẩn',
    subtitle: 'Viral Standard',
    pricePerVideo: 200000,
    minQuantity: 1,
    trackLabel: 'V2 · VIRAL',
    features: [
      'Bao gồm đầy đủ hạng mục của Gói Cơ Bản',
      'Phụ đề chạy chữ bắt mắt, nhấn mạnh từ khóa',
      'Hiệu ứng âm thanh (SFX) & chuyển cảnh mượt',
      'Chèn B-roll, meme minh họa tăng giữ chân',
      'Chỉnh màu cơ bản đồng đều ánh sáng',
    ],
    suitability: 'Phù hợp xây kênh cá nhân, review, storytelling.',
  },
  {
    id: 'monthly_combo',
    index: '03',
    kicker: 'Nổi bật · Combo Tháng',
    name: 'Gói Combo Tháng',
    shortName: 'Combo Tháng',
    subtitle: 'Gói 10 / 20 / 30 video',
    pricePerVideo: 150000,
    originalPricePerVideo: 200000,
    minQuantity: 10,
    featured: true,
    trackLabel: 'V3 · PRO SERIES',
    comboTiers: MONTHLY_COMBO_TIERS,
    features: [
      'Đầy đủ quyền lợi của Gói Tiêu Chuẩn (Viral Standard)',
      'Đặt theo gói 10, 20 hoặc 30 video — đồng giá 150.000đ/video',
      'Ưu tiên tiến độ bàn giao nhanh & ổn định',
      'Đồng bộ font chữ, màu sắc & nhận diện kênh',
    ],
    suitability: 'Phù hợp kênh đăng đều, tối ưu chi phí theo tháng.',
  },
  {
    id: 'real_estate',
    index: '04',
    kicker: 'Bất Động Sản / Dự Án',
    name: 'Gói Chuyên Biệt',
    shortName: 'BĐS / Dự Án',
    subtitle: 'Bất Động Sản & Dự Án',
    pricePerVideo: 250000,
    isStartingFrom: true,
    minQuantity: 1,
    trackLabel: 'V4 · CINEMA FX',
    features: [
      'Bao gồm đầy đủ hạng mục của Gói Tiêu Chuẩn',
      'Lọc góc quay flycam / multi-cam chuyên nghiệp',
      'Chống rung mượt mà & nhạc nền sang trọng',
      'Thiết kế text & bảng thông số (diện tích, vị trí, giá)',
      'Khoanh vùng bản đồ vệ tinh & chỉnh màu không gian',
    ],
    suitability: 'Phù hợp review bất động sản, dự án, không gian cao cấp.',
  },
];

export const WORKFLOW_TERMS: WorkflowTerm[] = [
  {
    index: '01',
    title: 'Thời gian bàn giao',
    summary: '1 – 2 ngày từ khi nhận đủ source',
    detail: 'Áp dụng cho đơn tiêu chuẩn. Trường hợp cần gấp, vui lòng nhắn trao đổi trực tiếp để sắp xếp lịch dựng ưu tiên.',
  },
  {
    index: '02',
    title: 'Chỉnh sửa (Revision)',
    summary: 'Miễn phí tối đa 3 lần / video',
    detail: 'Hỗ trợ tinh chỉnh nhịp cắt, phụ đề, nhạc nền hoặc hiệu ứng trong phạm vi kịch bản ban đầu để đảm bảo đúng ý nhất.',
  },
  {
    index: '03',
    title: 'Điều khoản thanh toán',
    summary: 'Linh hoạt theo số lượng đơn hàng',
    detail: 'Dưới 10 video: thanh toán 100% khi hoàn thành. Từ 10 video trở lên: thanh toán cuốn chiếu theo từng đợt hoàn thiện.',
  },
  {
    index: '04',
    title: 'Đầu vào (Source)',
    summary: 'Gửi nguyên liệu qua Google Drive',
    detail: 'Khách hàng cung cấp thư mục source quay rõ ràng kèm kịch bản, hướng dẫn dựng & bộ nhận diện thương hiệu (nếu có).',
  },
];

export function formatVND(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`;
}

export interface CostBreakdown {
  pkg: PricingPackage;
  effectiveQuantity: number;
  unitPrice: number;
  totalPrice: number;
  savingsAmount: number;
  tierSavingsAmount: number;
  activeComboTier: ComboTier | null;
  isBelowMinimum: boolean;
  paymentPolicy: string;
  canUpgradeToCombo: boolean;
  potentialComboSavings: number;
}

export function calculateEstimate(packageId: PackageId, rawQuantity: number): CostBreakdown {
  const pkg = PRICING_PACKAGES.find((item) => item.id === packageId) ?? PRICING_PACKAGES[1];
  const quantity = Math.max(1, Math.min(200, Math.floor(rawQuantity || 1)));
  const isBelowMinimum = quantity < pkg.minQuantity;

  const activeComboTier =
    pkg.id === 'monthly_combo' ? getMonthlyComboTierForQuantity(quantity) : null;

  const unitPrice = activeComboTier ? activeComboTier.unitPrice : pkg.pricePerVideo;
  const totalPrice = unitPrice * quantity;

  const savingsAmount =
    pkg.originalPricePerVideo && !isBelowMinimum
      ? (pkg.originalPricePerVideo - unitPrice) * quantity
      : 0;

  const tierSavingsAmount =
    activeComboTier && !isBelowMinimum
      ? (MONTHLY_COMBO_TIERS[0].unitPrice - unitPrice) * quantity
      : 0;

  const paymentPolicy =
    quantity < 10
      ? 'Thanh toán 100% khi hoàn thành'
      : 'Thanh toán cuốn chiếu theo từng đợt hoàn thiện';

  const canUpgradeToCombo = pkg.id === 'standard' && quantity >= 10;
  const upgradeTier = canUpgradeToCombo ? getMonthlyComboTierForQuantity(quantity) : null;
  const potentialComboSavings =
    canUpgradeToCombo && upgradeTier ? (200000 - upgradeTier.unitPrice) * quantity : 0;

  return {
    pkg,
    effectiveQuantity: quantity,
    unitPrice,
    totalPrice,
    savingsAmount,
    tierSavingsAmount,
    activeComboTier,
    isBelowMinimum,
    paymentPolicy,
    canUpgradeToCombo,
    potentialComboSavings,
  };
}
