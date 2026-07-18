"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useMissionStream } from "@/lib/useMissionStream";
import { MissionTimeline } from "@/components/MissionTimeline";
import { AgentGraph } from "@/components/AgentGraph";

function MissionContent() {
  const searchParams = useSearchParams();
  const missionId = searchParams.get("id");
  const { events, completed } = useMissionStream(missionId);

  if (!missionId) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-500">
        No mission ID provided
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col bg-zinc-950 px-6 py-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto w-full mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold text-zinc-100">ForgeMind OS</h1>
        </div>
        <div className="flex items-center gap-2 mt-3">
          {!completed && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Live
            </span>
          )}
          {completed && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Complete
            </span>
          )}
          <span className="text-xs text-zinc-600 font-mono">{missionId}</span>
        </div>
      </div>

      {/* Collaboration Graph */}
      <AgentGraph events={events} />

      {/* Timeline */}
      <MissionTimeline events={events} completed={completed} />
    </main>
  );
}

export default function MissionPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center bg-zinc-950 text-zinc-500">
        Loading mission...
      </div>
    }>
      <MissionContent />
    </Suspense>
  );
}
