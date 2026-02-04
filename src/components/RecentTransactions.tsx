"use client";

import { RecentTransaction } from "@/types";

interface RecentTransactionsProps {
  transactions: RecentTransaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const formatPrice = (value: number) => `¥${value.toLocaleString()}`;

  const conditionColors: Record<string, string> = {
    新品: "bg-emerald-50 text-emerald-700",
    美品: "bg-sky-50 text-sky-700",
    良品: "bg-zinc-100 text-zinc-600",
    並: "bg-amber-50 text-amber-700",
    難あり: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="card rounded-2xl p-5">
      <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
        Recent Transactions
      </h3>
      <div className="space-y-1">
        {transactions.map((tx, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-3 border-b border-zinc-50 last:border-0"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-600 font-medium">
                {tx.source}
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  conditionColors[tx.condition] || "bg-zinc-100 text-zinc-600"
                }`}
              >
                {tx.condition}
              </span>
            </div>
            <span className="text-sm font-semibold text-zinc-800">
              {formatPrice(tx.price)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
