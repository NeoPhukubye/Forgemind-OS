import { MissionEvent } from "./types";

export type MissionStreamCallback = (event: MissionEvent) => void;
export type MissionCompleteCallback = () => void;

interface AgentMock {
  name: string;
  icon: string;
  task_name: string;
  content: string;
}

const MOCK_AGENTS: AgentMock[] = [
  {
    name: "CEO Agent",
    icon: "\u{1F9E0}",
    task_name: "Vision & Strategy",
    content: `## Vision Statement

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
- **Evidence-based** — every feature maps to published psychological research`,
  },
  {
    name: "Research Agent",
    icon: "\u{1F50D}",
    task_name: "Market Research",
    content: `## Competitive Landscape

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

## Key Insights

1. **72% of students** report mental health affecting academic performance (ACHA 2024)
2. **Average campus counseling wait time** is 4.2 weeks — the app fills this critical gap
3. **Students prefer peer support** over professional help for mild-moderate concerns (3:1 ratio)
4. **Peak usage hours** are 10 PM - 2 AM — when campus services are closed`,
  },
  {
    name: "Product Manager",
    icon: "\u{1F4CB}",
    task_name: "Product Requirements",
    content: `## Product Requirements Document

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

### Epic 3: AI Companion Chat

**User Story 3.1**: As a user, I want to have a natural conversation about how I'm feeling without judgment.
- Acceptance Criteria: GPT-4o powered, maintains conversation context, empathetic tone, never gives medical advice
- Priority: P0

### Epic 4: Peer Support Circles

**User Story 4.1**: As a user, I want to join anonymous support circles with students at my university.
- Acceptance Criteria: Topic-based rooms, university-gated, AI moderation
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
| Crisis escalation | Critical | Medium | P0 |`,
  },
  {
    name: "UX Designer",
    icon: "\u{1F3A8}",
    task_name: "UX Design",
    content: `## Design Principles

1. **Calm & Safe** — Soft, muted palette that reduces anxiety rather than adding visual noise
2. **Instant Value** — Every screen should deliver value within 3 seconds
3. **No Dead Ends** — Always provide a next action, never leave users feeling stuck
4. **Accessibility First** — WCAG AA minimum, supports dark mode, reduced motion, screen readers

## Design Tokens

### Colors
\`\`\`
Primary:      #6366F1 (Indigo-500) — Trust, calm, intelligence
Secondary:    #8B5CF6 (Purple-500) — Creativity, empathy
Success:      #10B981 (Emerald-500) — Positive progress
Warning:      #F59E0B (Amber-500) — Gentle alerts
Background:   #FAFBFC (Light) / #0F0F12 (Dark)
Surface:      #FFFFFF (Light) / #1A1A2E (Dark)
\`\`\`

### Typography
\`\`\`
Font Family:  Inter (UI), JetBrains Mono (code/data)
H1:           28px / 700 / -0.02em
H2:           22px / 600 / -0.01em
Body:         16px / 400 / 0
Caption:      13px / 500 / 0.01em
\`\`\`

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

### 3. Mood Dashboard
- 30-day mood calendar (color-coded dots)
- Trend line graph with weekly average
- Correlations sidebar (sleep, exercise, academics)

## User Flows

\`\`\`
Onboarding:     Welcome → Assessment (4 questions) → Goal Setting → Home
Daily Use:      Open → Check-in → Suggested Action → Reflection → Close
Crisis Path:    Detected → Confirmation → Resources → One-tap Call → Follow-up
\`\`\``,
  },
  {
    name: "System Architect",
    icon: "\u{1F3D7}\uFE0F",
    task_name: "System Architecture",
    content: `## System Architecture

### High-Level Overview

\`\`\`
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
\`\`\`

### Database Schema

\`\`\`sql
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
    journal_text TEXT,
    context JSONB,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    messages JSONB[] DEFAULT '{}',
    summary TEXT,
    sentiment_trend FLOAT[],
    created_at TIMESTAMPTZ DEFAULT now()
);
\`\`\`

### API Design

| Endpoint | Method | Purpose |
|----------|--------|---------|
| \`/api/v1/auth/register\` | POST | Email registration + verification |
| \`/api/v1/mood\` | POST | Submit mood entry |
| \`/api/v1/mood/trends\` | GET | Aggregated mood analytics |
| \`/ws/chat/{session_id}\` | WS | Real-time AI conversation |
| \`/api/v1/circles\` | GET | List available circles |
| \`/api/v1/crisis/report\` | POST | Trigger crisis protocol |

### Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Backend Framework | FastAPI | Async-native, WebSocket support, type safety |
| Database | Supabase (PostgreSQL) | Row-level security, real-time subscriptions |
| AI Provider | OpenAI GPT-4o | Best conversational quality, streaming |
| Real-time | WebSockets + Redis PubSub | Low latency, scales horizontally |
| Mobile | React Native (Expo) | Cross-platform, fast iteration |
| Hosting | Railway (API) + Vercel (web) | Fast deploys, auto-scaling |`,
  },
  {
    name: "Software Engineer",
    icon: "\u{1F4BB}",
    task_name: "Implementation",
    content: `## Project Structure

\`\`\`
mindbridge/
├── apps/
│   ├── mobile/              # React Native (Expo)
│   │   ├── src/
│   │   │   ├── screens/    # Screen components
│   │   │   ├── components/ # Shared UI components
│   │   │   ├── hooks/      # Custom React hooks
│   │   │   ├── services/   # API client, WebSocket manager
│   │   │   └── stores/     # Zustand state management
│   └── web/                 # Next.js marketing + dashboard
├── services/
│   ├── api/                 # FastAPI main service
│   │   ├── app/
│   │   │   ├── routers/
│   │   │   ├── models/
│   │   │   ├── services/
│   │   │   └── ai/         # OpenAI integration
│   └── workers/             # Background jobs
├── packages/
│   └── shared/              # Shared types
└── infra/
    ├── docker-compose.yml
    └── railway.toml
\`\`\`

## Core Implementation

### AI Chat Service

\`\`\`python
class ChatEngine:
    def __init__(self):
        self.client = AsyncOpenAI()

    async def stream_response(self, messages, on_chunk):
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
\`\`\`

### Mood Check-in Component

\`\`\`typescript
const MOODS = [
  { emoji: '😔', label: 'Low', score: 1 },
  { emoji: '😕', label: 'Meh', score: 2 },
  { emoji: '😐', label: 'Okay', score: 3 },
  { emoji: '🙂', label: 'Good', score: 4 },
  { emoji: '😊', label: 'Great', score: 5 },
];

export function MoodCheckin({ onComplete }) {
  const [selected, setSelected] = useState(null);
  const handleSelect = async (score) => {
    setSelected(score);
    await submitMood({ score });
    onComplete();
  };
  // ... render mood selector
}
\`\`\`

### Crisis Detection

\`\`\`python
CRISIS_PATTERNS = [
    r"\\b(suicid|kill myself|end it all)\\b",
    r"\\b(self.harm|cut myself|hurt myself)\\b",
]

async def check_crisis_signals(message, user_id):
    for pattern in CRISIS_PATTERNS:
        if re.search(pattern, message, re.IGNORECASE):
            await trigger_crisis_protocol(user_id)
            return True
    return False
\`\`\``,
  },
  {
    name: "QA Engineer",
    icon: "\u{1F9EA}",
    task_name: "Quality Assurance",
    content: `## Test Strategy

### Testing Pyramid

\`\`\`
         ╱╲         E2E Tests (Detox/Maestro)
        ╱──╲        - Critical user journeys (10 flows)
       ╱────╲
      ╱──────╲      Integration Tests (pytest)
     ╱────────╲     - All endpoints, auth, WebSocket
    ╱──────────╲
   ╱────────────╲   Unit Tests
  ╱──────────────╲  - AI prompts, mood scoring, components
 ╱────────────────╲
\`\`\`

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
| 8 | Rate limiting prevents abuse (60 msg/hr) | Integration | P1 |

### Performance Benchmarks

| Metric | Target | Measurement |
|--------|--------|-------------|
| App cold start | < 2s | Performance trace |
| AI chat first token | < 500ms | API latency p95 |
| Mood entry submission | < 200ms | API response time |
| WebSocket reconnect | < 3s | Network simulation |
| Memory usage (mobile) | < 150MB | Profiler |

### Quality Gates

- **PR Merge**: All tests pass, coverage >= 80%
- **Staging**: E2E suite passes, benchmarks met
- **Production**: 48hr soak test, error rate < 0.1%, crash-free > 99.5%`,
  },
  {
    name: "DevOps Engineer",
    icon: "\u{1F680}",
    task_name: "Deployment Plan",
    content: `## Deployment Architecture

### Infrastructure

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                         Cloudflare CDN                            │
├─────────────────────┬───────────────────────────────────────────┤
│   Vercel (Web)      │        Railway (API Services)              │
│   - Marketing site  │   ┌─────────────────────────────────┐     │
│   - Admin dashboard │   │  API Service (2 replicas)        │     │
│                     │   │  Worker Service (1 replica)       │     │
│                     │   │  Redis (managed)                  │     │
│                     │   └─────────────────────────────────┘     │
├─────────────────────┴───────────────────────────────────────────┤
│                    Supabase (Database + Auth)                     │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

### CI/CD Pipeline

\`\`\`yaml
name: Deploy Pipeline
on:
  push:
    branches: [main, staging]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -e ".[dev]" && pytest --cov
      - uses: codecov/codecov-action@v4

  deploy-production:
    needs: test
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: bervProject/railway-deploy@main
        with:
          railway_token: \${{ secrets.RAILWAY_TOKEN }}
\`\`\`

### Monitoring

| Layer | Tool | Purpose |
|-------|------|---------|
| APM | Sentry | Error tracking, performance |
| Metrics | Prometheus | Request rates, latencies |
| Logs | Axiom | Structured logging |
| Uptime | BetterUptime | Status page, alerts |
| Analytics | PostHog | Product analytics |

### Security Checklist

- [x] All secrets in environment variables
- [x] HTTPS enforced everywhere (HSTS)
- [x] API rate limiting (100 req/min per user)
- [x] Database SSL + connection pooling
- [x] CORS restricted to known origins
- [x] Automated dependency scanning (Dependabot)
- [x] Database backups every 6 hours`,
  },
  {
    name: "Technical Writer",
    icon: "\u{1F4C4}",
    task_name: "Documentation",
    content: `## Getting Started

### Prerequisites
- Node.js 20+ and npm 10+
- Python 3.11+
- Docker (for local services)

### Quick Start

\`\`\`bash
# Clone and install
git clone https://github.com/mindbridge-app/mindbridge.git
cd mindbridge
npm install && pip install -e ".[dev]"

# Configure
cp .env.example .env  # Edit with your API keys

# Run
docker-compose up -d          # Redis, PostgreSQL
uvicorn app.main:app --reload # API server
npm run dev                   # Web frontend
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| \`OPENAI_API_KEY\` | Yes | OpenAI API key for chat AI |
| \`SUPABASE_URL\` | Yes | Supabase project URL |
| \`SUPABASE_KEY\` | Yes | Supabase anon/service key |
| \`REDIS_URL\` | Yes | Redis connection string |
| \`JWT_SECRET\` | Yes | Secret for token signing |

## API Reference

### POST /api/v1/mood
\`\`\`json
{ "score": 4, "journal_text": "Good day", "context": { "time_of_day": "afternoon" } }
\`\`\`
Response: \`201 Created\`

### WebSocket /ws/chat/{session_id}
\`\`\`json
→ {"type": "message", "content": "I'm feeling anxious about my exam"}
← {"type": "chunk", "content": "I hear you. Exam anxiety is "}
← {"type": "chunk", "content": "really common among students."}
← {"type": "done", "full_content": "..."}
\`\`\`

## Architecture Decision Records

### ADR-001: FastAPI over Express.js
- **Context**: Need async-native framework with WebSocket support
- **Decision**: FastAPI for type safety, auto-docs, native async/await
- **Consequences**: Python ecosystem, excellent OpenAI SDK support`,
  },
  {
    name: "Growth Agent",
    icon: "\u{1F4C8}",
    task_name: "Growth Strategy",
    content: `## Growth Strategy

### Phase 1: University Pilot (Months 1-3)
**Target**: 3 universities, 500 active users

- Partner with student wellness offices at 3 target universities
- Offer free access for the first semester
- Campus ambassador program (5 per university)
- Weekly wellness challenges with small prizes

### Phase 2: Organic Expansion (Months 4-8)
**Target**: 15 universities, 5,000 active users

- Word-of-mouth from existing users
- TikTok content: "Things my AI wellness companion said"
- Integration with university LMS (Canvas, Blackboard)
- Referral program: invite 3 friends → unlock premium

### Phase 3: Paid Acquisition + B2B (Months 9-12)
**Target**: 50 universities, 25,000 active users

- B2B sales to wellness departments ($2-5/student/year)
- Product Hunt launch
- SEO targeting "college anxiety", "student burnout"

## Marketing Channels

| Channel | Strategy | Expected CAC |
|---------|----------|--------------|
| Campus Ambassadors | Peer referrals, events | $3-5 |
| TikTok (organic) | Relatable content | $0 |
| University B2B | Direct sales | $0.50 (bulk) |
| SEO/Content | Student wellness keywords | $8-12 |
| Instagram Ads | Targeted 18-24 | $15-20 |

## Revenue Model

| Tier | Price | Features |
|------|-------|----------|
| Free | $0 | Daily check-ins, 5 AI chats/day, 1 circle |
| Student Pro | $4.99/mo | Unlimited chat, all circles, analytics |
| University License | $2-5/student/year | Bulk access, admin dashboard, crisis alerts |

## Key Metrics

- **Activation**: % completing onboarding within 24hrs → 60%
- **Retention**: D7 → 45%, D30 → 25%
- **Engagement**: Avg check-ins/week → 4+
- **Virality**: K-factor → 0.3+
- **Revenue**: LTV:CAC ratio → 3:1+`,
  },
];

