"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, Rocket } from "lucide-react";

interface MissionInputProps {
  onSubmit: (prompt: string) => void;
  loading: boolean;
}

export function MissionInput({ onSubmit, loading }: MissionInputProps) {
  const [prompt, setPrompt] = useState("");
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !loading) {
      onSubmit(prompt.trim());
    }
  };

  const examples = [
    { icon: <Sparkles className="w-3 h-3" />, text: "Build a mental health app for university students" },
    { icon: <Zap className="w-3 h-3" />, text: "Create a real-time collaboration tool for designers" },
    { icon: <Rocket className="w-3 h-3" />, text: "Design a project management tool for remote teams" },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <motion.div
          animate={{
            boxShadow: focused
              ? "0 0 0 1px rgba(99, 102, 241, 0.4), 0 0 40px rgba(99, 102, 241, 0.1)"
              : "0 0 0 1px rgba(63, 63, 70, 0.5)",
          }}
          transition={{ duration: 0.3 }}
          className="relative bg-zinc-900/90 backdrop-blur-xl rounded-2xl overflow-hidden"
        >
          {/* Animated gradient border on focus */}
          <AnimatePresence>
            {focused && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -inset-[1px] bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-2xl"
                style={{ backgroundSize: "200% 100%", animation: "shimmer 3s linear infinite" }}
              />
            )}
          </AnimatePresence>

          <div className="relative bg-zinc-900/95 backdrop-blur-xl rounded-2xl m-[1px]">
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Describe the product you want to build..."
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 resize-none p-6 pb-2 text-lg focus:outline-none min-h-[130px] leading-relaxed"
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit(e);
              }}
            />

            <div className="flex items-center justify-between px-6 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-zinc-600 font-mono">
                  {prompt.length > 0 ? `${prompt.length} chars` : "\u2318+Enter to launch"}
                </span>
              </div>
              <motion.button
                type="submit"
                disabled={!prompt.trim() || loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-xl hover:shadow-indigo-500/25 transition-shadow duration-300 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Launching Mission...
                  </>
                ) : (
                  <>
                    <Rocket className="w-4 h-4" />
                    Launch Mission
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </form>

      {/* Example prompts */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-6 flex flex-wrap gap-2 justify-center"
      >
        {examples.map((example) => (
          <motion.button
            key={example.text}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPrompt(example.text)}
            className="flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800/80 transition-colors"
          >
            {example.icon}
            {example.text}
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
