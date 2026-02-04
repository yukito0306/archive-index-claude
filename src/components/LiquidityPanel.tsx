"use client";

import { LiquidityLevel } from "@/types";

interface LiquidityPanelProps {
  level: LiquidityLevel;
  score: number;
}

export function LiquidityPanel({ level, score }: LiquidityPanelProps) {
  const levelConfig = {
    HIGH: { label: "高", color: "text-green-600", bg: "bg-green-500" },
    MEDIUM: { label: "中", color: "text-orange-600", bg: "bg-orange-500" },
    LOW: { label: "低", color: "text-red-600", bg: "bg-red-500" },
  };

  const config = levelConfig[level];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Liquidity
      </h3>
      <div className="flex items-center justify-between mb-3">
        <span className={`text-2xl font-bold ${config.color}`}>
          {config.label}
        </span>
        <span className="text-lg font-medium text-gray-600">{score}/100</span>
      </div>
      {/* Progress bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${config.bg} rounded-full transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-2">
        {level === "HIGH" && "出品が多く、売買が活発なアイテムです"}
        {level === "MEDIUM" && "適度な出品数があり、取引も安定しています"}
        {level === "LOW" && "出品が少なく、希少性が高いアイテムです"}
      </p>
    </div>
  );
}