// Agents after which we pause for user approval
const APPROVAL_GATES: Record<string, string> = {
  "Product Manager": "The product strategy and requirements are ready. Review the direction before we proceed to design and engineering.",
  "System Architect": "Architecture and technical decisions are locked in. Approve before implementation begins.",
};

export type ApprovalCallback = (event: MissionEvent) => Promise<{ approved: boolean; feedback?: string }>;

export async function runMissionLocally(
  prompt: string,
  onEvent: MissionStreamCallback,
  onComplete: MissionCompleteCallback,
  onApproval?: ApprovalCallback
): Promise<void> {
  const missionId = `mission_${Math.random().toString(36).slice(2, 14)}`;

  for (const agent of MOCK_AGENTS) {
    // Emit in_progress
    onEvent({
      mission_id: missionId,
      agent_name: agent.name,
      agent_icon: agent.icon,
      task_name: agent.task_name,
      status: "in_progress",
      content: null,
      chunk: null,
      timestamp: new Date().toISOString(),
    });

    // Stream content word by word
    const words = agent.content.split(" ");
    for (let i = 0; i < words.length; i++) {
      const chunk = words[i] + (i < words.length - 1 ? " " : "");
      onEvent({
        mission_id: missionId,
        agent_name: agent.name,
        agent_icon: agent.icon,
        task_name: agent.task_name,
        status: "in_progress",
        content: null,
        chunk,
        timestamp: new Date().toISOString(),
      });

      // Variable speed streaming
      if (words[i].endsWith("\n") || words[i].endsWith(":") || words[i].endsWith("|")) {
        await sleep(15);
      } else {
        await sleep(6);
      }
    }

    // Emit completed
    onEvent({
      mission_id: missionId,
      agent_name: agent.name,
      agent_icon: agent.icon,
      task_name: agent.task_name,
      status: "completed",
      content: agent.content,
      chunk: null,
      timestamp: new Date().toISOString(),
    });

    // Check if this agent triggers an approval gate
    if (onApproval && APPROVAL_GATES[agent.name]) {
      const approvalEvent: MissionEvent = {
        mission_id: missionId,
        agent_name: agent.name,
        agent_icon: agent.icon,
        task_name: agent.task_name,
        status: "awaiting_approval",
        content: null,
        chunk: null,
        timestamp: new Date().toISOString(),
        approval_prompt: APPROVAL_GATES[agent.name],
      };
      onEvent(approvalEvent);

      // Wait for user decision
      await onApproval(approvalEvent);
    }

    // Brief pause between agents
    await sleep(300);
  }

  onComplete();
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
