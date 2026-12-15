import { WORKFLOW_TERMS } from '../data/rateCard';

export function WorkflowFooter() {
  return (
    <footer
      id="workflow"
      aria-labelledby="workflow-heading"
      className="mt-16 pt-12 border-t border-[#232834]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#F59E0B] uppercase mb-2">
            Quy trình làm việc
          </p>
          <h2
            id="workflow-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F9FAFB]"
          >
            Quy trình & Điều khoản hợp tác
          </h2>
        </div>
        <p className="text-sm text-[#9CA3AF] max-w-md">
          Minh bạch tiến độ, rõ ràng số lần chỉnh sửa và linh hoạt thanh toán cho cả đơn lẻ lẫn hợp tác theo tháng.
        </p>
      </div>

      {/* 4-column hairline-separated terms grid (no nested cards-within-cards) */}
      <div
        id="terms"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#232834]"
      >
        {WORKFLOW_TERMS.map((term, index) => (
          <div
            key={term.index}
            className={`py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 border-b lg:border-b-0 border-[#232834] ${
              index > 0 ? 'lg:border-l lg:border-[#232834]' : ''
            } ${index % 2 === 1 ? 'sm:border-l sm:border-[#232834] lg:border-l' : ''}`}
          >
            <div className="font-mono text-xs text-[#F59E0B] tabular-nums mb-3">
              {term.index}
            </div>
            <h3 className="font-display text-base font-bold text-[#F9FAFB] mb-1.5">
              {term.title}
            </h3>
            <p className="text-sm font-medium text-[#E5E7EB] mb-2">
              {term.summary}
            </p>
            <p className="text-[13px] leading-relaxed text-[#9CA3AF]">
              {term.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Quiet bottom bar */}
      <div className="mt-10 pt-6 border-t border-[#1D222D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-display font-bold text-[#D1D5DB] tracking-tight">
            CUTFRAME
          </span>
          <span aria-hidden="true">·</span>
          <span>Dịch vụ Edit Video Short (TikTok / Reels / Shorts)</span>
          <span aria-hidden="true">·</span>
          <span>Xuất chuẩn 1080p – 60fps</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="#packages"
            className="hover:text-[#F3F4F6] transition-colors whitespace-nowrap"
          >
            Bảng giá
          </a>
          <a
            href="#calculator"
            className="hover:text-[#F3F4F6] transition-colors whitespace-nowrap"
          >
            Tính chi phí
          </a>
          <a
            href="#workflow"
            className="hover:text-[#F3F4F6] transition-colors whitespace-nowrap"
          >
            Điều khoản
          </a>
        </div>
      </div>
    </footer>
  );
}
