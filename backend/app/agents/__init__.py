"""Base agent class that all specialized agents inherit from."""

from __future__ import annotations
from abc import ABC, abstractmethod
from datetime import datetime
from typing import Callable, Awaitable

from app.core.context import AgentOutput, MissionContext
from app.core.llm import LLMProvider, StreamCallback


class BaseAgent(ABC):
    name: str
    role: str
    icon: str
    task_name: str

    def __init__(self, llm: LLMProvider):
        self.llm = llm

    @abstractmethod
    def system_prompt(self) -> str: ...

    def build_user_prompt(self, context: MissionContext) -> str:
        """Build the user prompt using mission context and prior agent outputs."""
        parts = [f"# Mission\n{context.prompt}"]
        prior = context.get_all_outputs_summary()
        if prior:
            parts.append(f"# Prior Work by Other Agents\n{prior}")
        parts.append(f"# Your Task\n{self.task_description()}")
        return "\n\n".join(parts)

    @abstractmethod
    def task_description(self) -> str: ...

    async def execute(
        self, context: MissionContext, on_chunk: StreamCallback = None
    ) -> AgentOutput:
        """Run the agent and produce output. Streams chunks via on_chunk if provided."""
        system = self.system_prompt()
        user = self.build_user_prompt(context)
        content = await self.llm.generate(system, user, on_chunk=on_chunk)
        output = AgentOutput(
            agent_name=self.name,
            task_name=self.task_name,
            content=content,
            timestamp=datetime.utcnow(),
        )
        context.add_output(output)
        return output
