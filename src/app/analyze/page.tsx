"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  SearchBar,
  TrendNodes,
  MarketplaceConnector,
  ScoreGauge,
  PriceTrendChart,
  PriceDistributionChart,
  FairValuePanel,
  LiquidityPanel,
  RecentTransactions,
  InsightsPanel,
} from "@/components";
import { MarketAnalysis, MarketAnalysisResponse } from "@/types";
import { TREND_NODES } from "@/constants";

function AnalyzeContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [data, setData] = useState<MarketAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalysis = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/analyze?q=${encodeURIComponent(searchQuery)}`
      );
      const result: MarketAnalysisResponse = await response.json();

      if (result.success && result.data) {
        setData(result.data);
      } else {
        setError(result.error || "データの取得に失敗しました");
      }
    } catch {
      setError("ネットワークエラーが発生しました");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (query) {
      fetchAnalysis(query);
    }
  }, [query, fetchAnalysis]);

  const handleRetry = () => {
    if (query) {
      fetchAnalysis(query);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
          <Link
            href="/"
            className="text-xl font-semibold text-zinc-900 hover:text-orange-600 transition-colors"
          >
            ARKES
          </Link>
          <div className="flex-1 max-w-xl">
            <SearchBar defaultValue={query} size="small" />
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Loading state */}
          {loading && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="w-14 h-14 border-4 border-zinc-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-zinc-400 font-light">
                  市場データを分析中...
                </p>
              </div>
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <p className="text-rose-500 mb-4">{error}</p>
                <button
                  onClick={handleRetry}
                  className="btn-primary px-6 py-2.5 text-white rounded-xl font-medium"
                >
                  リトライ
                </button>
              </div>
            </div>
          )}

          {/* Dashboard */}
          {data && !loading && (
            <div className="grid grid-cols-12 gap-5">
              {/* Left column - Main data */}
              <div className="col-span-12 lg:col-span-9 space-y-5">
                {/* Title & Overview */}
                <div className="card rounded-2xl p-6">
                  <h1 className="text-2xl font-bold text-zinc-900 mb-2 tracking-tight">
                    {data.pageTitle}
                  </h1>
                  <p className="text-zinc-500 leading-relaxed">
                    {data.overview}
                  </p>
                </div>

                {/* Top metrics row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <FairValuePanel range={data.estimatedRange} />
                  <LiquidityPanel
                    level={data.liquidity}
                    score={data.liquidityScore}
                  />
                  <div className="card rounded-2xl p-5">
                    <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-5">
                      Scores
                    </h3>
                    <div className="flex justify-around">
                      <ScoreGauge
                        score={data.resaleValueScore}
                        label="Resale Value"
                        size="small"
                      />
                      <ScoreGauge
                        score={data.liquidityScore}
                        label="Liquidity"
                        size="small"
                      />
                    </div>
                  </div>
                </div>

                {/* Charts row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <PriceTrendChart data={data.priceTrend} />
                  <PriceDistributionChart data={data.priceDistribution} />
                </div>

                {/* Insights row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InsightsPanel
                    title="Market Insights"
                    items={data.marketInsights}
                    variant="insight"
                  />
                  <InsightsPanel
                    title="Trade Notes"
                    items={data.tradeNotes}
                    variant="note"
                  />
                </div>

                {/* Recent transactions */}
                <RecentTransactions transactions={data.recentTransactions} />

                {/* Suggested keywords */}
                {data.suggestedKeywords.length > 0 && (
                  <div className="card rounded-2xl p-5">
                    <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                      Related Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {data.suggestedKeywords.map((keyword, index) => (
                        <Link
                          key={index}
                          href={`/analyze?q=${encodeURIComponent(keyword)}`}
                          className="px-4 py-2 bg-zinc-50/50 hover:bg-orange-50 border border-zinc-200/60 hover:border-orange-300 rounded-xl text-sm text-zinc-600 hover:text-orange-600 transition-all"
                        >
                          {keyword}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right column - Sidebar */}
              <div className="col-span-12 lg:col-span-3 space-y-5">
                <MarketplaceConnector query={query} />
                <div className="card rounded-2xl p-5">
                  <TrendNodes
                    nodes={TREND_NODES.slice(0, 5)}
                    title="Recent Nodes"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!query && !loading && (
            <div className="flex items-center justify-center h-96">
              <p className="text-zinc-400 font-light">
                検索クエリを入力してください
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-14 h-14 border-4 border-zinc-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-zinc-400 font-light">読み込み中...</p>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <AnalyzeContent />
    </Suspense>
  );
}
