const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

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
  // Use current page origin for WebSocket (works when frontend + backend are same service)
  if (typeof window !== "undefined") {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const base = API_BASE || `${protocol}//${window.location.host}`;
    return `${base.replace(/^http/, "ws")}/api/v1/ws/missions/${missionId}`;
  }
  return `/api/v1/ws/missions/${missionId}`;
}
