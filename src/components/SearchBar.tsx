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
  const [isFocused, setIsFocused] = useState(false);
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
      <div
        className={`relative rounded-2xl transition-all duration-300 ${
          isFocused
            ? "shadow-lg shadow-orange-500/10"
            : "shadow-md shadow-zinc-200/50"
        }`}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="ブランド名 + アイテム（例: PRADA ナイロンジャケット）"
          className={`w-full bg-white/80 backdrop-blur-sm border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-400/50 placeholder:text-zinc-400 ${
            isLarge ? "px-6 py-5 text-lg" : "px-5 py-3 text-sm"
          }`}
        />
        <button
          type="submit"
          className={`absolute right-2 top-1/2 -translate-y-1/2 btn-primary text-white font-medium rounded-xl ${
            isLarge ? "px-7 py-2.5" : "px-5 py-2 text-sm"
          }`}
        >
          分析
        </button>
      </div>
    </form>
  );
}
