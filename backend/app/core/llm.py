"""LLM provider abstraction with streaming and mock support."""

from __future__ import annotations
import asyncio
from abc import ABC, abstractmethod
from typing import Callable, Awaitable

from app.core.config import get_settings

StreamCallback = Callable[[str], Awaitable[None]] | None


class LLMProvider(ABC):
    @abstractmethod
    async def generate(
        self, system_prompt: str, user_prompt: str, on_chunk: StreamCallback = None
    ) -> str:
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


class AzureOpenAIProvider(LLMProvider):
    """Azure OpenAI provider — same interface, Azure-hosted models."""

    def __init__(self):
        from openai import AsyncAzureOpenAI

        settings = get_settings()
        if not settings.azure_openai_api_key or not settings.azure_openai_endpoint:
            raise ValueError(
                "AZURE_OPENAI_API_KEY and AZURE_OPENAI_ENDPOINT are required"
            )
        self.client = AsyncAzureOpenAI(
            api_key=settings.azure_openai_api_key,
            azure_endpoint=settings.azure_openai_endpoint,
            api_version=settings.azure_openai_api_version,
        )
        self.model = settings.azure_openai_deployment or settings.openai_model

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
            max_completion_tokens=4096,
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
            max_completion_tokens=4096,
            stream=True,
        )
        full_content = ""
        async for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content:
                delta = chunk.choices[0].delta.content
                full_content += delta
                await on_chunk(delta)
        return full_content


class MockLLMProvider(LLMProvider):
    """High-quality mock that simulates realistic streaming for demos."""

    async def generate(
        self, system_prompt: str, user_prompt: str, on_chunk: StreamCallback = None
    ) -> str:
        # Determine which agent this is based on system prompt keywords
        content = self._get_mock_content(system_prompt)

        if on_chunk:
            # Simulate realistic streaming - word by word with variable speed
            words = content.split(" ")
            for i, word in enumerate(words):
                chunk = word + (" " if i < len(words) - 1 else "")
                await on_chunk(chunk)
                # Variable delay: faster for common words, pause at punctuation
                if word.endswith(("\n", ".", ":", "|")):
                    await asyncio.sleep(0.02)
                else:
                    await asyncio.sleep(0.008)

        return content

    def _get_mock_content(self, system_prompt: str) -> str:
        sp = system_prompt.lower()
        if "ceo" in sp:
            return MOCK_CEO
        elif "market research" in sp or "competitive landscape" in sp:
            return MOCK_RESEARCH
        elif "product manager" in sp:
            return MOCK_PM
        elif "ux designer" in sp:
            return MOCK_UX
        elif "system architect" in sp or "technical architecture" in sp:
            return MOCK_ARCHITECT
        elif "software engineer" in sp:
            return MOCK_ENGINEER
        elif "qa engineer" in sp:
            return MOCK_QA
        elif "devops" in sp:
            return MOCK_DEVOPS
        elif "technical writer" in sp:
            return MOCK_DOCS
        elif "growth" in sp:
            return MOCK_GROWTH
        return "No mock content available for this agent."


# ─── Mock Outputs ─────────────────────────────────────────────────────────────

MOCK_CEO = """## Vision Statement

**MindBridge** — A safe, intelligent companion that meets university students where they are, helping them navigate mental health challenges through AI-powered micro-interventions, peer support, and professional pathways.

## Strategic Priorities

1. **Privacy-First Architecture** — Zero-knowledge design where personal data never leaves the device unencrypted
2. **Micro-Intervention Engine** — 2-minute evidence-based exercises (CBT, DBT, mindfulness) delivered at the right moment
3. **Peer Connection Layer** — Anonymous, moderated peer support circles by university and topic
4. **Crisis Escalation Pipeline** — Seamless handoff to campus counseling and crisis hotlines

## Success Metrics

| Metric | Target (6 months) | Target (12 months) |
|--------|-------------------|---------------------|
| DAU/MAU ratio | 40% | 55% |
| Avg session duration | 4 min | 6 min |
| Crisis interventions | <2% of sessions | <1.5% |
| NPS Score | 50+ | 65+ |
| University partnerships | 5 | 25 |

## Key Differentiators

- **Not a therapy replacement** — positioned as a wellness companion, reducing stigma
- **University-native** — integrates with academic calendars, exam schedules, campus events
- **AI that listens first** — conversational AI trained on student mental health patterns
- **Evidence-based** — every feature maps to published psychological research"""

