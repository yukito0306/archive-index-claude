"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  defaultValue?: string;
  onSearch?: (query: string) => void;
  size?: "large" | "small";
}

export function SearchBar({
  defaultValue = "",
  onSearch,
  size = "large",
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (onSearch) {
        onSearch(query.trim());
      } else {
        router.push(`/analyze?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  const isLarge = size === "large";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ブランド名 + アイテム（例: PRADA ナイロンジャケット）"
          className={`w-full bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors ${
            isLarge ? "px-5 py-4 text-lg" : "px-4 py-2.5 text-sm"
          }`}
        />
        <button
          type="submit"
          className={`absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded transition-colors ${
            isLarge ? "px-6 py-2" : "px-4 py-1.5 text-sm"
          }`}
        >
          分析
        </button>
      </div>
    </form>
  );
}
