import React from 'react';
import { CreditCard } from 'lucide-react';

interface PaymentBadgesProps {
  light?: boolean;
  compact?: boolean;
}

export const PaymentBadges: React.FC<PaymentBadgesProps> = React.memo(({
  light = false,
  compact = false,
}) => {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 ${
        compact ? 'text-[0.65rem]' : 'text-xs'
      }`}
    >
      <span
        className={`inline-flex items-center gap-1.5 uppercase tracking-[0.16em] ${
          light ? 'text-[#FAF8F3]/75' : 'text-[#75472F]'
        }`}
      >
        <CreditCard className="w-3.5 h-3.5" strokeWidth={1.6} />
        Payments Accepted:
      </span>

      {/* VISA Badge */}
      <span
        className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-[3px] font-bold tracking-wider text-[0.68rem] ${
          light
            ? 'bg-[#FAF8F3] text-[#1A1F71]'
            : 'bg-[#FFFFFF] text-[#1A1F71] border border-[#B28B68]/35'
        }`}
      >
        VISA
      </span>

      {/* Mastercard Badge */}
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[3px] font-semibold text-[0.68rem] ${
          light
            ? 'bg-[#FAF8F3] text-[#25211F]'
            : 'bg-[#FFFFFF] text-[#25211F] border border-[#B28B68]/35'
        }`}
      >
        <span className="inline-flex items-center -space-x-1.5" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#EB001B] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#F79E1B]/90 inline-block" />
        </span>
        <span>Mastercard</span>
      </span>
    </div>
  );
});
