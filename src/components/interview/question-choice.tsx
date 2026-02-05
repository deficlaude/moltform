"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";

interface Props {
  options: string[];
  allowOther?: boolean;
  onSelect: (value: string) => void;
}

export function QuestionChoice({ options, allowOther, onSelect }: Props) {
  const [otherText, setOtherText] = useState("");
  const [showOther, setShowOther] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  function handleSelect(opt: string, idx: number) {
    setSelectedIdx(idx);
    setTimeout(() => onSelect(opt), 160);
  }

  // Keyboard shortcuts: A-Z keys select options
  useEffect(() => {
    if (showOther) return; // Don't capture keys when typing
    function handleKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const idx = e.key.toUpperCase().charCodeAt(0) - 65;
      if (idx >= 0 && idx < options.length) {
        handleSelect(options[idx], idx);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [options, showOther]);

  return (
    <div className="flex flex-col gap-2 w-full">
      {options.map((opt, i) => (
        <button
          key={opt}
          onClick={() => handleSelect(opt, i)}
          className={`group flex items-center gap-3 border bg-white px-5 py-4 text-left transition-all hover:border-forest active:scale-[0.99] ${
            selectedIdx === i
              ? "border-forest bg-forest/5"
              : "border-grid/20"
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[10px] transition-colors ${
              selectedIdx === i
                ? "border-forest bg-forest text-paper"
                : "border-grid/30 text-grid/60 group-hover:border-forest group-hover:text-forest"
            }`}
          >
            {String.fromCharCode(65 + i)}
          </span>
          <span className="text-sm text-forest">{opt}</span>
        </button>
      ))}
      {allowOther && !showOther && (
        <button
          onClick={() => setShowOther(true)}
          className="flex items-center gap-3 border border-dashed border-grid/30 bg-white px-5 py-4 text-left text-grid/60 transition-all hover:border-forest hover:text-forest"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-grid/30 font-mono text-[10px]">
            +
          </span>
          <span className="text-sm">Other</span>
        </button>
      )}
      {showOther && (
        <div className="flex gap-2">
          <Input
            autoFocus
            placeholder="Type your answer..."
            value={otherText}
            onChange={(e) => setOtherText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && otherText.trim())
                onSelect(otherText.trim());
            }}
            className="flex-1 border-grid/20 focus:border-forest"
          />
          <button
            onClick={() => otherText.trim() && onSelect(otherText.trim())}
            disabled={!otherText.trim()}
            className="bg-forest text-paper px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-forest-light disabled:opacity-40"
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}