MOCK_RESEARCH = """## Competitive Landscape

| Competitor | Strengths | Weaknesses | Pricing |
|-----------|-----------|------------|---------|
| BetterHelp | Licensed therapists, brand recognition | Expensive ($60-90/week), not student-focused | $240-360/mo |
| Headspace | Beautiful UX, meditation content | Generic, no personalization, no peer support | $12.99/mo |
| Woebot | CBT-based chatbot, research-backed | Robotic feel, limited scope, no human fallback | Free/Premium |
| Calm | Sleep + relaxation, celebrity content | Not mental health focused, passive experience | $14.99/mo |
| TalkCampus | Peer support, university partnerships | No AI, limited availability, basic UX | B2B only |

## Market Size

- **TAM**: $13.5B global mental health apps market (2025)
- **SAM**: $2.1B university student wellness segment
- **SOM**: $180M (targeting 500 US/UK universities, 15% penetration)

## Target User Segments

### Primary: The Overwhelmed Achiever (45% of target)
- High-performing students experiencing anxiety, imposter syndrome
- Unlikely to seek traditional therapy due to time constraints and stigma
- Tech-savvy, uses apps for everything, expects personalization

### Secondary: The Lonely Connector (30% of target)
- Students struggling with social isolation, especially post-pandemic
- Craves community but finds it hard to initiate
- Values anonymity in discussing mental health

### Tertiary: The Crisis-Adjacent (25% of target)
- Students with moderate depression, anxiety, or adjustment disorders
- May be on waitlists for campus counseling (avg 3-6 week wait)
- Needs immediate support tools while waiting for professional help

## Key Insights

1. **72% of students** report mental health affecting academic performance (ACHA 2024)
2. **Average campus counseling wait time** is 4.2 weeks — the app fills this critical gap
3. **Students prefer peer support** over professional help for mild-moderate concerns (3:1 ratio)
4. **Peak usage hours** are 10 PM - 2 AM — when campus services are closed
5. **Stigma reduction** is the #1 factor in whether students seek help"""

MOCK_PM = """## Product Requirements Document

### Epic 1: Onboarding & Assessment

**User Story 1.1**: As a new user, I want to complete a quick mental health check-in so the app can personalize my experience.
- Acceptance Criteria: PHQ-4 based assessment, < 2 minutes, generates initial wellness profile
- Priority: P0

**User Story 1.2**: As a student, I want to connect my university email so I can access campus-specific resources.
- Acceptance Criteria: .edu email verification, maps to university resource directory
- Priority: P0

### Epic 2: Daily Check-ins & Micro-Interventions

**User Story 2.1**: As a user, I want a quick daily mood check-in that takes less than 30 seconds.
- Acceptance Criteria: Emoji-based mood selector + optional 1-sentence journal, streak tracking
- Priority: P0

**User Story 2.2**: As a stressed user, I want AI-suggested exercises based on my current mood and context.
- Acceptance Criteria: 3 options per session, 1-5 min duration, CBT/DBT/mindfulness based
- Priority: P0

**User Story 2.3**: As a user, I want to track my mood patterns over time in a visual dashboard.
- Acceptance Criteria: Weekly/monthly trends, correlation with academic calendar, shareable insights
- Priority: P1

### Epic 3: AI Companion Chat

**User Story 3.1**: As a user, I want to have a natural conversation about how I'm feeling without judgment.
- Acceptance Criteria: GPT-4o powered, maintains conversation context, empathetic tone, never gives medical advice
- Priority: P0

**User Story 3.2**: As a user, I want the AI to remember my context across sessions.
- Acceptance Criteria: Persistent memory of key themes, progress on goals, previous interventions tried
- Priority: P1

### Epic 4: Peer Support Circles

**User Story 4.1**: As a user, I want to join anonymous support circles with students at my university.
- Acceptance Criteria: Topic-based rooms (anxiety, loneliness, academic pressure), university-gated, AI moderation
- Priority: P1

### Epic 5: Crisis Detection & Escalation

**User Story 5.1**: As a user in crisis, I want immediate access to help resources without friction.
- Acceptance Criteria: AI-detected crisis keywords, one-tap to crisis hotline, campus security integration
- Priority: P0 (Safety-critical)

## Feature Priority Matrix

| Feature | Impact | Effort | Priority |
|---------|--------|--------|----------|
| Daily check-in | High | Low | P0 |
| AI companion chat | Very High | High | P0 |
| Mood tracking dashboard | Medium | Medium | P1 |
| Peer support circles | High | High | P1 |
| Crisis escalation | Critical | Medium | P0 |
| University integration | Medium | Medium | P1 |
| Meditation library | Low | Low | P2 |"""

