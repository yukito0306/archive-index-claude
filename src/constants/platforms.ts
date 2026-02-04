import { MarketplacePlatform } from "@/types";

/**
 * 外部マーケットプレイス定義
 * urlTemplate の {query} を検索クエリで置換して使用
 */
export const MARKETPLACE_PLATFORMS: MarketplacePlatform[] = [
  // C2C マーケット
  {
    id: "mercari",
    name: "メルカリ",
    urlTemplate: "https://jp.mercari.com/search?keyword={query}",
    category: "ctoc",
    description: "国内最大のフリマアプリ",
  },
  {
    id: "yahoo-auction",
    name: "ヤフオク!",
    urlTemplate: "https://auctions.yahoo.co.jp/search/search?p={query}",
    category: "auction",
    description: "国内最大のオークションサイト",
  },
  // 古着チェーン
  {
    id: "2ndstreet",
    name: "セカンドストリート",
    urlTemplate: "https://www.2ndstreet.jp/search?keyword={query}",
    category: "shop",
    description: "全国展開のリユースショップ",
  },
  {
    id: "treasure-factory",
    name: "トレファク",
    urlTemplate:
      "https://ec.treasure-f.com/shop/default.aspx?search=x&keyword={query}",
    category: "shop",
    description: "総合リサイクルショップ",
  },
  // ブランド古着専門
  {
    id: "kindal",
    name: "カインドオル",
    urlTemplate: "https://www.kindal.jp/search/?q={query}",
    category: "shop",
    description: "ブランド古着専門店",
  },
  {
    id: "ragtag",
    name: "ラグタグ",
    urlTemplate: "https://www.ragtag.jp/ec/s/?q={query}",
    category: "shop",
    description: "デザイナーズブランド専門",
  },
];

/**
 * クエリ付きURLを生成
 */
export function buildMarketplaceUrl(
  platform: MarketplacePlatform,
  query: string
): string {
  return platform.urlTemplate.replace("{query}", encodeURIComponent(query));
}
