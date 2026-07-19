"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MissionTimeline } from "@/components/MissionTimeline";
import { AgentGraph } from "@/components/AgentGraph";
import { ApprovalModal } from "@/components/ApprovalModal";
import { CommandBar } from "@/components/CommandBar";
import { ArrowLeft, Zap } from "lucide-react";
import Link from "next/link";
import { MissionEvent } from "@/lib/types";
import { runMissionLocally } from "@/lib/missionEngine";
import { createMission, getMissionWebSocketUrl } from "@/lib/api";

function MissionContent() {
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "Build a mental health app for university students";
  const [events, setEvents] = useState<MissionEvent[]>([]);
  const [completed, setCompleted] = useState(false);
  const [pendingApproval, setPendingApproval] = useState<MissionEvent | null>(null);
  const approvalResolver = useRef<((val: { approved: boolean; feedback?: string }) => void) | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    startMission(prompt);
  }, [prompt]);

  async function startMission(missionPrompt: string) {
    try {
      const mission = await createMission(missionPrompt);
      const url = getMissionWebSocketUrl(mission.id);
      const ws = new WebSocket(url);

      ws.onmessage = (e) => {
        const data = JSON.parse(e.data);
        if (data.type === "mission_complete") {
          setCompleted(true);
          return;
        }
        setEvents((prev) => [...prev, data as MissionEvent]);
      };

      ws.onclose = () => setCompleted(true);
      ws.onerror = () => {
        runLocal(missionPrompt);
      };
    } catch {
      runLocal(missionPrompt);
    }
  }

  function runLocal(missionPrompt: string) {
    runMissionLocally(
      missionPrompt,
      (event) => setEvents((prev) => [...prev, event]),
      () => setCompleted(true),
      (event) => {
        return new Promise((resolve) => {
          setPendingApproval(event);
          approvalResolver.current = resolve;
        });
      }
    );
  }

  const handleApprove = (feedback?: string) => {
    if (approvalResolver.current) {
      approvalResolver.current({ approved: true, feedback });
      approvalResolver.current = null;
    }
    setPendingApproval(null);
  };

  const handleReject = (feedback: string) => {
    if (approvalResolver.current) {
      approvalResolver.current({ approved: false, feedback });
      approvalResolver.current = null;
    }
    setPendingApproval(null);
  };

  const handleExport = useCallback(() => {
    const outputs = events
      .filter((e) => e.status === "completed" && e.content)
      .map((e) => `# ${e.agent_name} \u2014 ${e.task_name}\n\n${e.content}`)
      .join("\n\n---\n\n");

    const fullDocument = `# ForgeMind OS \u2014 Mission Output\n\nPrompt: ${prompt}\nGenerated: ${new Date().toISOString()}\n\n---\n\n${outputs}`;

    const blob = new Blob([fullDocument], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `forgemind-mission.md`;
    a.click();
    URL.revokeObjectURL(url);
  }, [events, prompt]);

  return (
    <main className="flex-1 flex flex-col bg-zinc-950 px-6 py-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-900/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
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
              {pendingApproval && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Awaiting Approval
                </span>
              )}
              {!completed && !pendingApproval && (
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
            </div>
          </div>

          {/* Mission prompt display */}
          <div className="mt-4 px-4 py-3 bg-zinc-900/50 border border-zinc-800/50 rounded-xl">
            <p className="text-[11px] text-zinc-500 uppercase tracking-wider mb-1 font-medium">Mission</p>
            <p className="text-sm text-zinc-200">{decodeURIComponent(prompt)}</p>
          </div>
        </motion.div>

        {/* Agent collaboration graph */}
        <AgentGraph events={events} />

        {/* Timeline with export */}
        <MissionTimeline events={events} completed={completed} onExport={handleExport} />
      </div>

      {/* Approval Modal */}
      <AnimatePresence>
        {pendingApproval && (
          <ApprovalModal
            agentName={pendingApproval.agent_name}
            agentIcon={pendingApproval.agent_icon}
            taskName={pendingApproval.task_name}
            approvalPrompt={pendingApproval.approval_prompt || "Approve to continue?"}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        )}
      </AnimatePresence>

      {/* Natural Language Editing */}
      {completed && (
        <CommandBar events={events} onRewrite={(updated) => setEvents(updated)} />
      )}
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
          <span className="text-sm text-zinc-500">Activating agents...</span>
        </div>
      }
    >
      <MissionContent />
    </Suspense>
  );
}
