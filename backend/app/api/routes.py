"""ForgeMind OS API routes."""

from __future__ import annotations
import asyncio
import json

from fastapi import APIRouter, WebSocket, WebSocketDisconnect, HTTPException
from pydantic import BaseModel

from app.core.orchestrator import (
    create_mission,
    get_mission,
    run_mission,
    stream_mission_events,
)

router = APIRouter(prefix="/api/v1")


class CreateMissionRequest(BaseModel):
    prompt: str


class MissionResponse(BaseModel):
    id: str
    prompt: str
    status: str
    websocket_url: str
    created_at: str


@router.post("/missions", response_model=MissionResponse)
async def create_mission_endpoint(req: CreateMissionRequest):
    if not req.prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt cannot be empty")

    mission = create_mission(req.prompt)
    asyncio.create_task(run_mission(mission.id))

    return MissionResponse(
        id=mission.id,
        prompt=mission.prompt,
        status=mission.status,
        websocket_url=f"/ws/missions/{mission.id}",
        created_at=mission.created_at,
    )


@router.get("/missions/{mission_id}")
async def get_mission_endpoint(mission_id: str):
    mission = get_mission(mission_id)
    if not mission:
        raise HTTPException(status_code=404, detail="Mission not found")
    return mission


@router.websocket("/ws/missions/{mission_id}")
async def mission_websocket(websocket: WebSocket, mission_id: str):
    mission = get_mission(mission_id)
    if not mission:
        await websocket.close(code=4004)
        return

    await websocket.accept()

    try:
        async for event in stream_mission_events(mission_id):
            if event is None:
                break
            await websocket.send_text(event.model_dump_json())

        # Send completion signal
        await websocket.send_text(
            json.dumps({"type": "mission_complete", "mission_id": mission_id})
        )
    except WebSocketDisconnect:
        pass
    except Exception:
        pass
    finally:
        try:
            await websocket.close()
        except Exception:
            pass