MOCK_UX = """## Design Principles

1. **Calm & Safe** — Soft, muted palette that reduces anxiety rather than adding visual noise
2. **Instant Value** — Every screen should deliver value within 3 seconds
3. **No Dead Ends** — Always provide a next action, never leave users feeling stuck
4. **Accessibility First** — WCAG AA minimum, supports dark mode, reduced motion, screen readers

## Design Tokens

### Colors
```
Primary:      #6366F1 (Indigo-500) — Trust, calm, intelligence
Secondary:    #8B5CF6 (Purple-500) — Creativity, empathy
Success:      #10B981 (Emerald-500) — Positive progress
Warning:      #F59E0B (Amber-500) — Gentle alerts
Background:   #FAFBFC (Light) / #0F0F12 (Dark)
Surface:      #FFFFFF (Light) / #1A1A2E (Dark)
Text Primary: #1F2937 (Light) / #F3F4F6 (Dark)
Text Muted:   #6B7280 (Light) / #9CA3AF (Dark)
```

### Typography
```
Font Family:  Inter (UI), JetBrains Mono (code/data)
H1:           28px / 700 / -0.02em
H2:           22px / 600 / -0.01em
Body:         16px / 400 / 0
Caption:      13px / 500 / 0.01em
```

### Spacing Scale
```
xs: 4px  |  sm: 8px  |  md: 16px  |  lg: 24px  |  xl: 32px  |  2xl: 48px
```

## Key Screens

### 1. Home (Daily Hub)
- Top: Greeting + current streak counter
- Center: Mood check-in card (tap to expand)
- Below: Suggested micro-interventions (3 cards, swipeable)
- Bottom: Quick-access buttons for Chat, Circles, Resources

### 2. AI Chat
- Full-screen conversational UI, iMessage-style bubbles
- Typing indicator with gentle breathing animation
- Quick-reply chips for common responses
- Pull-down for conversation history / topics

### 3. Mood Dashboard
- 30-day mood calendar (color-coded dots)
- Trend line graph with weekly average
- Correlations sidebar (sleep, exercise, academics)
- Export data button for sharing with therapist

### 4. Peer Circle
- Topic selection grid (illustrated cards)
- Chat interface with anonymized usernames
- AI moderator badge on flagged messages
- "I relate" reaction (instead of likes)

## User Flows

```
Onboarding:     Welcome → Assessment (4 questions) → Goal Setting → Home
Daily Use:      Open → Check-in → Suggested Action → Reflection → Close
Crisis Path:    Detected → Confirmation → Resources → One-tap Call → Follow-up
Peer Support:   Browse Topics → Join Circle → Read/Write → React → Leave
```"""

