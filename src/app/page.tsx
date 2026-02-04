import { SearchBar, TrendNodes } from "@/components";
import { TREND_NODES, POPULAR_BRANDS } from "@/constants";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">ARKES</span>
            <span className="text-xs text-gray-400 font-mono">v0.1__TEST</span>
          </div>
          <span className="text-xs text-gray-500 font-mono">
            Archive Market Terminal
          </span>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-2xl -mt-20">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
              ARKES
            </h1>
            <p className="text-gray-500 mt-2">
              二次流通価格をデータで判断する
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-12">
            <SearchBar size="large" />
          </div>

          {/* Trend Nodes */}
          <div className="space-y-6">
            <TrendNodes nodes={TREND_NODES} title="Trend Nodes" />

            {/* Popular Brands */}
            <div>
              <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                Popular Brands
              </h2>
              <div className="flex flex-wrap gap-2">
                {POPULAR_BRANDS.slice(0, 8).map((brand) => (
                  <a
                    key={brand.id}
                    href={`/analyze?q=${encodeURIComponent(brand.name)}`}
                    className="px-3 py-1.5 bg-white hover:bg-orange-50 border border-gray-200 hover:border-orange-300 rounded text-sm text-gray-600 hover:text-orange-600 transition-colors"
                  >
                    {brand.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between text-xs text-gray-400">
          <span>ARKES - Archive Index</span>
          <span className="font-mono">Market data powered by AI</span>
        </div>
      </footer>
    </main>
  );
}
