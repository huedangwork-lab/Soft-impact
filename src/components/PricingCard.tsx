import { Check, ArrowDownRight } from 'lucide-react';
import { PricingPackage, formatVND } from '../data/rateCard';

interface PricingCardProps {
  pkg: PricingPackage;
  isSelected: boolean;
  onSelect: (pkg: PricingPackage) => void;
}

export function PricingCard({ pkg, isSelected, onSelect }: PricingCardProps) {
  const isFeatured = Boolean(pkg.featured);

  return (
    <article
      className={`relative flex flex-col h-full rounded-xl transition-colors duration-150 ${
        isFeatured
          ? 'bg-[#181C25] border border-[#F59E0B]/60'
          : isSelected
            ? 'bg-[#161A23] border border-[#F59E0B]/40'
            : 'bg-[#14171F] border border-[#232834] hover:border-[#32394A]'
      }`}
    >
      {/* Subtle NLE track indicator top hairline for the featured package */}
      {isFeatured && (
        <div
          className="h-[2px] w-full rounded-t-xl bg-[#F59E0B]"
          aria-hidden="true"
        />
      )}

      <div className="flex flex-col flex-1 p-6">
        {/* Top quiet unboxed metadata line */}
        <div className="flex items-center justify-between gap-2 text-xs mb-4">
          <span
            className={`font-medium tracking-wide ${
              isFeatured ? 'text-[#F59E0B]' : 'text-[#9CA3AF]'
            }`}
          >
            {pkg.index} · {pkg.kicker}
          </span>
          <span className="font-mono text-[11px] text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
            {pkg.trackLabel}
          </span>
        </div>

        {/* Title */}
        <div className="mb-5">
          <h2 className="font-display text-xl font-bold tracking-tight text-[#F9FAFB] leading-snug">
            {pkg.name}
          </h2>
          {pkg.subtitle ? (
            <p className="mt-1 text-sm text-[#9CA3AF]">{pkg.subtitle}</p>
          ) : (
            <p className="mt-1 text-sm text-[#9CA3AF]">Dựng nhanh chuẩn xu hướng</p>
          )}
        </div>

        {/* Price block */}
        <div className="pb-5 mb-5 border-b border-[#232834]">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            {pkg.isStartingFrom && (
              <span className="text-sm font-medium text-[#9CA3AF] mr-0.5">Từ</span>
            )}
            <span
              className={`font-display text-3xl font-extrabold tracking-tight tabular-nums ${
                isFeatured ? 'text-[#F59E0B]' : 'text-[#F9FAFB]'
              }`}
            >
              {formatVND(pkg.pricePerVideo)}
              {pkg.isStartingFrom ? '+' : ''}
            </span>
            <span className="text-sm text-[#9CA3AF] whitespace-nowrap">/ video</span>
          </div>

          <div className="mt-2 min-h-[20px] flex items-center gap-2 text-xs">
            {pkg.originalPricePerVideo ? (
              <>
                <span className="text-[#6B7280] line-through tabular-nums">
                  {formatVND(pkg.originalPricePerVideo)}/video
                </span>
                <span aria-hidden="true" className="text-[#4B5563]">·</span>
                <span className="text-[#FBBF24] font-medium">
                  Tiết kiệm 50.000đ/video
                </span>
              </>
            ) : pkg.isStartingFrom ? (
              <span className="text-[#8B92A5]">
                Báo giá chi tiết theo độ phức tạp source
              </span>
            ) : (
              <span className="text-[#8B92A5]">
                Đặt lẻ linh hoạt từ 1 video
              </span>
            )}
          </div>
        </div>

        {/* Deliverables list */}
        <ul className="space-y-3 mb-6 flex-1" aria-label={`Quyền lợi ${pkg.name}`}>
          {pkg.features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#D1D5DB]"
            >
              <Check
                className={`w-4 h-4 mt-1 shrink-0 ${
                  isFeatured ? 'text-[#F59E0B]' : 'text-[#9CA3AF]'
                }`}
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Suitability note */}
        <div className="pt-4 pb-5 border-t border-[#232834]/80">
          <p className="text-[13px] leading-relaxed text-[#9CA3AF]">
            {pkg.suitability}
          </p>
        </div>

        {/* Interactive selection CTA */}
        <button
          type="button"
          onClick={() => onSelect(pkg)}
          aria-pressed={isSelected}
          className={`mt-auto w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
            isFeatured
              ? 'bg-[#F59E0B] text-[#0F1115] hover:bg-[#FBBF24]'
              : isSelected
                ? 'bg-[#222735] text-[#FBBF24] border border-[#F59E0B]/50 hover:bg-[#282E3E]'
                : 'bg-[#1D212C] text-[#F3F4F6] border border-[#2D3344] hover:bg-[#252A38] hover:border-[#3C4459]'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>Đang chọn trong bảng tính</span>
            </>
          ) : (
            <>
              <span>Chọn gói & tính chi phí</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
