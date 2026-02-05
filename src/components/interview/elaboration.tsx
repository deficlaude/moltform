"use client";

import { useState } from "react";

interface Props {
  prompt: string;
  onSubmit: (text: string | null) => void;
}

export function Elaboration({ prompt, onSubmit }: Props) {
  const [text, setText] = useState("");

  return (
    <div className="flex flex-col gap-4 w-full animate-question-enter">
      <div className="border border-forest/20 bg-forest/5 p-6">
        <p className="text-sm text-forest font-medium">{prompt}</p>
      </div>
      <textarea
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Optional — skip if nothing comes to mind"
        rows={3}
        className="w-full min-h-[100px] resize-none border border-grid/20 bg-white px-4 py-4 text-sm text-forest placeholder:text-grid/40 focus:outline-none focus:border-forest transition-colors font-mono"
      />
      <div className="flex gap-2">
        <button
          onClick={() => onSubmit(null)}
          className="flex-1 border border-grid/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-grid hover:border-forest hover:text-forest transition-colors"
        >
          Skip
        </button>
        <button
          onClick={() => onSubmit(text.trim() || null)}
          className="flex-1 bg-forest text-paper px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light active:scale-[0.99] transition-colors"
        >
          {text.trim() ? "Add" : "Skip"}
        </button>
      </div>
    </div>
  );
}
