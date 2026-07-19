"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, MessageSquare } from "lucide-react";

interface ApprovalModalProps {
  agentName: string;
  agentIcon: string;
  taskName: string;
  approvalPrompt: string;
  onApprove: (feedback?: string) => void;
  onReject: (feedback: string) => void;
}

export function ApprovalModal({
  agentName,
  agentIcon,
  taskName,
  approvalPrompt,
  onApprove,
  onReject,
}: ApprovalModalProps) {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-lg bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl shadow-indigo-500/10 overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl">
              {agentIcon}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">{agentName}</h3>
              <p className="text-xs text-zinc-500">{taskName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-amber-500/5 border border-amber-500/20 rounded-lg">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-medium text-amber-300">Approval Required</span>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-4">
          <p className="text-sm text-zinc-300 leading-relaxed">{approvalPrompt}</p>
        </div>

        {/* Feedback input */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-6 overflow-hidden"
            >
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Give direction to the next agents..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm text-zinc-200 placeholder-zinc-500 resize-none focus:outline-none focus:border-indigo-500/50 min-h-[80px]"
                autoFocus
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="px-6 py-4 flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onApprove(feedback || undefined)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium rounded-xl hover:bg-emerald-500/20 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            Approve & Continue
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFeedback(!showFeedback)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm font-medium rounded-xl hover:bg-zinc-700 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Add Direction
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onReject(feedback || "Please revise the approach.")}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium rounded-xl hover:bg-red-500/20 transition-colors"
          >
            <XCircle className="w-4 h-4" />
            Revise
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
