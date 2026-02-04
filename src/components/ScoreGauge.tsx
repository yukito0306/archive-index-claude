"use client";

interface ScoreGaugeProps {
  score: number;
  label: string;
  size?: "small" | "medium";
}

export function ScoreGauge({ score, label, size = "medium" }: ScoreGaugeProps) {
  const radius = size === "medium" ? 45 : 35;
  const strokeWidth = size === "medium" ? 8 : 6;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const viewBoxSize = (radius + strokeWidth) * 2;

  const getScoreColor = (score: number) => {
    if (score >= 70) return "#22c55e"; // green-500
    if (score >= 40) return "#f97316"; // orange-500
    return "#ef4444"; // red-500
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg
          width={viewBoxSize}
          height={viewBoxSize}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            fill="none"
            stroke={getScoreColor(score)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`font-bold text-gray-800 ${size === "medium" ? "text-2xl" : "text-lg"}`}
          >
            {score}
          </span>
        </div>
      </div>
      <span className="text-xs text-gray-500 mt-2">{label}</span>
    </div>
  );
}
