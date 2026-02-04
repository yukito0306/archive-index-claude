import { SearchBar, TrendNodes } from "@/components";
import { TREND_NODES, POPULAR_BRANDS } from "@/constants";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold text-zinc-900">ARKES</span>
            <span className="text-[10px] text-zinc-400 font-medium tracking-wide bg-zinc-100 px-2 py-0.5 rounded-full">
              BETA
            </span>
          </div>
          <span className="text-xs text-zinc-500 tracking-wide">
            Archive Market Terminal
          </span>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-2xl -mt-16">
          {/* Logo */}
          <div className="text-center mb-10">
            <h1 className="text-6xl font-bold tracking-tight gradient-text mb-3">
              ARKES
            </h1>
            <p className="text-zinc-500 text-lg font-light">
              二次流通価格をデータで判断する
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-14">
            <SearchBar size="large" />
          </div>

          {/* Trend Nodes */}
          <div className="space-y-8">
            <TrendNodes nodes={TREND_NODES} title="Trend Nodes" />

            {/* Popular Brands */}
            <div>
              <h2 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                Popular Brands
              </h2>
              <div className="flex flex-wrap gap-2">
                {POPULAR_BRANDS.slice(0, 8).map((brand) => (
                  <a
                    key={brand.id}
                    href={`/analyze?q=${encodeURIComponent(brand.name)}`}
                    className="px-4 py-2 bg-white/60 hover:bg-orange-50 border border-zinc-200/60 hover:border-orange-300 rounded-xl text-sm text-zinc-600 hover:text-orange-600 shadow-sm hover:shadow transition-all"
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
      <footer className="border-t border-zinc-200/50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-zinc-400">
          <span className="font-medium">ARKES</span>
          <span className="text-zinc-300">Market data powered by AI</span>
        </div>
      </footer>
    </main>
  );
}