MOCK_ARCHITECT = """## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Layer (React Native)                │
├─────────────────────────────────────────────────────────────┤
│                    API Gateway (Kong/Nginx)                   │
├──────────────┬──────────────┬──────────────┬────────────────┤
│  Auth Service│ Chat Service │ Mood Service │ Circle Service │
│  (FastAPI)   │ (FastAPI+WS) │ (FastAPI)    │ (FastAPI+WS)   │
├──────────────┴──────────────┴──────────────┴────────────────┤
│                    Event Bus (Redis Streams)                  │
├──────────────┬──────────────┬──────────────────────────────┤
│  PostgreSQL  │    Redis     │     S3 (Encrypted Blobs)      │
│  (Supabase)  │   (Cache)    │     (Conversation Logs)       │
└──────────────┴──────────────┴──────────────────────────────┘
```

### Database Schema

```sql
-- Core tables
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    university_id UUID REFERENCES universities(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    onboarding_completed BOOLEAN DEFAULT false
);

CREATE TABLE mood_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    score SMALLINT CHECK (score BETWEEN 1 AND 5),
    journal_text TEXT,  -- encrypted at rest
    context JSONB,      -- time_of_day, day_of_week, academic_period
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    messages JSONB[] DEFAULT '{}',
    summary TEXT,
    sentiment_trend FLOAT[],
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE circles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic TEXT NOT NULL,
    university_id UUID REFERENCES universities(id),
    max_members SMALLINT DEFAULT 12,
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE circle_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    circle_id UUID REFERENCES circles(id),
    user_id UUID REFERENCES users(id),
    content TEXT NOT NULL,  -- encrypted
    is_flagged BOOLEAN DEFAULT false,
    reactions JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now()
);
```

### API Design

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/v1/auth/register` | POST | Email registration + university verification |
| `/api/v1/auth/login` | POST | JWT token issuance |
| `/api/v1/mood` | POST | Submit mood entry |
| `/api/v1/mood/history` | GET | Retrieve mood history (paginated) |
| `/api/v1/mood/trends` | GET | Aggregated mood analytics |
| `/api/v1/chat/sessions` | POST | Create new AI chat session |
| `/ws/chat/{session_id}` | WS | Real-time AI conversation |
| `/api/v1/circles` | GET | List available circles |
| `/ws/circles/{circle_id}` | WS | Real-time peer chat |
| `/api/v1/crisis/report` | POST | Trigger crisis protocol |

### Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Backend Framework | FastAPI | Async-native, WebSocket support, type safety |
| Database | Supabase (PostgreSQL) | Row-level security, real-time subscriptions, auth built-in |
| AI Provider | OpenAI GPT-4o | Best conversational quality, streaming support |
| Real-time | WebSockets + Redis PubSub | Low latency, scales horizontally |
| Mobile | React Native (Expo) | Cross-platform, fast iteration, OTA updates |
| Encryption | libsodium (client-side) | E2E encryption for sensitive data |
| Hosting | Railway (API) + Vercel (web) | Fast deploys, auto-scaling, affordable for startups |"""

