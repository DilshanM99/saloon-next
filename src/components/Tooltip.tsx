"use client";

import { useState } from "react";

interface TooltipProps{
    content: string;
    children: React.ReactNode;
}

export default function Tooltip({ content, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {/* Trigger element (e.g., info icon or button) */}
      <span className="cursor-help">{children}</span>
      {/* Floating Tooltip Bubble */}
      {isVisible && (
        <div 
          className="absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 rounded-lg text-xs leading-relaxed
                     bg-zinc-900 border border-zinc-800 text-zinc-300 shadow-xl shadow-black/50
                     animate-in fade-in slide-in-from-bottom-1 duration-200"
          role="tooltip"
        >
          {content}
          {/* Subtle Tip Pointer Arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-zinc-900" />
        </div>
      )}
    </div>
  );
}