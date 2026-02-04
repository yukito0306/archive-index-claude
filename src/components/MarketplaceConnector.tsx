"use client";

import { MARKETPLACE_PLATFORMS, buildMarketplaceUrl } from "@/constants";

interface MarketplaceConnectorProps {
  query: string;
}

export function MarketplaceConnector({ query }: MarketplaceConnectorProps) {
  const categoryLabels = {
    ctoc: "C2C",
    auction: "オークション",
    shop: "ショップ",
  };

  const groupedPlatforms = MARKETPLACE_PLATFORMS.reduce(
    (acc, platform) => {
      if (!acc[platform.category]) {
        acc[platform.category] = [];
      }
      acc[platform.category].push(platform);
      return acc;
    },
    {} as Record<string, typeof MARKETPLACE_PLATFORMS>
  );

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Marketplace Connector
      </h3>
      <div className="space-y-4">
        {Object.entries(groupedPlatforms).map(([category, platforms]) => (
          <div key={category}>
            <span className="text-xs text-gray-400 mb-2 block">
              {categoryLabels[category as keyof typeof categoryLabels]}
            </span>
            <div className="space-y-1">
              {platforms.map((platform) => (
                <a
                  key={platform.id}
                  href={buildMarketplaceUrl(platform, query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2 bg-gray-50 hover:bg-orange-50 rounded text-sm transition-colors group"
                >
                  <span className="text-gray-700 group-hover:text-orange-600">
                    {platform.name}
                  </span>
                  <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-orange-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
