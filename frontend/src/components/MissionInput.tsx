"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MissionInputProps {
  onSubmit: (prompt: string) => void;
  loading: boolean;
}

export function MissionInput({ onSubmit, loading }: MissionInputProps) {
  const [prompt, setPrompt] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !loading) {
      onSubmit(prompt.trim());
    }
  };

  const examples = [
    "Build a mental health app for university students",
    "Create an Airbnb for photographers",
    "Design a project management tool for remote teams",
    "Build a fitness tracking app with social features",
  ];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative group">
          {/* Animated glow border */}
          <motion.div
            animate={{
              opacity: focused ? 0.4 : 0.15,
              scale: focused ? 1.01 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-2xl blur-sm"
            style={{
              backgroundSize: "200% 100%",
              animation: "shimmer 3s linear infinite",
            }}
          />
          <div className="relative bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-zinc-700/50 p-2">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Describe the product you want to build..."
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 resize-none p-4 text-lg focus:outline-none min-h-[120px]"
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit(e);
              }}
            />
            <div className="flex items-center justify-between px-4 pb-2">
              <span className="text-xs text-zinc-600">
                {prompt.length > 0 ? `${prompt.length} chars` : "Ctrl+Enter to launch"}
              </span>
              <button
                type="submit"
                disabled={!prompt.trim() || loading}
                className="group/btn relative px-7 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-xl hover:shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Launching Mission...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Launch Mission
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Example prompts */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-wrap gap-2 justify-center"
          >
            {examples.map((example) => (
              <button
                key={example}
                onClick={() => setPrompt(example)}
                className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:border-indigo-500/30 hover:bg-zinc-800 transition-all duration-200"
              >
                {example}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
