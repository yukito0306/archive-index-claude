/**
 * ARKES Platform Types
 * 外部マーケットプレイスの型定義
 */

// プラットフォームカテゴリ
export type PlatformCategory = "ctoc" | "shop" | "auction";

// マーケットプレイス定義
export interface MarketplacePlatform {
  id: string;
  name: string;
  urlTemplate: string; // {query} をクエリで置換
  category: PlatformCategory;
  description: string;
}

// 検索ノード（トレンド/履歴）
export interface SearchNode {
  query: string;
  label?: string;
  timestamp?: number;
}

// ブランド定義
export interface Brand {
  id: string;
  name: string;
  nameJa?: string;
}
