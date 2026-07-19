"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { MissionEvent, AGENTS } from "@/lib/types";
import { AgentCard } from "./AgentCard";
import { Download, CheckCircle2, Loader2 } from "lucide-react";

interface MissionTimelineProps {
  events: MissionEvent[];
  completed: boolean;
  onExport?: () => void;
}

export function MissionTimeline({ events, completed, onExport }: MissionTimelineProps) {
  const agentStates = useMemo(() => {
    return AGENTS.map((agent) => {
      const agentEvents = events.filter((e) => e.agent_name === agent.name);
      const statusEvents = agentEvents.filter((e) => !e.chunk || e.status !== "in_progress" || e.content);
      const lastStatusEvent = statusEvents[statusEvents.length - 1];
      const status = lastStatusEvent?.status || "pending";

      const completedEvent = agentEvents.find((e) => e.status === "completed" && e.content);
      const finalContent = completedEvent?.content || null;

      let streamingContent = "";
      if (status === "in_progress") {
        for (const e of agentEvents) {
          if (e.chunk) streamingContent += e.chunk;
        }
      }

      // Get timing
      const firstEvent = agentEvents[0];
      const lastEvent = agentEvents[agentEvents.length - 1];

      return {
        ...agent,
        status,
        content: finalContent,
        streamingContent: streamingContent || null,
        startTime: firstEvent?.timestamp || null,
        endTime: status === "completed" ? lastEvent?.timestamp || null : null,
      };
    });
  }, [events]);

  const completedCount = agentStates.filter((a) => a.status === "completed").length;
  const progress = (completedCount / AGENTS.length) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {!completed ? (
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
              <span className="text-sm font-medium text-zinc-300">Mission in Progress</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Mission Complete</span>
            </div>
          )}
          <span className="text-xs font-mono text-zinc-600">
            {completedCount}/{AGENTS.length}
          </span>
        </div>

        {completed && onExport && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 hover:border-zinc-600 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export Project
          </motion.button>
        )}
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-full"
          />
        </div>
      </div>

      {/* Agent timeline */}
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-zinc-700 via-zinc-800 to-transparent" />

        <div className="space-y-3">
          {agentStates.map((agent, i) => (
            <motion.div
              key={agent.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <AgentCard
                name={agent.name}
                icon={agent.icon}
                taskName={agent.task_name}
                status={agent.status}
                content={agent.content}
                streamingContent={agent.streamingContent}
                startTime={agent.startTime}
                endTime={agent.endTime}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
