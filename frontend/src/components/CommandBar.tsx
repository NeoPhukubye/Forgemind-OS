"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, CornerDownLeft, Loader2 } from "lucide-react";
import { MissionEvent } from "@/lib/types";

interface CommandBarProps {
  events: MissionEvent[];
  onRewrite: (updatedEvents: MissionEvent[]) => void;
}

export function CommandBar({ events, onRewrite }: CommandBarProps) {
  const [open, setOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleCommand = async () => {
    if (!command.trim()) return;
    setProcessing(true);

    // Parse common editing commands and apply transformations
    const updatedEvents = applyNaturalLanguageEdit(events, command.trim());
    
    // Simulate processing delay for UX
    await new Promise((r) => setTimeout(r, 800));
    
    onRewrite(updatedEvents);
    setProcessing(false);
    setCommand("");
    setOpen(false);
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-700 hover:text-zinc-100 hover:border-zinc-600 transition-all shadow-xl shadow-black/20"
      >
        <Wand2 className="w-4 h-4 text-purple-400" />
        Edit with Language
      </motion.button>

      {/* Command bar overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 right-6 z-50 w-full max-w-md"
          >
            <div className="bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl shadow-black/40 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-medium text-zinc-400">Natural Language Editing</span>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-2">
                  <input
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") handleCommand(); }}
                    placeholder='e.g. "Replace PostgreSQL with Supabase everywhere"'
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50"
                    autoFocus
                    disabled={processing}
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCommand}
                    disabled={!command.trim() || processing}
                    className="flex items-center justify-center w-9 h-9 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-400 disabled:opacity-30"
                  >
                    {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CornerDownLeft className="w-4 h-4" />}
                  </motion.button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    "Replace PostgreSQL with Supabase",
                    "Make it mobile-first",
                    "Add dark mode support",
                    "Switch to TypeScript",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setCommand(suggestion)}
                      className="text-[10px] px-2 py-1 rounded bg-zinc-800 border border-zinc-700/50 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function applyNaturalLanguageEdit(events: MissionEvent[], command: string): MissionEvent[] {
  const lower = command.toLowerCase();

  // Handle "replace X with Y" pattern
  const replaceMatch = lower.match(/replace\s+(.+?)\s+with\s+(.+?)(?:\s+everywhere)?$/);
  if (replaceMatch) {
    const [, oldTerm, newTerm] = replaceMatch;
    return events.map((event) => {
      if (!event.content) return event;
      const regex = new RegExp(oldTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
      return { ...event, content: event.content.replace(regex, newTerm) };
    });
  }

  // Handle "add X" - append a note to relevant agent outputs
  const addMatch = lower.match(/add\s+(.+?)(?:\s+support)?$/);
  if (addMatch) {
    const feature = addMatch[1];
    return events.map((event) => {
      if (!event.content || event.status !== "completed") return event;
      if (event.agent_name === "Software Engineer" || event.agent_name === "System Architect") {
        return { ...event, content: event.content + `\n\n### Additional: ${feature}\n\nIntegrated ${feature} into the architecture and implementation plan.` };
      }
      return event;
    });
  }

  // Handle "make it X" - append transformation note
  const makeMatch = lower.match(/make\s+(?:it\s+)?(.+)$/);
  if (makeMatch) {
    const quality = makeMatch[1];
    return events.map((event) => {
      if (!event.content || event.status !== "completed") return event;
      return { ...event, content: event.content + `\n\n> *Adjusted for: ${quality}*` };
    });
  }

  // Handle "switch to X" - similar to replace for tech stack
  const switchMatch = lower.match(/switch\s+to\s+(.+)$/);
  if (switchMatch) {
    const newTech = switchMatch[1];
    return events.map((event) => {
      if (!event.content || event.status !== "completed") return event;
      if (event.agent_name === "System Architect" || event.agent_name === "Software Engineer") {
        return { ...event, content: event.content + `\n\n### Technology Change\n\nSwitched primary technology to **${newTech}**.` };
      }
      return event;
    });
  }

  return events;
}
