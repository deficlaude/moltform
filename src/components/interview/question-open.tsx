"use client";

import { useState } from "react";

interface Props {
  subtext?: string;
  required: boolean;
  onSubmit: (value: string) => void;
}

export function QuestionOpen({ subtext, required, onSubmit }: Props) {
  const [text, setText] = useState("");

  return (
    <div className="flex flex-col gap-4 w-full">
      {subtext && (
        <p className="mono-label">{subtext}</p>
      )}
      <textarea
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && text.trim()) {
            e.preventDefault();
            onSubmit(text.trim());
          }
        }}
        placeholder="Type your answer..."
        rows={4}
        className="w-full min-h-[120px] resize-none border border-grid/20 bg-white px-4 py-4 text-sm text-forest placeholder:text-grid/40 focus:outline-none focus:border-forest transition-colors font-mono"
      />
      <div className="flex items-center justify-between">
        <span className="mono-label">
          Shift+Enter for new line
        </span>
        <button
          onClick={() => onSubmit(text.trim())}
          disabled={required && !text.trim()}
          className="bg-forest text-paper px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
