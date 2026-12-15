import { useState } from 'react';
import { Minus, Plus, Copy, Check, RotateCcw, AlertTriangle, BadgePercent } from 'lucide-react';
import {
  MONTHLY_COMBO_TIERS,
  PRICING_PACKAGES,
  PackageId,
  calculateEstimate,
  formatVND,
} from '../data/rateCard';

interface CostCalculatorProps {
  selectedPackageId: PackageId;
  quantity: number;
  onSelectPackage: (id: PackageId) => void;
  onQuantityChange: (nextQty: number) => void;
  onReset: () => void;
}

const QUICK_QUANTITIES = [1, 5, 10, 20, 30];

export function CostCalculator({
  selectedPackageId,
  quantity,
  onSelectPackage,
  onQuantityChange,
  onReset,
}: CostCalculatorProps) {
  const [copied, setCopied] = useState(false);

  const breakdown = calculateEstimate(selectedPackageId, quantity);
  const {
    pkg,
    effectiveQuantity,
    unitPrice,
    totalPrice,
    savingsAmount,
    tierSavingsAmount,
    activeComboTier,
    isBelowMinimum,
    paymentPolicy,
    canUpgradeToCombo,
    potentialComboSavings,
  } = breakdown;

  const isMonthlyCombo = pkg.id === 'monthly_combo';

  const handleInputChange = (value: string) => {
    if (value === '') {
      onQuantityChange(1);
      return;
    }
    const parsed = parseInt(value, 10);
    if (!Number.isNaN(parsed)) {
      onQuantityChange(Math.max(1, Math.min(200, parsed)));
    }
  };

  const handleCopyEstimate = async () => {
    const comboLabel =
      activeComboTier && !isBelowMinimum ? ` — ${activeComboTier.label}` : '';
    const lines = [
      'BẢNG ƯỚC TÍNH CHI PHÍ EDIT VIDEO SHORT (DƯỚI 1P30S) - CUTFRAME',
      `• Gói dịch vụ: ${pkg.name}${comboLabel}`,
      `• Số lượng: ${effectiveQuantity} video`,
      `• Đơn giá áp dụng: ${pkg.isStartingFrom ? 'Từ ' : ''}${formatVND(unitPrice)}${pkg.isStartingFrom ? '+' : ''}/video`,
      `• Tổng chi phí ước tính: ${pkg.isStartingFrom ? 'Từ ' : ''}${formatVND(totalPrice)}${pkg.isStartingFrom ? '+' : ''}`,
      ...(tierSavingsAmount > 0
        ? [`• Tiết kiệm theo mốc combo: ${formatVND(tierSavingsAmount)} so với mức 150.000đ/video`]
        : []),
      ...(savingsAmount > 0
        ? [`• Tổng tiết kiệm so với gói tiêu chuẩn lẻ: ${formatVND(savingsAmount)}`]
        : []),
      `• Điều khoản thanh toán: ${paymentPolicy}`,
      '• Thời gian bàn giao: 1 – 2 ngày từ khi nhận đủ source | Miễn phí tối đa 3 lần chỉnh sửa/video.',
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = lines.join('\n');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-24 rounded-xl bg-[#151821] border border-[#242936] overflow-hidden"
    >
      {/* Subtle NLE inspector top bar */}
      <div className="px-6 py-3.5 border-b border-[#242936] bg-[#12151C] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2
            id="calculator-heading"
            className="font-display text-sm font-bold tracking-wide text-[#F3F4F6] uppercase"
          >
            Tính chi phí ước tính
          </h2>
          <span aria-hidden="true" className="text-[#3A4154]">/</span>
          <span className="text-xs text-[#9CA3AF]">
            Chọn gói & nhập số lượng video để xem tổng ngân sách
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF] hover:text-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] rounded"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Đặt lại</span>
        </button>
      </div>

      {/* Main calculator grid */}
      <div className="p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Package Segmented Control */}
          <div>
            <label className="block text-xs font-medium text-[#9CA3AF] mb-2.5">
              1. Chọn gói dịch vụ
            </label>
            <div
              role="radiogroup"
              aria-label="Chọn gói dịch vụ edit video"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 rounded-lg bg-[#0F1115] border border-[#232834]"
            >
              {PRICING_PACKAGES.map((item) => {
                const active = item.id === selectedPackageId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelectPackage(item.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-md text-xs font-semibold transition-colors duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                      active
                        ? 'bg-[#F59E0B] text-[#0F1115]'
                        : 'text-[#D1D5DB] hover:bg-[#1A1E28] hover:text-white'
                    }`}
                  >
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <label
                htmlFor="video-quantity-input"
                className="block text-xs font-medium text-[#9CA3AF] mb-2.5"
              >
                2. Số lượng video cần dựng
              </label>
              <div className="inline-flex items-center rounded-lg bg-[#0F1115] border border-[#2A3040] focus-within:border-[#F59E0B]">
                <button
                  type="button"
                  onClick={() => onQuantityChange(Math.max(1, effectiveQuantity - 1))}
                  disabled={effectiveQuantity <= 1}
                  aria-label="Giảm số lượng video"
                  className="w-11 h-11 flex items-center justify-center text-[#D1D5DB] hover:text-white hover:bg-[#1A1E28] disabled:opacity-35 disabled:cursor-not-allowed rounded-l-lg transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <input
                  id="video-quantity-input"
                  type="number"
                  min={1}
                  max={200}
                  inputMode="numeric"
                  value={effectiveQuantity}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="w-20 h-11 bg-transparent text-center font-mono text-base font-semibold text-[#F9FAFB] tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onQuantityChange(Math.min(200, effectiveQuantity + 1))}
                  disabled={effectiveQuantity >= 200}
                  aria-label="Tăng số lượng video"
                  className="w-11 h-11 flex items-center justify-center text-[#D1D5DB] hover:text-white hover:bg-[#1A1E28] disabled:opacity-35 disabled:cursor-not-allowed rounded-r-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick quantity presets (combo-aware when Monthly Combo is selected) */}
            {isMonthlyCombo ? (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#6B7280] mr-1">Mốc combo:</span>
                {MONTHLY_COMBO_TIERS.map((tier) => {
                  const isActivePreset = effectiveQuantity === tier.quantity;
                  return (
                    <button
                      key={tier.quantity}
                      type="button"
                      onClick={() => onQuantityChange(tier.quantity)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-md font-mono text-xs tabular-nums transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                        isActivePreset
                          ? 'bg-[#252B3B] text-[#FBBF24] border border-[#F59E0B]/60 font-semibold'
                          : 'bg-[#0F1115] text-[#9CA3AF] border border-[#232834] hover:text-[#F3F4F6] hover:border-[#32394A]'
                      }`}
                    >
                      {tier.quantity} video ·{' '}
                      {tier.totalPrice === 1500000
                        ? '1,5tr'
                        : tier.totalPrice === 3000000
                          ? '3tr'
                          : '4,5tr'}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#6B7280] mr-1">Chọn nhanh:</span>
                {QUICK_QUANTITIES.map((preset) => {
                  const isActivePreset = effectiveQuantity === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onQuantityChange(preset)}
                      className={`min-h-[36px] min-w-[44px] px-2.5 py-1.5 rounded-md font-mono text-xs tabular-nums transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                        isActivePreset
                          ? 'bg-[#252B3B] text-[#FBBF24] border border-[#F59E0B]/50'
                          : 'bg-[#0F1115] text-[#9CA3AF] border border-[#232834] hover:text-[#F3F4F6] hover:border-[#32394A]'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Contextual smart guidance notices */}
          {isBelowMinimum && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/35 text-xs text-[#FDE68A]"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>Gói Combo Tháng</strong> áp dụng từ tối thiểu{' '}
                  <strong className="tabular-nums">10 video</strong> với đơn giá đồng mức 150.000đ/video (1,5tr · 3tr · 4,5tr).
                </span>
              </div>
              <button
                type="button"
                onClick={() => onQuantityChange(10)}
                className="px-3 py-1.5 rounded-md bg-[#F59E0B] text-[#0F1115] font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Đặt thành 10 video
              </button>
            </div>
          )}

          {canUpgradeToCombo && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#1A202D] border border-[#F59E0B]/35 text-xs text-[#E5E7EB]"
            >
              <div className="flex items-start gap-2.5">
                <BadgePercent
                  className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Đặt từ 10 video: chuyển sang <strong>Gói Combo Tháng</strong> để giữ nguyên quyền lợi và tiết kiệm ngay{' '}
                  <strong className="text-[#FBBF24] tabular-nums">
                    {formatVND(potentialComboSavings)}
                  </strong>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectPackage('monthly_combo')}
                className="px-3 py-1.5 rounded-md bg-[#F59E0B] text-[#0F1115] font-semibold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Áp dụng Combo Tháng
              </button>
            </div>
          )}
        </div>

        {/* Summary Output Column */}
        <div className="lg:col-span-5 lg:border-l lg:border-[#242936] lg:pl-7 pt-5 lg:pt-0 border-t lg:border-t-0 border-[#242936] flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[#9CA3AF] mb-1.5">
              <span>
                {activeComboTier && !isBelowMinimum
                  ? `Tổng chi phí · ${activeComboTier.label}`
                  : 'Tổng chi phí ước tính'}
              </span>
              <span className="font-mono tabular-nums text-[#D1D5DB]">
                {effectiveQuantity} × {pkg.isStartingFrom ? 'Từ ' : ''}
                {formatVND(unitPrice)}
              </span>
            </div>

            <div className="flex items-baseline gap-2 flex-wrap">
              {pkg.isStartingFrom && (
                <span className="text-base font-medium text-[#9CA3AF]">Từ</span>
              )}
              <output
                htmlFor="video-quantity-input"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F59E0B] tabular-nums"
              >
                {formatVND(totalPrice)}
                {pkg.isStartingFrom ? '+' : ''}
              </output>
            </div>

            <div className="mt-2.5 space-y-1 text-xs">
              {tierSavingsAmount > 0 ? (
                <p className="text-[#FBBF24] font-medium tabular-nums">
                  Tiết kiệm {formatVND(tierSavingsAmount)} so với mức 150.000đ/video (giảm {formatVND(savingsAmount)} so với lẻ)
                </p>
              ) : savingsAmount > 0 ? (
                <p className="text-[#FBBF24] font-medium tabular-nums">
                  Đã tiết kiệm {formatVND(savingsAmount)} (25% so với gói tiêu chuẩn lẻ)
                </p>
              ) : null}
              <p className="text-[#9CA3AF]">
                Thanh toán áp dụng: <span className="text-[#E5E7EB]">{paymentPolicy}</span>
              </p>
              {pkg.isStartingFrom && (
                <p className="text-[#8B92A5]">
                  Chi phí thực tế phụ thuộc số góc quay flycam và bản đồ vệ tinh.
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEstimate}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0F1115] text-sm font-semibold transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>Đã sao chép ước tính</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Sao chép bảng ước tính</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
