import { useState } from 'react';
import {
  ComboTierQuantity,
  PRICING_PACKAGES,
  PackageId,
  PricingPackage,
  getMonthlyComboTierForQuantity,
} from './data/rateCard';
import { PricingCard } from './components/PricingCard';
import { CostCalculator } from './components/CostCalculator';
import { WorkflowFooter } from './components/WorkflowFooter';

const TIMECODE_MARKERS = ['00:00:00', '00:00:15', '00:00:30', '00:00:45', '00:01:00'];

const PLAYHEAD_CLASS: Record<PackageId, string> = {
  basic: 'translate-x-[16%]',
  standard: 'translate-x-[42%]',
  monthly_combo: 'translate-x-[66%]',
  real_estate: 'translate-x-[88%]',
};

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>('monthly_combo');
  const [quantity, setQuantity] = useState<number>(10);
  const [activeComboTier, setActiveComboTier] = useState<ComboTierQuantity>(10);

  const handleSelectComboTier = (tierQty: ComboTierQuantity) => {
    setActiveComboTier(tierQty);
    if (selectedPackageId === 'monthly_combo') {
      setQuantity(tierQty);
    }
  };

  const handleSelectPackageFromCard = (
    pkg: PricingPackage,
    tierQty?: ComboTierQuantity
  ) => {
    setSelectedPackageId(pkg.id);
    if (pkg.id === 'monthly_combo') {
      const nextQty = tierQty ?? activeComboTier;
      setActiveComboTier(nextQty);
      setQuantity(nextQty);
    }
    const calculatorEl = document.getElementById('calculator');
    if (calculatorEl) {
      calculatorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleSelectPackageFromCalculator = (id: PackageId) => {
    setSelectedPackageId(id);
    if (id === 'monthly_combo') {
      if (quantity < 10) {
        setQuantity(activeComboTier);
      } else {
        setActiveComboTier(getMonthlyComboTierForQuantity(quantity).quantity);
      }
    }
  };

  const handleQuantityChange = (nextQty: number) => {
    setQuantity(nextQty);
    if (selectedPackageId === 'monthly_combo' && nextQty >= 10) {
      setActiveComboTier(getMonthlyComboTierForQuantity(nextQty).quantity);
    }
  };

  const handleResetCalculator = () => {
    setSelectedPackageId('monthly_combo');
    setActiveComboTier(10);
    setQuantity(10);
  };

  const playheadClass = PLAYHEAD_CLASS[selectedPackageId];

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F3F4F6]">
      {/* Top Bar: strict 3-zone contract (Wordmark — 4 concise single-line links — 1 primary CTA) */}
      <header className="sticky top-0 z-30 bg-[#0F1115]/92 backdrop-blur-md border-b border-[#20242F]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#F9FAFB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded"
          >
            CUTFRAME
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9CA3AF]"
          >
            <a
              href="#packages"
              className="hover:text-[#F9FAFB] transition-colors whitespace-nowrap shrink-0"
            >
              Bảng giá
            </a>
            <a
              href="#calculator"
              className="hover:text-[#F9FAFB] transition-colors whitespace-nowrap shrink-0"
            >
              Tính chi phí
            </a>
            <a
              href="#workflow"
              className="hover:text-[#F9FAFB] transition-colors whitespace-nowrap shrink-0"
            >
              Quy trình
            </a>
            <a
              href="#terms"
              className="hover:text-[#F9FAFB] transition-colors whitespace-nowrap shrink-0"
            >
              Điều khoản
            </a>
          </nav>

          <a
            href="#calculator"
            className="px-4 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0F1115] text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            Tính chi phí
          </a>
        </div>
      </header>

      <main id="top" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16">
        {/* Section 1: Rate Card Header with NLE Timeline Ruler */}
        <section className="mb-12 sm:mb-14">
          {/* Precision NLE Timecode Ruler Strip */}
          <div
            aria-hidden="true"
            className="relative mb-8 pb-3 border-b border-[#232834] nle-ruler-ticks select-none overflow-hidden"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-[#6B7280] tabular-nums">
              {TIMECODE_MARKERS.map((tc) => (
                <span key={tc}>{tc}</span>
              ))}
            </div>
            {/* Interactive NLE playhead synced with selected package */}
            <div
              className={`absolute bottom-0 left-0 w-full pointer-events-none transition-transform duration-200 ease-out ${playheadClass}`}
            >
              <div className="relative -ml-[5px] w-[10px]">
                <div className="w-[10px] h-[7px] bg-[#F59E0B] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                <div className="mx-auto w-[1.5px] h-3 bg-[#F59E0B]" />
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-medium text-[#9CA3AF] mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="text-[#F59E0B] font-semibold">Rate Card</span>
                <span aria-hidden="true">·</span>
                <span>TikTok</span>
                <span aria-hidden="true">/</span>
                <span>Instagram Reels</span>
                <span aria-hidden="true">/</span>
                <span>YouTube Shorts</span>
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#F9FAFB] leading-[1.15] [text-wrap:balance]">
                BẢNG BÁO GIÁ DỊCH VỤ EDIT VIDEO SHORT- CUTFRAME
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
                Áp dụng cho video thành phẩm dưới 1p30s 
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9CA3AF] lg:text-right lg:justify-end shrink-0 pb-1">
              <span className="font-mono tabular-nums text-[#D1D5DB]">1080p · 60fps</span>
              <span aria-hidden="true" className="text-[#374151]">·</span>
              <span>Khung hình dọc 9:16</span>
              <span aria-hidden="true" className="text-[#374151]">·</span>
              <span>Tối đa 3 lần chỉnh sửa</span>
            </div>
          </div>
        </section>

        {/* Section 2: 4 Pricing Cards (Horizontal 4-col on desktop, 2-col tablet, 1-col mobile) */}
        <section id="packages" aria-label="Các gói dịch vụ edit video short" className="scroll-mt-24 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {PRICING_PACKAGES.map((pkg) => (
              <PricingCard
                key={pkg.id}
                pkg={pkg}
                isSelected={selectedPackageId === pkg.id}
                activeComboTier={pkg.comboTiers ? activeComboTier : undefined}
                onSelectComboTier={pkg.comboTiers ? handleSelectComboTier : undefined}
                onSelect={handleSelectPackageFromCard}
              />
            ))}
          </div>
        </section>

        {/* Interactive Automatic Cost Calculator Bar */}
        <CostCalculator
          selectedPackageId={selectedPackageId}
          quantity={quantity}
          onSelectPackage={handleSelectPackageFromCalculator}
          onQuantityChange={handleQuantityChange}
          onReset={handleResetCalculator}
        />

        {/* Section 3: Workflow & Terms Footer */}
        <WorkflowFooter />
      </main>
    </div>
  );
}
