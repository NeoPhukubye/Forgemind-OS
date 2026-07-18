"use client";

import { useState, useEffect, useRef } from "react";

interface AgentCardProps {
  name: string;
  icon: string;
  taskName: string;
  status: string;
  content: string | null;
  streamingContent: string | null;
}

export function AgentCard({ name, icon, taskName, status, content, streamingContent }: AgentCardProps) {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Auto-expand when streaming starts
  useEffect(() => {
    if (status === "in_progress" && streamingContent) {
      setExpanded(true);
    }
  }, [status, streamingContent]);

  // Auto-scroll streaming content
  useEffect(() => {
    if (contentRef.current && streamingContent) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [streamingContent]);

  const displayContent = status === "in_progress" ? streamingContent : content;
  const hasContent = !!displayContent;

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
            : status === "failed"
            ? "bg-zinc-900/80 border-red-500/50"
            : "bg-zinc-900/40 border-zinc-800 opacity-50"
        }`}
        onClick={() => {
          if (hasContent) setExpanded(!expanded);
        }}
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
            {status === "in_progress" && !streamingContent && (
              <span className="text-xs text-indigo-400 font-medium animate-pulse">Thinking...</span>
            )}
            {status === "in_progress" && streamingContent && (
              <span className="text-xs text-indigo-400 font-medium">
                <span className="animate-pulse">Streaming</span>
              </span>
            )}
            {hasContent && (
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
        {expanded && hasContent && (
          <div className="px-4 pb-4 border-t border-zinc-800">
            <div
              ref={contentRef}
              className="mt-3 max-h-[400px] overflow-y-auto prose prose-invert prose-sm max-w-none text-zinc-300 whitespace-pre-wrap text-xs font-mono leading-relaxed overflow-x-auto"
            >
              {displayContent}
              {status === "in_progress" && (
                <span className="inline-block w-2 h-4 bg-indigo-400 animate-pulse ml-0.5" />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
