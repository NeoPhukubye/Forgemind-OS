"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MissionEvent, AGENTS } from "@/lib/types";

interface AgentGraphProps {
  events: MissionEvent[];
}

export function AgentGraph({ events }: AgentGraphProps) {
  const completedAgents = useMemo(
    () => new Set(events.filter((e) => e.status === "completed").map((e) => e.agent_name)),
    [events]
  );
  const activeAgent = useMemo(
    () => events.filter((e) => e.status === "in_progress").pop()?.agent_name,
    [events]
  );

  const activeIndex = AGENTS.findIndex((a) => a.name === activeAgent);

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
        <h3 className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
          Agent Network
        </h3>
      </div>

      <div className="relative bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-6 overflow-hidden">
        {/* Animated background pulse for active state */}
        <AnimatePresence>
          {activeAgent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-r from-indigo-500/[0.02] to-purple-500/[0.02]"
            />
          )}
        </AnimatePresence>

        {/* Connection lines - SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.6" />
              <stop offset="50%" stopColor="rgb(168, 85, 247)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="completedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Agent nodes in a circular/arc layout */}
        <div className="relative flex items-center justify-center">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {AGENTS.map((agent, i) => {
              const isActive = agent.name === activeAgent;
              const isCompleted = completedAgents.has(agent.name);
              const isPending = !isActive && !isCompleted;

              return (
                <motion.div
                  key={agent.role}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{
                    opacity: 1,
                    scale: isActive ? 1.15 : 1,
                  }}
                  transition={{
                    delay: i * 0.05,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  className="relative flex flex-col items-center"
                >
                  {/* Active glow ring */}
                  {isActive && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -inset-2 rounded-2xl bg-indigo-500/20 blur-md"
                    />
                  )}

                  {/* Node */}
                  <div
                    className={`relative w-12 h-12 rounded-xl flex items-center justify-center text-lg transition-all duration-500 ${
                      isActive
                        ? "bg-indigo-500/20 border-2 border-indigo-400 shadow-lg shadow-indigo-500/30"
                        : isCompleted
                        ? "bg-emerald-500/10 border border-emerald-500/40"
                        : "bg-zinc-800/50 border border-zinc-700/50"
                    }`}
                  >
                    <span className={isPending ? "opacity-40 grayscale" : ""}>
                      {agent.icon}
                    </span>

                    {/* Completed checkmark */}
                    {isCompleted && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center"
                      >
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    )}

                    {/* Active spinner */}
                    {isActive && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute -inset-[3px] rounded-xl border-2 border-transparent border-t-indigo-400"
                      />
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`mt-1.5 text-[9px] font-medium text-center leading-tight max-w-[70px] transition-colors duration-300 ${
                      isActive ? "text-indigo-300" : isCompleted ? "text-emerald-400/70" : "text-zinc-400"
                    }`}
                  >
                    {agent.task_name}
                  </span>

                  {/* Data flow indicator between nodes */}
                  {i < AGENTS.length - 1 && (
                    <div className="hidden" /> 
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Central context hub */}
        <motion.div
          animate={{
            boxShadow: activeAgent
              ? ["0 0 20px rgba(99,102,241,0.1)", "0 0 40px rgba(99,102,241,0.2)", "0 0 20px rgba(99,102,241,0.1)"]
              : "none",
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-4 mx-auto w-fit px-4 py-1.5 bg-zinc-800/60 border border-zinc-700/50 rounded-full flex items-center gap-2"
        >
          <div className={`w-1.5 h-1.5 rounded-full ${activeAgent ? "bg-indigo-400 animate-pulse" : "bg-zinc-600"}`} />
          <span className="text-[10px] text-zinc-400 font-medium">
            {activeAgent
              ? `Shared Context \u2022 ${completedAgents.size} outputs merged`
              : completedAgents.size === AGENTS.length
              ? "All agents complete \u2022 Project ready"
              : "Waiting to start..."}
          </span>
        </motion.div>

        {/* Progress arc */}
        <div className="mt-4 flex items-center gap-1 justify-center">
          {AGENTS.map((agent, i) => (
            <motion.div
              key={`bar-${agent.role}`}
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: 1,
                backgroundColor: completedAgents.has(agent.name)
                  ? "rgb(16, 185, 129)"
                  : agent.name === activeAgent
                  ? "rgb(99, 102, 241)"
                  : "rgb(39, 39, 42)",
              }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="h-1 flex-1 rounded-full origin-left max-w-[40px]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