MOCK_ENGINEER = """## Project Structure

```
mindbridge/
├── apps/
│   ├── mobile/              # React Native (Expo)
│   │   ├── src/
│   │   │   ├── screens/    # Screen components
│   │   │   ├── components/ # Shared UI components
│   │   │   ├── hooks/      # Custom React hooks
│   │   │   ├── services/   # API client, WebSocket manager
│   │   │   ├── stores/     # Zustand state management
│   │   │   └── utils/      # Helpers, encryption, validation
│   │   └── app.json
│   └── web/                 # Next.js marketing + dashboard
├── services/
│   ├── api/                 # FastAPI main service
│   │   ├── app/
│   │   │   ├── routers/    # Route handlers
│   │   │   ├── models/     # Pydantic schemas + SQLAlchemy models
│   │   │   ├── services/   # Business logic
│   │   │   ├── ai/         # OpenAI integration + prompt engineering
│   │   │   └── core/       # Config, deps, middleware
│   │   └── tests/
│   └── workers/             # Background jobs (Celery/ARQ)
├── packages/
│   └── shared/              # Shared types, constants
├── infra/
│   ├── docker-compose.yml
│   ├── railway.toml
│   └── terraform/
└── docs/
```

## Core Implementation

### AI Chat Service

```python
# services/api/app/ai/chat_engine.py
from openai import AsyncOpenAI

SYSTEM_PROMPT = \"\"\"You are MindBridge, a compassionate AI wellness companion for university students.

Rules:
- Never diagnose or prescribe. You are not a therapist.
- Use evidence-based techniques (CBT reframing, grounding, validation).
- If crisis detected (self-harm, suicidal ideation), immediately surface crisis resources.
- Keep responses concise (2-4 sentences) unless user asks for more.
- Remember context from this session and reference it naturally.
\"\"\"

class ChatEngine:
    def __init__(self):
        self.client = AsyncOpenAI()

    async def stream_response(self, messages: list[dict], on_chunk):
        stream = await self.client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "system", "content": SYSTEM_PROMPT}, *messages],
            stream=True,
            temperature=0.7,
            max_tokens=500,
        )
        full = ""
        async for chunk in stream:
            if delta := chunk.choices[0].delta.content:
                full += delta
                await on_chunk(delta)
        return full
```

### Mood Check-in Component

```typescript
// apps/mobile/src/components/MoodCheckin.tsx
import { useState } from 'react';
import { View, Pressable, Text } from 'react-native';
import Animated, { useSharedValue, withSpring } from 'react-native-reanimated';
import { submitMood } from '../services/api';

const MOODS = [
  { emoji: '😔', label: 'Low', score: 1 },
  { emoji: '😕', label: 'Meh', score: 2 },
  { emoji: '😐', label: 'Okay', score: 3 },
  { emoji: '🙂', label: 'Good', score: 4 },
  { emoji: '😊', label: 'Great', score: 5 },
];

export function MoodCheckin({ onComplete }: { onComplete: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const scale = useSharedValue(1);

  const handleSelect = async (score: number) => {
    setSelected(score);
    scale.value = withSpring(1.2, {}, () => { scale.value = withSpring(1); });
    await submitMood({ score });
    onComplete();
  };

  return (
    <View className="flex-row justify-between px-8 py-6">
      {MOODS.map((mood) => (
        <Pressable key={mood.score} onPress={() => handleSelect(mood.score)}>
          <Animated.Text style={{ fontSize: 36, opacity: selected === mood.score ? 1 : 0.5 }}>
            {mood.emoji}
          </Animated.Text>
          <Text className="text-xs text-center mt-1 text-gray-500">{mood.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
```

### Crisis Detection Module

```python
# services/api/app/ai/safety.py
CRISIS_PATTERNS = [
    r"\\b(suicid|kill myself|end it all|don't want to live)\\b",
    r"\\b(self.harm|cut myself|hurt myself)\\b",
    r"\\b(no reason to live|better off dead|can't go on)\\b",
]

async def check_crisis_signals(message: str, user_id: str) -> bool:
    import re
    for pattern in CRISIS_PATTERNS:
        if re.search(pattern, message, re.IGNORECASE):
            await trigger_crisis_protocol(user_id)
            return True
    return False
```"""

MOCK_QA = """## Test Strategy

### Testing Pyramid

```
         ╱╲         E2E Tests (Detox/Maestro)
        ╱──╲        - Critical user journeys
       ╱────╲       - 10 core flows
      ╱──────╲
     ╱ Integration ╲  API + WebSocket Tests (pytest)
    ╱──────────────╲  - All endpoints, auth flows
   ╱────────────────╲
  ╱   Unit Tests     ╲  Logic + Component Tests
 ╱────────────────────╲  - AI prompt validation, mood scoring
╱──────────────────────╲  - React component rendering
```

### Critical Path Test Cases

| # | Test Case | Type | Priority |
|---|-----------|------|----------|
| 1 | User completes onboarding in < 2 minutes | E2E | P0 |
| 2 | Mood check-in submits and persists correctly | Integration | P0 |
| 3 | AI chat streams responses without drops | Integration | P0 |
| 4 | Crisis keywords trigger escalation immediately | Unit + E2E | P0 |
| 5 | Peer circle messages are E2E encrypted | Integration | P0 |
| 6 | WebSocket reconnects after network drop | Integration | P1 |
| 7 | Mood trends calculate correctly over 30 days | Unit | P1 |
| 8 | Rate limiting prevents chat abuse (60 msg/hr) | Integration | P1 |
| 9 | Anonymous usernames don't leak real identity | Unit | P0 |
| 10 | Offline mode queues mood entries for sync | E2E | P1 |

### Performance Benchmarks

| Metric | Target | Measurement |
|--------|--------|-------------|
| App cold start | < 2s | Detox performance trace |
| AI chat first token | < 500ms | API latency p95 |
| Mood entry submission | < 200ms | API response time |
| WebSocket reconnect | < 3s | Network simulation test |
| Circle message delivery | < 150ms | Redis PubSub latency |
| Memory usage (mobile) | < 150MB | Xcode/Android profiler |

### Quality Gates

- **PR Merge**: All unit + integration tests pass, code coverage >= 80%
- **Staging Deploy**: E2E suite passes, performance benchmarks met
- **Production Release**: 48hr soak test, error rate < 0.1%, crash-free rate > 99.5%

### Security Testing Checklist

- [ ] SQL injection on all user inputs
- [ ] JWT token expiration and refresh flow
- [ ] Rate limiting on auth endpoints (5 attempts / 15 min)
- [ ] E2E encryption verification (decrypt with wrong key fails)
- [ ] GDPR data export and deletion compliance
- [ ] Penetration testing on WebSocket endpoints"""

