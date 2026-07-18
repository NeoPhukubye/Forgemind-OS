"use client";

import { useState } from "react";

interface AgentCardProps {
  name: string;
  icon: string;
  taskName: string;
  status: string;
  content: string | null;
}

export function AgentCard({ name, icon, taskName, status, content }: AgentCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative pl-14">
      {/* Status indicator */}
      <div className="absolute left-3 top-4 z-10">
        {status === "completed" && (
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center">
            <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
        {status === "in_progress" && (
          <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          </div>
        )}
        {status === "pending" && (
          <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700" />
        )}
        {status === "failed" && (
          <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center">
            <svg className="w-3 h-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        )}
      </div>

      {/* Card */}
      <div
        className={`rounded-xl border transition-all duration-300 ${
          status === "completed"
            ? "bg-zinc-900/80 border-zinc-700 hover:border-zinc-600 cursor-pointer"
            : status === "in_progress"
            ? "bg-zinc-900/80 border-indigo-500/50 shadow-lg shadow-indigo-500/5"
            : "bg-zinc-900/40 border-zinc-800 opacity-50"
        }`}
        onClick={() => content && setExpanded(!expanded)}
      >
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl">{icon}</span>
            <div>
              <h3 className="text-sm font-medium text-zinc-200">{name}</h3>
              <p className="text-xs text-zinc-500">{taskName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {status === "in_progress" && (
              <span className="text-xs text-indigo-400 font-medium animate-pulse">Working...</span>
            )}
            {status === "completed" && content && (
              <svg
                className={`w-4 h-4 text-zinc-500 transition-transform ${expanded ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </div>
        </div>

        {/* Expanded content */}
        {expanded && content && (
          <div className="px-4 pb-4 border-t border-zinc-800">
            <div className="mt-3 prose prose-invert prose-sm max-w-none text-zinc-300 whitespace-pre-wrap text-xs font-mono leading-relaxed overflow-x-auto">
              {content}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
