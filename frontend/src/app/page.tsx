"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MissionInput } from "@/components/MissionInput";
import { ParticleGrid } from "@/components/ParticleGrid";
import { TypewriterText } from "@/components/TypewriterText";
import { AGENTS } from "@/lib/types";
import { Mic, CheckCircle2, Wand2, Download, Globe, Brain } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLaunch = async (prompt: string) => {
    setLoading(true);
    const encoded = encodeURIComponent(prompt);
    router.push(`/mission?prompt=${encoded}`);
  };

  const features = [
    { icon: <Globe className="w-5 h-5" />, title: "Real-time Collaboration", desc: "Watch 10 AI agents work together live with shared context" },
    { icon: <Mic className="w-5 h-5" />, title: "Voice Control", desc: "Speak your mission — no typing required" },
    { icon: <CheckCircle2 className="w-5 h-5" />, title: "Approval Gates", desc: "Guide the mission at critical decision points" },
    { icon: <Wand2 className="w-5 h-5" />, title: "NL Editing", desc: "Transform outputs with natural language commands" },
    { icon: <Download className="w-5 h-5" />, title: "One-Click Export", desc: "Download the complete project package instantly" },
    { icon: <Brain className="w-5 h-5" />, title: "Shared Memory", desc: "Agents build on each other's work coherently" },
  ];

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 bg-zinc-950 relative overflow-hidden">
      {/* Animated particle background */}
      <ParticleGrid />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="mb-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
            <svg className="w-9 h-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl md:text-5xl font-bold text-zinc-100 mb-3 tracking-tight"
        >
          ForgeMind OS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-zinc-400 text-lg md:text-xl mb-2 max-w-2xl"
        >
          The AI Operating System that turns one prompt into a complete product.
        </motion.p>

        {/* Typewriter tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-10 h-6"
        >
          <TypewriterText
            texts={[
              "Build a mental health app for students",
              "Create an Airbnb for photographers",
              "Design a fitness tracker with AI coaching",
              "Launch a marketplace for freelance designers",
            ]}
            className="text-sm text-zinc-500 font-mono"
          />
        </motion.div>

        {/* Mission input */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="w-full"
        >
          <MissionInput onSubmit={handleLaunch} loading={loading} />
        </motion.div>

        {/* Feature grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 w-full max-w-3xl"
        >
          <p className="text-[11px] uppercase tracking-wider text-zinc-600 mb-4 font-medium">
            Capabilities
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.08 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-colors"
              >
                <div className="text-indigo-400">{feature.icon}</div>
                <span className="text-xs font-medium text-zinc-300">{feature.title}</span>
                <span className="text-[10px] text-zinc-500 leading-tight text-center">{feature.desc}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Agent roster preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 flex flex-col items-center"
        >
          <p className="text-[11px] uppercase tracking-wider text-zinc-600 mb-4 font-medium">
            10 Specialized Agents Ready
          </p>
          <div className="flex items-center gap-1">
            {AGENTS.map((agent, i) => (
              <motion.div
                key={agent.role}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 + i * 0.05, type: "spring", stiffness: 300 }}
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sm hover:scale-110 hover:border-indigo-500/50 transition-all duration-200 cursor-default"
                title={agent.name}
              >
                {agent.icon}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
