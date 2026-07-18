"use client";

import { useState } from "react";

interface MissionInputProps {
  onSubmit: (prompt: string) => void;
  loading: boolean;
}

export function MissionInput({ onSubmit, loading }: MissionInputProps) {
  const [prompt, setPrompt] = useState("");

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
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500" />
          <div className="relative bg-zinc-900 rounded-2xl border border-zinc-700 p-2">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the product you want to build..."
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 resize-none p-4 text-lg focus:outline-none min-h-[120px]"
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.metaKey) handleSubmit(e);
              }}
            />
            <div className="flex items-center justify-between px-4 pb-2">
              <span className="text-xs text-zinc-600">
                {prompt.length > 0 ? `${prompt.length} chars` : "Cmd+Enter to submit"}
              </span>
              <button
                type="submit"
                disabled={!prompt.trim() || loading}
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-200"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Launching...
                  </span>
                ) : (
                  "Launch Mission"
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Example prompts */}
      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        {examples.map((example) => (
          <button
            key={example}
            onClick={() => setPrompt(example)}
            className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600 transition-colors"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
