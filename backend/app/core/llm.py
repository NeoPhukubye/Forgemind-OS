"""LLM provider abstraction with streaming and mock support."""

from __future__ import annotations
import asyncio
from abc import ABC, abstractmethod
from typing import AsyncGenerator, Callable, Awaitable

from app.core.config import get_settings

# Callback type for streaming chunks
StreamCallback = Callable[[str], Awaitable[None]] | None


class LLMProvider(ABC):
    @abstractmethod
    async def generate(
        self, system_prompt: str, user_prompt: str, on_chunk: StreamCallback = None
    ) -> str:
        """Generate a response. If on_chunk is provided, stream chunks to it."""
        ...


class OpenAIProvider(LLMProvider):
    def __init__(self):
        from openai import AsyncOpenAI

        settings = get_settings()
        if not settings.openai_api_key:
            raise ValueError("OPENAI_API_KEY is required when USE_MOCK_AI=false")
        self.client = AsyncOpenAI(api_key=settings.openai_api_key)
        self.model = settings.openai_model

    async def generate(
        self, system_prompt: str, user_prompt: str, on_chunk: StreamCallback = None
    ) -> str:
        if on_chunk:
            return await self._generate_streaming(system_prompt, user_prompt, on_chunk)
        return await self._generate_batch(system_prompt, user_prompt)

    async def _generate_batch(self, system_prompt: str, user_prompt: str) -> str:
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.7,
            max_tokens=4096,
        )
        return response.choices[0].message.content or ""

    async def _generate_streaming(
        self, system_prompt: str, user_prompt: str, on_chunk: Callable[[str], Awaitable[None]]
    ) -> str:
        stream = await self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.7,
            max_tokens=4096,
            stream=True,
        )
        full_content = ""
        async for chunk in stream:
            delta = chunk.choices[0].delta.content
            if delta:
                full_content += delta
                await on_chunk(delta)
        return full_content


