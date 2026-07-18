"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MissionInput } from "@/components/MissionInput";
import { createMission } from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLaunch = async (prompt: string) => {
    setLoading(true);
    try {
      const mission = await createMission(prompt);
      router.push(`/mission?id=${mission.id}`);
    } catch {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 bg-zinc-950">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950 to-zinc-950" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo / Title */}
        <div className="mb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-zinc-100">ForgeMind OS</h1>
        </div>

        <p className="text-zinc-400 text-lg mb-2 max-w-xl">
          The AI Operating System that turns one prompt into a complete product.
        </p>
        <p className="text-zinc-600 text-sm mb-12 max-w-lg">
          10 specialized AI agents collaborate in real-time to research, design, architect, build, test, and ship your idea.
        </p>

        {/* Mission input */}
        <MissionInput onSubmit={handleLaunch} loading={loading} />
      </div>
    </main>
  );
}
