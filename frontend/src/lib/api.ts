const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function createMission(prompt: string) {
  const res = await fetch(`${API_BASE}/api/v1/missions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) throw new Error("Failed to create mission");
  return res.json();
}

export async function getMission(missionId: string) {
  const res = await fetch(`${API_BASE}/api/v1/missions/${missionId}`);
  if (!res.ok) throw new Error("Mission not found");
  return res.json();
}

export function getMissionWebSocketUrl(missionId: string): string {
  const wsBase = API_BASE.replace(/^http/, "ws");
  return `${wsBase}/api/v1/ws/missions/${missionId}`;
}
