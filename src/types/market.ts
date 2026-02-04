/**
 * ARKES Market Analysis Types
 * Geminiから返却される市場分析データの型定義
 */

// 流動性レベル
export type LiquidityLevel = "HIGH" | "MEDIUM" | "LOW";

// 価格レンジ
export interface PriceRange {
  min: number;
  max: number;
  median?: number;
  currency: "JPY";
}

// 価格推移データポイント
export interface PriceTrendPoint {
  date: string;
  price: number;
}

// 価格分布データ
export interface PriceDistribution {
  range: string;
  count: number;
}

// 最近の取引
export interface RecentTransaction {
  source: string;
  condition: string;
  price: number;
}

// 市場分析ダッシュボードデータ（Geminiからのレスポンス）
export interface MarketAnalysis {
  pageTitle: string;
  overview: string;
  estimatedRange: PriceRange;
  liquidity: LiquidityLevel;
  liquidityScore: number; // 0-100
  resaleValueScore: number; // 0-100
  marketInsights: string[]; // 最大3つ
  tradeNotes: string[]; // 最大3つ
  suggestedKeywords: string[];
  priceTrend: PriceTrendPoint[];
  priceDistribution: PriceDistribution[];
  recentTransactions: RecentTransaction[];
}

// API レスポンス
export interface MarketAnalysisResponse {
  success: boolean;
  data?: MarketAnalysis;
  error?: string;
}
