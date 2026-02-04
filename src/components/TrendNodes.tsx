"use client";

import Link from "next/link";
import { SearchNode } from "@/types";

interface TrendNodesProps {
  nodes: SearchNode[];
  title?: string;
}

export function TrendNodes({ nodes, title = "Trend Nodes" }: TrendNodesProps) {
  return (
    <div>
      <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        {title}
      </h2>
      <div className="flex flex-wrap gap-2">
        {nodes.map((node, index) => (
          <Link
            key={index}
            href={`/analyze?q=${encodeURIComponent(node.query)}`}
            className="px-3 py-1.5 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-300 rounded text-sm text-gray-700 hover:text-orange-600 transition-colors"
          >
            {node.label || node.query}
          </Link>
        ))}
      </div>
    </div>
  );
}
