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
      <h2 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
        {title}
      </h2>
      <div className="flex flex-wrap gap-2">
        {nodes.map((node, index) => (
          <Link
            key={index}
            href={`/analyze?q=${encodeURIComponent(node.query)}`}
            className="px-4 py-2 bg-white/60 hover:bg-orange-50 border border-zinc-200/60 hover:border-orange-300 rounded-xl text-sm text-zinc-600 hover:text-orange-600 shadow-sm hover:shadow transition-all"
          >
            {node.label || node.query}
          </Link>
        ))}
      </div>
    </div>
  );
}
