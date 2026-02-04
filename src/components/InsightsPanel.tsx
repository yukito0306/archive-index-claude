"use client";

interface InsightsPanelProps {
  title: string;
  items: string[];
  variant?: "insight" | "note";
}

export function InsightsPanel({
  title,
  items,
  variant = "insight",
}: InsightsPanelProps) {
  const iconColors = {
    insight: "text-sky-500",
    note: "text-orange-500",
  };

  const icons = {
    insight: (
      <svg
        className="w-4 h-4 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    note: (
      <svg
        className="w-4 h-4 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
    ),
  };

  return (
    <div className="card rounded-2xl p-5">
      <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <span className={`mt-0.5 ${iconColors[variant]}`}>
              {icons[variant]}
            </span>
            <span className="text-zinc-600 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
