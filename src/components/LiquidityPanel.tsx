"use client";

import { LiquidityLevel } from "@/types";

interface LiquidityPanelProps {
  level: LiquidityLevel;
  score: number;
}

export function LiquidityPanel({ level, score }: LiquidityPanelProps) {
  const levelConfig = {
    HIGH: {
      label: "高",
      color: "text-emerald-600",
      bg: "bg-gradient-to-r from-emerald-400 to-emerald-500",
    },
    MEDIUM: {
      label: "中",
      color: "text-orange-600",
      bg: "bg-gradient-to-r from-orange-400 to-orange-500",
    },
    LOW: {
      label: "低",
      color: "text-rose-600",
      bg: "bg-gradient-to-r from-rose-400 to-rose-500",
    },
  };

  const config = levelConfig[level];

  return (
    <div className="card rounded-2xl p-5">
      <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
        Liquidity
      </h3>
      <div className="flex items-center justify-between mb-4">
        <span className={`text-3xl font-bold ${config.color}`}>
          {config.label}
        </span>
        <span className="text-lg font-semibold text-zinc-500">{score}/100</span>
      </div>
      {/* Progress bar */}
      <div className="h-2.5 bg-zinc-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${config.bg} rounded-full transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-xs text-zinc-400 mt-3 font-light">
        {level === "HIGH" && "出品が多く、売買が活発なアイテムです"}
        {level === "MEDIUM" && "適度な出品数があり、取引も安定しています"}
        {level === "LOW" && "出品が少なく、希少性が高いアイテムです"}
      </p>
    </div>
  );
}
