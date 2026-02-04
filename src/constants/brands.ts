import { Brand, SearchNode } from "@/types";

/**
 * 人気ブランド定義
 */
export const POPULAR_BRANDS: Brand[] = [
  { id: "maison-margiela", name: "Maison Margiela", nameJa: "メゾンマルジェラ" },
  { id: "comme-des-garcons", name: "COMME des GARCONS", nameJa: "コムデギャルソン" },
  { id: "yohji-yamamoto", name: "Yohji Yamamoto", nameJa: "ヨウジヤマモト" },
  { id: "issey-miyake", name: "ISSEY MIYAKE", nameJa: "イッセイミヤケ" },
  { id: "prada", name: "PRADA", nameJa: "プラダ" },
  { id: "gucci", name: "GUCCI", nameJa: "グッチ" },
  { id: "balenciaga", name: "Balenciaga", nameJa: "バレンシアガ" },
  { id: "acne-studios", name: "Acne Studios", nameJa: "アクネストゥディオズ" },
  { id: "the-north-face", name: "THE NORTH FACE", nameJa: "ノースフェイス" },
  { id: "patagonia", name: "Patagonia", nameJa: "パタゴニア" },
  { id: "arc-teryx", name: "Arc'teryx", nameJa: "アークテリクス" },
  { id: "supreme", name: "Supreme", nameJa: "シュプリーム" },
];

/**
 * トレンドノード（人気検索）
 * トップページに表示するサジェスト
 */
export const TREND_NODES: SearchNode[] = [
  { query: "PRADA ナイロンジャケット", label: "PRADA ナイロン" },
  { query: "Maison Margiela 足袋ブーツ", label: "マルジェラ 足袋" },
  { query: "COMME des GARCONS シャツ", label: "ギャルソン シャツ" },
  { query: "THE NORTH FACE ヌプシ", label: "ノースフェイス ヌプシ" },
  { query: "Arc'teryx ジャケット", label: "アークテリクス" },
  { query: "Supreme ボックスロゴ", label: "Supreme Box Logo" },
  { query: "Yohji Yamamoto コート", label: "ヨウジ コート" },
  { query: "Balenciaga トリプルS", label: "バレンシアガ Triple S" },
];

/**
 * アイテムカテゴリ
 */
export const ITEM_CATEGORIES = [
  "ジャケット",
  "コート",
  "シャツ",
  "ニット",
  "パンツ",
  "シューズ",
  "バッグ",
  "アクセサリー",
] as const;
