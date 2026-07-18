"use client";

import { MissionEvent, AGENTS } from "@/lib/types";

interface AgentGraphProps {
  events: MissionEvent[];
}

export function AgentGraph({ events }: AgentGraphProps) {
  const completedAgents = new Set(
    events.filter((e) => e.status === "completed").map((e) => e.agent_name)
  );
  const activeAgent = events.filter((e) => e.status === "in_progress").pop()?.agent_name;

  // Arrange agents in a 2-row grid for the graph
  const topRow = AGENTS.slice(0, 5);
  const bottomRow = AGENTS.slice(5, 10);

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 mb-4">
      <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">
        Agent Collaboration Network
      </h3>
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
        {/* Top row */}
        <div className="flex justify-between items-center mb-2">
          {topRow.map((agent, i) => (
            <AgentNode
              key={agent.role}
              agent={agent}
              isActive={agent.name === activeAgent}
              isCompleted={completedAgents.has(agent.name)}
              index={i}
            />
          ))}
        </div>

        {/* Connection lines */}
        <div className="relative h-8 mx-8">
          <svg className="w-full h-full" preserveAspectRatio="none">
            {/* Horizontal connector top */}
            <line x1="10%" y1="0" x2="90%" y2="0" stroke="#3f3f46" strokeWidth="1" strokeDasharray="4 4" />
            {/* Vertical connectors */}
            {[10, 30, 50, 70, 90].map((x) => (
              <line key={x} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%" stroke="#3f3f46" strokeWidth="1" strokeDasharray="4 4" />
            ))}
            {/* Horizontal connector bottom */}
            <line x1="10%" y1="100%" x2="90%" y2="100%" stroke="#3f3f46" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
          {/* Center context bubble */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full">
            <span className="text-[10px] text-zinc-400 font-medium">Shared Context</span>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex justify-between items-center mt-2">
          {bottomRow.map((agent, i) => (
            <AgentNode
              key={agent.role}
              agent={agent}
              isActive={agent.name === activeAgent}
              isCompleted={completedAgents.has(agent.name)}
              index={i + 5}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AgentNode({
  agent,
  isActive,
  isCompleted,
}: {
  agent: (typeof AGENTS)[0];
  isActive: boolean;
  isCompleted: boolean;
  index: number;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-1 transition-all duration-300 ${
        isActive ? "scale-110" : isCompleted ? "opacity-100" : "opacity-40"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-300 ${
          isActive
            ? "bg-indigo-500/20 border-2 border-indigo-500 shadow-lg shadow-indigo-500/20"
            : isCompleted
            ? "bg-emerald-500/10 border border-emerald-500/50"
            : "bg-zinc-800 border border-zinc-700"
        }`}
      >
        {agent.icon}
      </div>
      <span className="text-[9px] text-zinc-500 text-center leading-tight max-w-[60px]">
        {agent.task_name}
      </span>
    </div>
  );
}
