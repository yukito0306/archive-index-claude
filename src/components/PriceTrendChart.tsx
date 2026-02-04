"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PriceTrendPoint } from "@/types";

interface PriceTrendChartProps {
  data: PriceTrendPoint[];
}

export function PriceTrendChart({ data }: PriceTrendChartProps) {
  const formatPrice = (value: number) => `¥${value.toLocaleString()}`;

  return (
    <div className="card rounded-2xl p-5">
      <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-5">
        Price Trend
      </h3>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#a1a1aa" }}
              axisLine={{ stroke: "#e4e4e7" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#a1a1aa" }}
              axisLine={{ stroke: "#e4e4e7" }}
              tickLine={false}
              tickFormatter={(value) => `¥${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              formatter={(value) => [formatPrice(Number(value)), "価格"]}
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.95)",
                border: "none",
                borderRadius: "12px",
                fontSize: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#c27035"
              strokeWidth={2.5}
              dot={{ fill: "#c27035", strokeWidth: 0, r: 4 }}
              activeDot={{ fill: "#a85d2a", strokeWidth: 0, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
