"use client";

import { useState } from "react";

interface Props {
  scaleLabels?: { low: string; high: string };
  onSubmit: (value: string) => void;
}

export function QuestionScale({ scaleLabels, onSubmit }: Props) {
  const [value, setValue] = useState(5);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Scale buttons */}
      <div className="flex gap-px">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setValue(n)}
            className={`flex-1 py-3 font-mono text-xs transition-colors border-t border-b first:border-l last:border-r ${
              n === value
                ? "bg-forest text-paper border-forest"
                : n <= value
                  ? "bg-forest/10 text-forest border-grid/20"
                  : "bg-white text-grid/60 border-grid/20 hover:bg-paper hover:text-forest"
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="flex items-end justify-between">
        <span className="max-w-[35%] mono-label">
          {scaleLabels?.low || "1"}
        </span>
        <span className="text-4xl font-bold text-forest font-display">
          {value}
        </span>
        <span className="max-w-[35%] text-right mono-label">
          {scaleLabels?.high || "10"}
        </span>
      </div>

      <button
        onClick={() => onSubmit(String(value))}
        className="bg-forest text-paper px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light active:scale-[0.99] transition-colors"
      >
        Continue
      </button>
    </div>
  );
}
