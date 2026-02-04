"use client";

import { RecentTransaction } from "@/types";

interface RecentTransactionsProps {
  transactions: RecentTransaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const formatPrice = (value: number) => `¥${value.toLocaleString()}`;

  const conditionColors: Record<string, string> = {
    新品: "bg-green-100 text-green-700",
    美品: "bg-blue-100 text-blue-700",
    良品: "bg-gray-100 text-gray-700",
    並: "bg-yellow-100 text-yellow-700",
    難あり: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Recent Transactions
      </h3>
      <div className="space-y-2">
        {transactions.map((tx, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">{tx.source}</span>
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium ${
                  conditionColors[tx.condition] || "bg-gray-100 text-gray-700"
                }`}
              >
                {tx.condition}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-900">
              {formatPrice(tx.price)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
