import { NextRequest, NextResponse } from "next/server";
import { fetchMarketAnalysis, generateMockAnalysis } from "@/services/gemini";
import { MarketAnalysisResponse } from "@/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q");

  if (!query || query.trim() === "") {
    return NextResponse.json<MarketAnalysisResponse>(
      { success: false, error: "検索クエリが必要です" },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  // Gemini APIキーがある場合はAI生成、なければモックデータ
  if (apiKey) {
    const analysis = await fetchMarketAnalysis(query, apiKey);

    if (analysis) {
      return NextResponse.json<MarketAnalysisResponse>({
        success: true,
        data: analysis,
      });
    }

    // Gemini失敗時はモックにフォールバック
    console.warn("Gemini API failed, falling back to mock data");
  }

  // モックデータを返却
  const mockData = generateMockAnalysis(query);
  return NextResponse.json<MarketAnalysisResponse>({
    success: true,
    data: mockData,
  });
}
