"use client";

import { PriceRange } from "@/types";

interface FairValuePanelProps {
  range: PriceRange;
}

export function FairValuePanel({ range }: FairValuePanelProps) {
  const formatPrice = (value: number) => `¥${value.toLocaleString()}`;

  return (
    <div className="card rounded-2xl p-5">
      <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
        Fair Value
      </h3>
      <div className="text-center">
        <div className="text-4xl font-bold text-zinc-900 mb-1 tracking-tight">
          {formatPrice(range.median || Math.floor((range.min + range.max) / 2))}
        </div>
        <div className="text-sm text-zinc-400 font-light">推定中央値</div>
      </div>
      <div className="mt-5 pt-5 border-t border-zinc-100">
        <div className="flex justify-between text-sm">
          <div>
            <div className="text-[10px] text-zinc-400 font-medium tracking-wide mb-1">
              MIN
            </div>
            <div className="text-zinc-700 font-semibold">
              {formatPrice(range.min)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-zinc-400 font-medium tracking-wide mb-1">
              MEDIAN
            </div>
            <div className="text-orange-600 font-semibold">
              {formatPrice(
                range.median || Math.floor((range.min + range.max) / 2)
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-zinc-400 font-medium tracking-wide mb-1">
              MAX
            </div>
            <div className="text-zinc-700 font-semibold">
              {formatPrice(range.max)}
            </div>
          </div>
        </div>
        {/* Range bar */}
        <div className="mt-4 h-2 bg-zinc-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-zinc-300 via-orange-500 to-zinc-300 rounded-full"
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}