MOCK_DEVOPS = """## Deployment Architecture

### Infrastructure Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Cloudflare CDN                            │
│                    (DDoS protection, edge cache)                  │
├─────────────────────┬───────────────────────────────────────────┤
│   Vercel (Web)      │        Railway (API Services)              │
│   - Marketing site  │   ┌─────────────────────────────────┐     │
│   - Admin dashboard │   │  API Service (2 replicas)        │     │
│                     │   │  Worker Service (1 replica)       │     │
│                     │   │  Redis (managed)                  │     │
│                     │   └─────────────────────────────────┘     │
├─────────────────────┴───────────────────────────────────────────┤
│                    Supabase (Database + Auth)                     │
│                    - PostgreSQL with RLS                          │
│                    - Real-time subscriptions                      │
│                    - Edge Functions (webhooks)                    │
└─────────────────────────────────────────────────────────────────┘
```

### CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy Pipeline

on:
  push:
    branches: [main, staging]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run unit + integration tests
        run: |
          pip install -e ".[dev]"
          pytest --cov=app --cov-report=xml
      - name: Upload coverage
        uses: codecov/codecov-action@v4

  deploy-staging:
    needs: test
    if: github.ref == 'refs/heads/staging'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Railway (staging)
        uses: bervProject/railway-deploy@main
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          service: api-staging

  deploy-production:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Railway (production)
        uses: bervProject/railway-deploy@main
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          service: api-production
      - name: Notify Slack
        run: curl -X POST ${{ secrets.SLACK_WEBHOOK }} -d '{"text":"🚀 Production deploy complete"}'
```

### Monitoring & Observability

| Layer | Tool | Purpose |
|-------|------|---------|
| APM | Sentry | Error tracking, performance traces |
| Metrics | Railway Metrics + custom Prometheus | Request rates, latencies, saturation |
| Logs | Railway Logs → Axiom | Structured JSON logging, search |
| Uptime | BetterUptime | Status page, incident alerts |
| Analytics | PostHog | Product analytics, feature flags |

### Security Checklist

- [x] All secrets in environment variables (never in code)
- [x] HTTPS enforced everywhere (HSTS headers)
- [x] API rate limiting (100 req/min per user)
- [x] Database connections via SSL + connection pooling
- [x] CORS restricted to known origins
- [x] Content Security Policy headers
- [x] Automated dependency vulnerability scanning (Dependabot)
- [x] Database backups every 6 hours (Supabase)
- [x] Incident response runbook documented"""

