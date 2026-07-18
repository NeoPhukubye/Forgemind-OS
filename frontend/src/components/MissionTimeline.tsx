"use client";

import { MissionEvent, AGENTS } from "@/lib/types";
import { AgentCard } from "./AgentCard";

interface MissionTimelineProps {
  events: MissionEvent[];
  completed: boolean;
}

export function MissionTimeline({ events, completed }: MissionTimelineProps) {
  const agentStates = AGENTS.map((agent) => {
    const agentEvents = events.filter((e) => e.agent_name === agent.name);
    const lastEvent = agentEvents[agentEvents.length - 1];
    return {
      ...agent,
      status: lastEvent?.status || "pending",
      content: lastEvent?.content || null,
    };
  });

  const completedCount = agentStates.filter((a) => a.status === "completed").length;
  const progress = (completedCount / AGENTS.length) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-zinc-400">
            {completed ? "Mission Complete" : "Mission in Progress"}
          </span>
          <span className="text-sm font-mono text-zinc-400">
            {completedCount}/{AGENTS.length} agents
          </span>
        </div>
        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Agent timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-zinc-800" />

        <div className="space-y-4">
          {agentStates.map((agent) => (
            <AgentCard
              key={agent.role}
              name={agent.name}
              icon={agent.icon}
              taskName={agent.task_name}
              status={agent.status}
              content={agent.content}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
