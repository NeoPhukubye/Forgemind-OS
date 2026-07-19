"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChevronDown, Check, Loader2, AlertCircle, Clock } from "lucide-react";

interface AgentCardProps {
  name: string;
  icon: string;
  taskName: string;
  status: string;
  content: string | null;
  streamingContent: string | null;
  startTime?: string | null;
  endTime?: string | null;
}

export function AgentCard({
  name,
  icon,
  taskName,
  status,
  content,
  streamingContent,
  startTime,
  endTime,
}: AgentCardProps) {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [elapsed, setElapsed] = useState<string | null>(null);

  useEffect(() => {
    if (status === "in_progress" && streamingContent) {
      setExpanded(true);
    }
  }, [status, streamingContent]);

  useEffect(() => {
    if (contentRef.current && streamingContent) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [streamingContent]);

  // Elapsed time tracker
  useEffect(() => {
    if (status !== "in_progress" || !startTime) return;
    const start = new Date(startTime).getTime();
    const interval = setInterval(() => {
      const seconds = Math.floor((Date.now() - start) / 1000);
      setElapsed(`${seconds}s`);
    }, 1000);
    return () => clearInterval(interval);
  }, [status, startTime]);

  useEffect(() => {
    if (status === "completed" && startTime && endTime) {
      const seconds = Math.floor(
        (new Date(endTime).getTime() - new Date(startTime).getTime()) / 1000
      );
      setElapsed(`${seconds}s`);
    }
  }, [status, startTime, endTime]);

  const displayContent = status === "in_progress" ? streamingContent : content;
  const hasContent = !!displayContent;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="relative pl-14"
    >
      {/* Timeline node */}
      <div className="absolute left-3 top-4 z-10">
        {status === "completed" && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center"
          >
            <Check className="w-3 h-3 text-emerald-400" />
          </motion.div>
        )}
        {status === "in_progress" && (
          <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center">
            <Loader2 className="w-3 h-3 text-indigo-400 animate-spin" />
          </div>
        )}
        {status === "pending" && (
          <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700" />
        )}
        {status === "failed" && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center"
          >
            <AlertCircle className="w-3 h-3 text-red-400" />
          </motion.div>
        )}
      </div>

      {/* Card */}
      <motion.div
        layout
        className={`rounded-xl border transition-all duration-300 overflow-hidden ${
          status === "completed"
            ? "bg-zinc-900/60 border-zinc-700/50 hover:border-zinc-600 cursor-pointer"
            : status === "in_progress"
            ? "bg-zinc-900/80 border-indigo-500/40 shadow-lg shadow-indigo-500/5"
            : status === "failed"
            ? "bg-zinc-900/60 border-red-500/30"
            : "bg-zinc-900/20 border-zinc-800/50 opacity-40"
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
          <div className="flex items-center gap-3">
            {elapsed && (
              <span className="flex items-center gap-1 text-[11px] text-zinc-500 font-mono">
                <Clock className="w-3 h-3" />
                {elapsed}
              </span>
            )}
            {status === "in_progress" && !streamingContent && (
              <span className="text-xs text-indigo-400 font-medium animate-pulse">Thinking...</span>
            )}
            {status === "in_progress" && streamingContent && (
              <span className="flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                Streaming
              </span>
            )}
            {hasContent && (
              <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="w-4 h-4 text-zinc-500" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Expanded content with markdown */}
        <AnimatePresence>
          {expanded && hasContent && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 border-t border-zinc-800/50">
                <div
                  ref={contentRef}
                  className="mt-3 max-h-[500px] overflow-y-auto prose prose-invert prose-sm max-w-none
                    prose-headings:text-zinc-200 prose-headings:font-semibold prose-headings:mt-4 prose-headings:mb-2
                    prose-p:text-zinc-400 prose-p:leading-relaxed
                    prose-li:text-zinc-400
                    prose-code:text-indigo-300 prose-code:bg-zinc-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                    prose-pre:bg-zinc-800/80 prose-pre:border prose-pre:border-zinc-700/50
                    prose-table:text-xs
                    prose-th:text-zinc-300 prose-th:border-zinc-700
                    prose-td:text-zinc-400 prose-td:border-zinc-700
                    prose-strong:text-zinc-200
                    prose-a:text-indigo-400
                    text-sm"
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {displayContent || ""}
                  </ReactMarkdown>
                  {status === "in_progress" && (
                    <span className="inline-block w-2 h-4 bg-indigo-400 animate-pulse ml-0.5 rounded-sm" />
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
