"use client";

import { PriceRange } from "@/types";

interface FairValuePanelProps {
  range: PriceRange;
}

export function FairValuePanel({ range }: FairValuePanelProps) {
  const formatPrice = (value: number) => `¥${value.toLocaleString()}`;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Fair Value
      </h3>
      <div className="text-center">
        <div className="text-4xl font-bold text-gray-900 mb-2">
          {formatPrice(range.median || Math.floor((range.min + range.max) / 2))}
        </div>
        <div className="text-sm text-gray-500">推定中央値</div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between text-sm">
          <div>
            <div className="text-gray-400 text-xs">MIN</div>
            <div className="text-gray-700 font-medium">
              {formatPrice(range.min)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-gray-400 text-xs">MEDIAN</div>
            <div className="text-orange-600 font-medium">
              {formatPrice(
                range.median || Math.floor((range.min + range.max) / 2)
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-xs">MAX</div>
            <div className="text-gray-700 font-medium">
              {formatPrice(range.max)}
            </div>
          </div>
        </div>
        {/* Range bar */}
        <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gray-300 via-orange-400 to-gray-300 rounded-full"
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}