MOCK_DOCS = """## Getting Started Guide

### Prerequisites

- Node.js 20+ and npm 10+
- Python 3.11+
- Docker (for local services)
- Supabase CLI (optional, for local development)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/mindbridge-app/mindbridge.git
cd mindbridge

# Install dependencies
npm install          # Frontend + mobile
pip install -e ".[dev]"  # Backend

# Set up environment
cp .env.example .env
# Edit .env with your API keys

# Start services
docker-compose up -d     # Redis, PostgreSQL
python -m uvicorn app.main:app --reload  # API server
npm run dev              # Web frontend

# Run tests
pytest                   # Backend tests
npm test                 # Frontend tests
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | OpenAI API key for chat AI |
| `SUPABASE_URL` | Yes | Supabase project URL |
| `SUPABASE_KEY` | Yes | Supabase anon/service key |
| `REDIS_URL` | Yes | Redis connection string |
| `JWT_SECRET` | Yes | Secret for token signing |
| `SENTRY_DSN` | No | Sentry error tracking |
| `POSTHOG_KEY` | No | Analytics tracking |

## API Reference

### Authentication

All protected endpoints require a Bearer token:
```
Authorization: Bearer <jwt_token>
```

### POST /api/v1/mood
Submit a mood entry.

```json
{
  "score": 4,
  "journal_text": "Had a productive study session today",
  "context": { "time_of_day": "afternoon" }
}
```

Response: `201 Created`
```json
{
  "id": "uuid",
  "score": 4,
  "created_at": "2024-01-15T14:30:00Z"
}
```

### WebSocket /ws/chat/{session_id}
Real-time AI conversation. Send JSON messages:

```json
{"type": "message", "content": "I'm feeling anxious about my exam"}
```

Receive streamed responses:
```json
{"type": "chunk", "content": "I hear you. Exam anxiety is"}
{"type": "chunk", "content": " really common among students."}
{"type": "done", "full_content": "I hear you. Exam anxiety is really common among students."}
```

## Architecture Decision Records

### ADR-001: Choose FastAPI over Express.js
- **Status**: Accepted
- **Context**: Need async-native framework with WebSocket support
- **Decision**: FastAPI for type safety, auto-docs, native async/await
- **Consequences**: Python ecosystem, excellent OpenAI SDK support"""

MOCK_GROWTH = """## Growth Strategy

### Phase 1: University Pilot (Months 1-3)

**Target**: 3 universities, 500 active users

- Partner with student wellness offices at 3 target universities
- Offer free access for the first semester
- Embed in freshman orientation materials
- Campus ambassador program (5 student ambassadors per university)
- Weekly wellness challenges with small prizes (coffee gift cards)

### Phase 2: Organic Expansion (Months 4-8)

**Target**: 15 universities, 5,000 active users

- Word-of-mouth driven by existing users
- TikTok content series: "Things my AI wellness companion said"
- Integration with university LMS (Canvas, Blackboard)
- Referral program: invite 3 friends → unlock premium features
- Campus mental health awareness events (sponsor)

### Phase 3: Paid Acquisition + B2B (Months 9-12)

**Target**: 50 universities, 25,000 active users

- B2B sales to university wellness departments ($2-5 per student/year)
- Product Hunt launch (Tuesday, 12:01 AM PT)
- Content marketing: SEO blog targeting "college anxiety", "student burnout"
- Instagram/TikTok ads targeting 18-24 demographic
- Partnership with student insurance providers

## Marketing Channels

| Channel | Strategy | Expected CAC | Timeline |
|---------|----------|--------------|----------|
| Campus Ambassadors | Peer referrals, events | $3-5 | Month 1+ |
| TikTok (organic) | Relatable mental health content | $0 | Month 2+ |
| University B2B | Direct sales to wellness offices | $0.50 (bulk) | Month 6+ |
| SEO/Content | Long-tail student wellness keywords | $8-12 | Month 3+ |
| Instagram Ads | Targeted 18-24, .edu interests | $15-20 | Month 9+ |
| Product Hunt | Launch event with full assets | $0 | Month 9 |

## Revenue Model

| Tier | Price | Features |
|------|-------|----------|
| Free | $0 | Daily check-ins, 5 AI chats/day, 1 circle |
| Student Pro | $4.99/mo | Unlimited chat, all circles, mood analytics, guided programs |
| University License | $2-5/student/year | Bulk access, admin dashboard, crisis alerts to counseling, analytics |

## Key Metrics to Track

- **Activation**: % completing onboarding within 24hrs (target: 60%)
- **Retention**: D7 retention (target: 45%), D30 (target: 25%)
- **Engagement**: Avg check-ins per week (target: 4+)
- **Virality**: K-factor / viral coefficient (target: 0.3+)
- **Revenue**: ARPU, LTV, CAC payback period
- **Impact**: Self-reported improvement score, crisis intervention rate"""


def get_llm_provider() -> LLMProvider:
    settings = get_settings()
    if settings.use_mock_ai:
        return MockLLMProvider()
    if settings.use_azure:
        return AzureOpenAIProvider()
    return OpenAIProvider()
