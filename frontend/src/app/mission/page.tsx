"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback } from "react";
import { motion } from "framer-motion";
import { useMissionStream } from "@/lib/useMissionStream";
import { MissionTimeline } from "@/components/MissionTimeline";
import { AgentGraph } from "@/components/AgentGraph";
import { ArrowLeft, Zap } from "lucide-react";
import Link from "next/link";

function MissionContent() {
  const searchParams = useSearchParams();
  const missionId = searchParams.get("id");
  const { events, completed } = useMissionStream(missionId);

  const handleExport = useCallback(() => {
    // Gather all completed agent outputs
    const outputs = events
      .filter((e) => e.status === "completed" && e.content)
      .map((e) => `# ${e.agent_name} — ${e.task_name}\n\n${e.content}`)
      .join("\n\n---\n\n");

    const fullDocument = `# ForgeMind OS — Mission Output\n\nMission ID: ${missionId}\nGenerated: ${new Date().toISOString()}\n\n---\n\n${outputs}`;

    // Create and download as markdown
    const blob = new Blob([fullDocument], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `forgemind-${missionId}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }, [events, missionId]);

  if (!missionId) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-500">
        No mission ID provided
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col bg-zinc-950 px-6 py-8 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-900/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                New Mission
              </Link>
              <div className="h-4 w-px bg-zinc-800" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <h1 className="text-base font-semibold text-zinc-100">ForgeMind OS</h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {!completed && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  Live
                </span>
              )}
              {completed && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Complete
                </span>
              )}
              <span className="text-[11px] text-zinc-600 font-mono">{missionId}</span>
            </div>
          </div>
        </motion.div>

        {/* Agent collaboration graph */}
        <AgentGraph events={events} />

        {/* Timeline with export */}
        <MissionTimeline events={events} completed={completed} onExport={handleExport} />
      </div>
    </main>
  );
}

export default function MissionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex flex-col items-center justify-center bg-zinc-950 gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 rounded-full border-2 border-zinc-800 border-t-indigo-500"
          />
          <span className="text-sm text-zinc-500">Loading mission...</span>
        </div>
      }
    >
      <MissionContent />
    </Suspense>
  );
}
