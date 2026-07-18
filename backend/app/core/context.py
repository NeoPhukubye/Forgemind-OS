"""Shared mission context that all agents can read from and write to."""

from __future__ import annotations
from dataclasses import dataclass, field
from datetime import datetime
from enum import Enum
from typing import Any


class TaskStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    FAILED = "failed"


@dataclass
class AgentOutput:
    agent_name: str
    task_name: str
    content: str
    artifacts: dict[str, Any] = field(default_factory=dict)
    timestamp: datetime = field(default_factory=datetime.utcnow)


@dataclass
class MissionContext:
    """Shared state passed between all agents in a mission pipeline."""

    mission_id: str
    prompt: str
    outputs: list[AgentOutput] = field(default_factory=list)
    metadata: dict[str, Any] = field(default_factory=dict)

    def add_output(self, output: AgentOutput) -> None:
        self.outputs.append(output)

    def get_output_by_agent(self, agent_name: str) -> AgentOutput | None:
        for output in reversed(self.outputs):
            if output.agent_name == agent_name:
                return output
        return None

    def get_all_outputs_summary(self) -> str:
        """Return a condensed summary of all agent outputs for context passing."""
        parts = []
        for output in self.outputs:
            parts.append(f"## {output.agent_name} - {output.task_name}\n{output.content[:2000]}")
        return "\n\n---\n\n".join(parts)
