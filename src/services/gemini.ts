import { MarketAnalysis } from "@/types";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

/**
 * Geminiに市場分析を依頼するプロンプト
 */
function buildPrompt(query: string): string {
  return `あなたは古着・ブランド品の二次流通市場の専門アナリストです。
以下の検索クエリに対する市場分析データをJSON形式で生成してください。

検索クエリ: "${query}"

必ず以下のJSONスキーマに100%準拠してください。説明文やマークダウンは含めず、JSONのみを返してください。

{
  "pageTitle": "ブランド名 + アイテム名",
  "overview": "2〜3文の市場概要。現在の市場状況と価格帯の特徴を端的に。",
  "estimatedRange": {
    "min": 最安値（数値、円）,
    "max": 最高値（数値、円）,
    "median": 中央値（数値、円）,
    "currency": "JPY"
  },
  "liquidity": "HIGH" または "MEDIUM" または "LOW",
  "liquidityScore": 0〜100の数値,
  "resaleValueScore": 0〜100の数値,
  "marketInsights": ["市場の示唆1", "市場の示唆2", "市場の示唆3"],
  "tradeNotes": ["購入時の注意点1", "購入時の注意点2", "購入時の注意点3"],
  "suggestedKeywords": ["関連キーワード1", "関連キーワード2", "関連キーワード3"],
  "priceTrend": [
    {"date": "2024-09", "price": 価格},
    {"date": "2024-10", "price": 価格},
    {"date": "2024-11", "price": 価格},
    {"date": "2024-12", "price": 価格},
    {"date": "2025-01", "price": 価格}
  ],
  "priceDistribution": [
    {"range": "〜10,000円", "count": 件数},
    {"range": "10,001〜20,000円", "count": 件数},
    {"range": "20,001〜30,000円", "count": 件数},
    {"range": "30,001〜50,000円", "count": 件数},
    {"range": "50,001円〜", "count": 件数}
  ],
  "recentTransactions": [
    {"source": "メルカリ", "condition": "美品", "price": 価格},
    {"source": "ヤフオク", "condition": "良品", "price": 価格},
    {"source": "セカスト", "condition": "並", "price": 価格}
  ]
}

数値の整合性を保ってください（min <= median <= max）。
現実的な市場データを想定して生成してください。`;
}

/**
 * JSONレスポンスをパース・バリデート
 */
function parseGeminiResponse(text: string): MarketAnalysis | null {
  try {
    // JSONブロックを抽出（```json ... ``` or 直接JSON）
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || [
      null,
      text.trim(),
    ];
    const jsonStr = jsonMatch[1] || text.trim();

    const data = JSON.parse(jsonStr);

    // 必須フィールドの簡易バリデーション
    if (
      !data.pageTitle ||
      !data.estimatedRange ||
      !data.liquidity ||
      typeof data.liquidityScore !== "number" ||
      typeof data.resaleValueScore !== "number"
    ) {
      console.error("Missing required fields in Gemini response");
      return null;
    }

    return data as MarketAnalysis;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return null;
  }
}

/**
 * Gemini APIを呼び出して市場分析を取得
 */
export async function fetchMarketAnalysis(
  query: string,
  apiKey: string
): Promise<MarketAnalysis | null> {
  const prompt = buildPrompt(query);

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      console.error("Gemini API error:", response.status);
      return null;
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      console.error("Empty response from Gemini");
      return null;
    }

    return parseGeminiResponse(text);
  } catch (error) {
    console.error("Failed to fetch from Gemini:", error);
    return null;
  }
}

/**
 * モックデータ生成（開発用/フォールバック用）
 */
export function generateMockAnalysis(query: string): MarketAnalysis {
  const basePrice = Math.floor(Math.random() * 30000) + 15000;
  const variance = Math.floor(basePrice * 0.4);

  return {
    pageTitle: query,
    overview: `${query}の二次流通市場は安定した需要があり、状態による価格差が大きい傾向にあります。人気モデルは即売れする傾向があるため、良い出物を見つけた際は早めの判断をおすすめします。`,
    estimatedRange: {
      min: basePrice - variance,
      max: basePrice + variance * 2,
      median: basePrice,
      currency: "JPY",
    },
    liquidity: "MEDIUM",
    liquidityScore: Math.floor(Math.random() * 30) + 50,
    resaleValueScore: Math.floor(Math.random() * 25) + 60,
    marketInsights: [
      "直近3ヶ月で出品数が15%増加",
      "美品は即日〜3日で売約が多い",
      "オリジナル付属品ありで価格が20%上昇",
    ],
    tradeNotes: [
      "類似品・コピー品に注意（タグ・縫製を確認）",
      "サイズ表記がブランド独自の場合あり",
      "経年劣化しやすい素材の場合は状態を要確認",
    ],
    suggestedKeywords: [
      `${query.split(" ")[0]} ヴィンテージ`,
      `${query} 美品`,
      `${query.split(" ")[0]} レア`,
    ],
    priceTrend: [
      { date: "2024-09", price: basePrice - 2000 },
      { date: "2024-10", price: basePrice - 1000 },
      { date: "2024-11", price: basePrice + 500 },
      { date: "2024-12", price: basePrice + 1500 },
      { date: "2025-01", price: basePrice },
    ],
    priceDistribution: [
      { range: "〜10,000円", count: Math.floor(Math.random() * 10) + 5 },
      { range: "10,001〜20,000円", count: Math.floor(Math.random() * 20) + 15 },
      { range: "20,001〜30,000円", count: Math.floor(Math.random() * 15) + 10 },
      { range: "30,001〜50,000円", count: Math.floor(Math.random() * 10) + 5 },
      { range: "50,001円〜", count: Math.floor(Math.random() * 5) + 2 },
    ],
    recentTransactions: [
      {
        source: "メルカリ",
        condition: "美品",
        price: basePrice + Math.floor(variance * 0.5),
      },
      {
        source: "ヤフオク",
        condition: "良品",
        price: basePrice - Math.floor(variance * 0.2),
      },
      {
        source: "セカスト",
        condition: "並",
        price: basePrice - Math.floor(variance * 0.5),
      },
    ],
  };
}
