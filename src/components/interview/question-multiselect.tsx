"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Check } from "@phosphor-icons/react";

interface Props {
  options: string[];
  allowOther?: boolean;
  onSubmit: (values: string[]) => void;
}

export function QuestionMultiselect({ options, allowOther, onSubmit }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [otherText, setOtherText] = useState("");
  const [showOther, setShowOther] = useState(false);

  function toggle(opt: string) {
    const next = new Set(selected);
    if (next.has(opt)) next.delete(opt);
    else next.add(opt);
    setSelected(next);
  }

  function addOther() {
    if (otherText.trim()) {
      const next = new Set(selected);
      next.add(otherText.trim());
      setSelected(next);
      setOtherText("");
      setShowOther(false);
    }
  }

  return (
    <div className="flex flex-col gap-2 w-full">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => toggle(opt)}
          className={`flex items-center gap-3 border bg-white px-5 py-4 text-left transition-all active:scale-[0.99] ${
            selected.has(opt)
              ? "border-forest bg-forest/5"
              : "border-grid/20 hover:border-forest"
          }`}
        >
          <div
            className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
              selected.has(opt)
                ? "border-forest bg-forest"
                : "border-grid/30"
            }`}
          >
            {selected.has(opt) && <Check size={10} weight="bold" className="text-paper" />}
          </div>
          <span className="text-sm text-forest">{opt}</span>
        </button>
      ))}
      {allowOther && !showOther && (
        <button
          onClick={() => setShowOther(true)}
          className="flex items-center gap-3 border border-dashed border-grid/30 bg-white px-5 py-4 text-left text-grid/60 transition-all hover:border-forest hover:text-forest"
        >
          <div className="flex h-4 w-4 shrink-0 items-center justify-center border border-grid/30">
            <span className="text-[10px]">+</span>
          </div>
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
              if (e.key === "Enter") addOther();
            }}
            className="border-grid/20 focus:border-forest"
          />
          <button
            onClick={addOther}
            disabled={!otherText.trim()}
            className="border border-grid/20 bg-white px-4 py-2 font-mono text-xs uppercase tracking-widest text-forest hover:bg-paper disabled:opacity-40"
          >
            Add
          </button>
        </div>
      )}
      <button
        onClick={() => onSubmit(Array.from(selected))}
        disabled={selected.size === 0}
        className="mt-3 bg-forest text-paper px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Continue ({selected.size} selected)
      </button>
    </div>
  );
}
