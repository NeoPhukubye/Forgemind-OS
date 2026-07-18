"""Mission orchestration engine — sequences agents and emits real-time events."""

from __future__ import annotations
import asyncio
import uuid
from datetime import datetime
from enum import Enum
from typing import AsyncGenerator

from pydantic import BaseModel

from app.agents import BaseAgent
from app.agents.team import ALL_AGENTS
from app.core.context import MissionContext, TaskStatus
from app.core.llm import get_llm_provider


class MissionStatus(str, Enum):
    QUEUED = "queued"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"


class MissionEvent(BaseModel):
    mission_id: str
    agent_name: str
    agent_icon: str
    task_name: str
    status: TaskStatus
    content: str | None = None
    chunk: str | None = None  # For streaming partial updates
    timestamp: str

    class Config:
        use_enum_values = True


class Mission(BaseModel):
    id: str
    prompt: str
    status: MissionStatus
    events: list[MissionEvent] = []
    created_at: str

    class Config:
        use_enum_values = True


# In-memory store (will be replaced with DB later)
_missions: dict[str, Mission] = {}
_mission_queues: dict[str, asyncio.Queue] = {}


def create_mission(prompt: str) -> Mission:
    mission_id = f"mission_{uuid.uuid4().hex[:12]}"
    mission = Mission(
        id=mission_id,
        prompt=prompt,
        status=MissionStatus.QUEUED,
        created_at=datetime.utcnow().isoformat(),
    )
    _missions[mission_id] = mission
    _mission_queues[mission_id] = asyncio.Queue()
    return mission


def get_mission(mission_id: str) -> Mission | None:
    return _missions.get(mission_id)


async def run_mission(mission_id: str) -> None:
    """Execute all agents in sequence, pushing events to the mission queue."""
    mission = _missions.get(mission_id)
    if not mission:
        return

    mission.status = MissionStatus.RUNNING
    queue = _mission_queues[mission_id]
    llm = get_llm_provider()
    context = MissionContext(mission_id=mission_id, prompt=mission.prompt)

    agents: list[BaseAgent] = [AgentClass(llm) for AgentClass in ALL_AGENTS]

    for agent in agents:
        # Emit "in_progress" event
        event = MissionEvent(
            mission_id=mission_id,
            agent_name=agent.name,
            agent_icon=agent.icon,
            task_name=agent.task_name,
            status=TaskStatus.IN_PROGRESS,
            timestamp=datetime.utcnow().isoformat(),
        )
        mission.events.append(event)
        await queue.put(event)

        try:
            # Stream callback pushes chunk events to the queue
            async def on_chunk(chunk_text: str, _agent=agent) -> None:
                chunk_event = MissionEvent(
                    mission_id=mission_id,
                    agent_name=_agent.name,
                    agent_icon=_agent.icon,
                    task_name=_agent.task_name,
                    status=TaskStatus.IN_PROGRESS,
                    chunk=chunk_text,
                    timestamp=datetime.utcnow().isoformat(),
                )
                await queue.put(chunk_event)

            output = await agent.execute(context, on_chunk=on_chunk)

            # Emit "completed" event with full content
            event = MissionEvent(
                mission_id=mission_id,
                agent_name=agent.name,
                agent_icon=agent.icon,
                task_name=agent.task_name,
                status=TaskStatus.COMPLETED,
                content=output.content,
                timestamp=datetime.utcnow().isoformat(),
            )
            mission.events.append(event)
            await queue.put(event)
        except Exception as e:
            event = MissionEvent(
                mission_id=mission_id,
                agent_name=agent.name,
                agent_icon=agent.icon,
                task_name=agent.task_name,
                status=TaskStatus.FAILED,
                content=str(e),
                timestamp=datetime.utcnow().isoformat(),
            )
            mission.events.append(event)
            await queue.put(event)

    mission.status = MissionStatus.COMPLETED
    await queue.put(None)  # Signal completion


async def stream_mission_events(mission_id: str) -> AsyncGenerator[MissionEvent | None, None]:
    """Yield mission events as they arrive."""
    queue = _mission_queues.get(mission_id)
    if not queue:
        return
    while True:
        event = await queue.get()
        if event is None:
            return
        yield event
