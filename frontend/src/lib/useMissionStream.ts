"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MissionEvent } from "./types";
import { getMissionWebSocketUrl } from "./api";

export function useMissionStream(missionId: string | null) {
  const [events, setEvents] = useState<MissionEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [completed, setCompleted] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  const connect = useCallback(() => {
    if (!missionId) return;

    const url = getMissionWebSocketUrl(missionId);
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => setConnected(true);

    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (data.type === "mission_complete") {
        setCompleted(true);
        return;
      }
      setEvents((prev) => [...prev, data as MissionEvent]);
    };

    ws.onclose = () => {
      setConnected(false);
      setCompleted(true);
    };

    ws.onerror = () => {
      setConnected(false);
    };
  }, [missionId]);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
    };
  }, [connect]);

  return { events, connected, completed };
}