class MockLLMProvider(LLMProvider):
    """Returns realistic mock responses for development."""

    async def generate(
        self, system_prompt: str, user_prompt: str, on_chunk: StreamCallback = None
    ) -> str:
        agent_type = self._detect_agent_type(system_prompt)
        content = self._mock_response(agent_type, user_prompt)

        if on_chunk:
            # Simulate streaming by sending content in chunks
            words = content.split(" ")
            for i, word in enumerate(words):
                chunk = word if i == 0 else " " + word
                await on_chunk(chunk)
                await asyncio.sleep(0.02)  # 20ms between words
        else:
            await asyncio.sleep(0.5)

        return content

    def _detect_agent_type(self, system_prompt: str) -> str:
        prompt_lower = system_prompt.lower()
        agents = [
            "ceo", "research", "product manager", "ux designer",
            "architect", "engineer", "qa", "devops", "technical writer", "growth"
        ]
        for agent in agents:
            if agent in prompt_lower:
                return agent
        return "general"

    def _mock_response(self, agent_type: str, user_prompt: str) -> str:
        responses = {
            "ceo": self._ceo_response,
            "research": self._research_response,
            "product manager": self._pm_response,
            "ux designer": self._ux_response,
            "architect": self._architect_response,
            "engineer": self._engineer_response,
            "qa": self._qa_response,
            "devops": self._devops_response,
            "technical writer": self._writer_response,
            "growth": self._growth_response,
        }
        fn = responses.get(agent_type, lambda p: f"Processed: {p[:100]}")
        return fn(user_prompt)

    def _ceo_response(self, prompt: str) -> str:
        return """# Vision & Strategy

## Mission Statement
Build a transformative product that addresses a clear market need with exceptional user experience.

## Success Metrics
- **User Acquisition**: 10,000 users in first 3 months
- **Retention**: 40% monthly active user retention
- **NPS Score**: Target 50+
- **Revenue**: $10K MRR by month 6

## Strategic Priorities
1. Nail the core user experience
2. Build trust through reliability and transparency
3. Create network effects through social features
4. Establish thought leadership in the space

## Key Differentiators
- AI-powered personalization
- Community-driven approach
- Seamless mobile-first experience
- Data privacy as a feature"""

    def _research_response(self, prompt: str) -> str:
        return """# Market Research Report

## Market Overview
- Total Addressable Market: $4.2B (growing 23% YoY)
- Serviceable Addressable Market: $890M
- Key growth drivers: increased digital adoption, remote work trends

## Competitor Analysis
| Competitor | Strengths | Weaknesses | Market Share |
|-----------|-----------|------------|--------------|
| CompA | Brand recognition | Slow innovation | 35% |
| CompB | Feature-rich | Complex UX | 22% |
| CompC | Low price | Limited features | 15% |

## Target User Segments
1. **Primary**: Young professionals (25-35), tech-savvy, value efficiency
2. **Secondary**: Small business owners seeking automation
3. **Tertiary**: Enterprise teams needing collaboration tools

## Key Insights
- 67% of users report frustration with existing solutions
- Mobile usage accounts for 72% of engagement
- Users willing to pay premium for privacy-focused solutions"""

    def _pm_response(self, prompt: str) -> str:
        return """# Product Requirements Document

## User Stories

### Epic 1: User Onboarding
- As a new user, I want to sign up quickly so I can start using the product immediately
- As a new user, I want a guided tour so I understand key features
- As a returning user, I want to pick up where I left off

### Epic 2: Core Functionality
- As a user, I want to create and manage my projects in one place
- As a user, I want real-time collaboration with my team
- As a user, I want AI-powered suggestions to improve my workflow

### Epic 3: Social & Community
- As a user, I want to share my work and get feedback
- As a user, I want to discover content from others in my field

## Feature Priority Matrix
| Feature | Impact | Effort | Priority |
|---------|--------|--------|----------|
| Quick signup | High | Low | P0 |
| Project dashboard | High | Medium | P0 |
| Real-time collab | High | High | P1 |
| AI suggestions | Medium | High | P1 |
| Community feed | Medium | Medium | P2 |

## Acceptance Criteria
- Page load times < 2 seconds
- Mobile responsive on all screens
- Accessibility: WCAG 2.1 AA compliant
- 99.9% uptime SLA"""

    def _ux_response(self, prompt: str) -> str:
        return """# UX Design Specification

## Design Principles
1. **Clarity over cleverness** — every element has a purpose
2. **Progressive disclosure** — show complexity only when needed
3. **Consistent patterns** — same action, same interaction everywhere
4. **Delightful details** — micro-animations that feel rewarding

## Information Architecture
```
Home
├── Dashboard (personalized overview)
├── Projects
│   ├── Project List
│   ├── Project Detail
│   └── Editor/Workspace
├── Community
│   ├── Feed
│   └── Profiles
├── Notifications
└── Settings
    ├── Account
    ├── Preferences
    └── Integrations
```

## Key Screens
1. **Onboarding**: 3-step wizard (account → preferences → first project)
2. **Dashboard**: Card-based layout with activity feed and quick actions
3. **Workspace**: Split-pane editor with real-time preview
4. **Settings**: Tabbed layout with instant save

## Design Tokens
- Primary: #6366F1 (Indigo)
- Secondary: #EC4899 (Pink)
- Background: #0F172A (Dark) / #FFFFFF (Light)
- Border Radius: 12px (cards), 8px (buttons)
- Font: Inter (UI), JetBrains Mono (code)"""

    def _architect_response(self, prompt: str) -> str:
        return """# System Architecture

## High-Level Architecture
```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Frontend  │────▶│  API Gateway │────▶│  Services   │
│   (Next.js) │◀────│  (FastAPI)   │◀────│  (Python)   │
└─────────────┘     └──────────────┘     └─────────────┘
                           │                      │
                    ┌──────┴──────┐        ┌─────┴─────┐
                    │  WebSocket  │        │  Database  │
                    │   Server    │        │ (Postgres) │
                    └─────────────┘        └───────────┘
```

## Database Schema
- **users**: id, email, name, avatar_url, created_at
- **projects**: id, user_id, name, description, status, created_at
- **tasks**: id, project_id, title, description, status, assignee
- **messages**: id, project_id, user_id, content, type, created_at

## API Design
- `POST /api/v1/missions` — Create new mission
- `GET /api/v1/missions/:id` — Get mission status
- `WS /ws/missions/:id` — Real-time mission updates
- `GET /api/v1/missions/:id/outputs` — Get all agent outputs

## Technology Decisions
- **Next.js 14** with App Router for frontend
- **FastAPI** for async Python backend
- **PostgreSQL** via Supabase for persistence
- **Redis** for pub/sub and caching
- **OpenAI GPT-4o** for agent intelligence"""

    def _engineer_response(self, prompt: str) -> str:
        return """# Implementation

## Project Structure
```
src/
├── components/
│   ├── ui/          (reusable primitives)
│   ├── features/    (domain components)
│   └── layouts/     (page layouts)
├── lib/
│   ├── api.ts       (API client)
│   ├── hooks/       (custom React hooks)
│   └── utils/       (helper functions)
├── app/
│   ├── page.tsx     (landing)
│   ├── dashboard/   (main app)
│   └── mission/     (mission view)
└── styles/
    └── globals.css  (Tailwind + custom)
```

## Key Implementation Details

### Mission Timeline Component
```typescript
interface MissionEvent {
  id: string;
  agent: AgentType;
  task: string;
  status: 'pending' | 'running' | 'completed';
  output?: string;
  timestamp: Date;
}
```

### WebSocket Connection
```typescript
const useMissionStream = (missionId: string) => {
  const [events, setEvents] = useState<MissionEvent[]>([]);
  useEffect(() => {
    const ws = new WebSocket(`ws://api/ws/missions/${missionId}`);
    ws.onmessage = (e) => {
      const event = JSON.parse(e.data);
      setEvents(prev => [...prev, event]);
    };
    return () => ws.close();
  }, [missionId]);
  return events;
};
```

## Database Migrations
Tables created with proper indexes, foreign keys, and RLS policies for multi-tenant security."""

    def _qa_response(self, prompt: str) -> str:
        return """# QA Test Plan

## Test Strategy
- Unit tests: 80% code coverage target
- Integration tests: All API endpoints
- E2E tests: Critical user journeys
- Performance tests: Load testing with k6

## Test Cases

### Authentication
| ID | Test Case | Expected Result |
|----|-----------|-----------------|
| TC-001 | Sign up with valid email | Account created, redirect to onboarding |
| TC-002 | Sign up with existing email | Error message shown |
| TC-003 | Login with correct credentials | Dashboard loaded |
| TC-004 | Login with wrong password | Error with retry option |

### Mission Execution
| ID | Test Case | Expected Result |
|----|-----------|-----------------|
| TC-010 | Create mission with valid prompt | Mission starts, timeline visible |
| TC-011 | Create mission with empty prompt | Validation error |
| TC-012 | Cancel running mission | All agents stop, status updated |
| TC-013 | View completed mission outputs | All deliverables accessible |

## Performance Benchmarks
- API response time: < 200ms (p95)
- WebSocket latency: < 50ms
- Mission start time: < 2 seconds
- Full mission completion: < 3 minutes"""

    def _devops_response(self, prompt: str) -> str:
        return """# Deployment & Infrastructure

## Environment Setup
- **Development**: Local Docker Compose
- **Staging**: Railway (auto-deploy from `develop` branch)
- **Production**: Vercel (frontend) + Railway (backend)

## CI/CD Pipeline
```yaml
stages:
  - lint (ruff + eslint)
  - test (pytest + vitest)
  - build (Docker images)
  - deploy (auto on main)
```

## Infrastructure Diagram
```
Vercel (Frontend CDN)
    ↓
Railway (API + Workers)
    ↓
Supabase (Database + Auth + Storage)
    ↓
OpenAI API (AI Processing)
```

## Monitoring & Observability
- **Logs**: Structured JSON logging → Railway logs
- **Metrics**: Custom dashboard with response times, error rates
- **Alerts**: PagerDuty for P0/P1 incidents
- **Uptime**: Checkly monitors every 60 seconds

## Security Checklist
- [x] Environment variables for all secrets
- [x] CORS configured for known origins only
- [x] Rate limiting on all public endpoints
- [x] Input validation and sanitization
- [x] SQL injection prevention (parameterized queries)"""

    def _writer_response(self, prompt: str) -> str:
        return """# Technical Documentation

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker (for local development)

### Quick Start
```bash
# Clone the repository
git clone https://github.com/your-org/project.git
cd project

# Install dependencies
npm install        # Frontend
pip install -e .   # Backend

# Set up environment
cp .env.example .env
# Edit .env with your API keys

# Run development servers
npm run dev        # Frontend on :3000
uvicorn app.main:app --reload  # Backend on :8000
```

## API Reference

### Create Mission
```
POST /api/v1/missions
Content-Type: application/json

{
  "prompt": "Build a mental health app for university students",
  "config": {
    "agents": ["all"],
    "detail_level": "comprehensive"
  }
}
```

### Response
```json
{
  "id": "mission_abc123",
  "status": "running",
  "created_at": "2024-01-15T10:30:00Z",
  "websocket_url": "ws://api/ws/missions/mission_abc123"
}
```

## Architecture Decision Records
- ADR-001: Chose FastAPI for async support and type safety
- ADR-002: WebSocket for real-time over SSE for bidirectional needs
- ADR-003: Supabase for managed Postgres + built-in auth"""

    def _growth_response(self, prompt: str) -> str:
        return """# Growth & Launch Strategy

## Launch Plan

### Phase 1: Pre-Launch (Week 1-2)
- Build landing page with waitlist
- Create demo video (90 seconds)
- Seed content on Twitter/X and LinkedIn
- Reach out to 50 potential beta users

### Phase 2: Beta Launch
- Invite first 100 users from waitlist
- Collect feedback via in-app surveys
- Iterate on top 3 pain points
- Build case studies from power users

### Phase 3: Public Launch
- Product Hunt launch (Tuesday, 12:01 AM PT)
- Hacker News Show HN post
- Twitter/X thread with demo GIFs
- Email announcement to waitlist

## Marketing Channels
| Channel | Strategy | Expected CAC |
|---------|----------|--------------|
| Twitter/X | Build in public, daily updates | $0 (organic) |
| Product Hunt | Polished launch with assets | $0 (organic) |
| Content | SEO blog posts, tutorials | $5-10 |
| Paid | Google Ads on competitor terms | $15-25 |

## Key Metrics to Track
- Waitlist signups → conversion rate
- Time to first mission completion
- Viral coefficient (shares per user)
- Weekly active users / Monthly active users"""


def get_llm_provider() -> LLMProvider:
    settings = get_settings()
    if settings.use_mock_ai:
        return MockLLMProvider()
    return OpenAIProvider()
