# RocketReads — Technical Architecture

## 1. Frontend Architecture

### Framework

- **Next.js 14** with App Router (RSC + client components)
- **TypeScript** in strict mode (`moduleResolution: "bundler"`)
- **Tailwind CSS v4** with CSS-first configuration (`@import "tailwindcss"` + `@theme {}`)
- **React 19** with server components as default

### Rendering Strategy

| Route Type | Strategy |
|------------|----------|
| Landing page | Static (SSG) |
| Learner pages | Static with client interactivity |
| Dashboard pages | Static with client interactivity |
| API routes | Serverless functions |

All pages currently export as static (no dynamic server rendering needed while using mock data). When database integration is added, learner/dashboard pages will switch to dynamic rendering or use ISR.

### Fonts

- **Inter** — root layout, adult dashboards (clean, professional)
- **Nunito** — learner layout (rounded, friendly, child-appropriate)
- Loaded via `next/font/google` with `display: swap`

### Icons

- **lucide-react** — primary icon library
- **DynamicIcon** component — renders icons from string names (useful for data-driven icon display)

---

## 2. Route Structure

```
src/app/
├── page.tsx                          # Landing page (/)
├── layout.tsx                        # Root layout (fonts, global styles)
├── globals.css                       # Tailwind + theme tokens
│
├── api/
│   ├── placement/route.ts            # GET questions, POST answers → result
│   ├── stories/route.ts              # GET stories (filtered)
│   ├── missions/route.ts             # GET missions (filtered)
│   ├── read-session/route.ts         # POST → scoring result
│   ├── comprehension/route.ts        # POST → comprehension score
│   └── ai/
│       ├── generate-story/route.ts   # POST → mock generated story
│       ├── reading-coach/route.ts    # POST → mock co-pilot response
│       ├── parent-report/route.ts    # POST → mock parent report
│       └── teacher-recommendation/route.ts  # POST → mock recommendations
│
├── learner/
│   ├── layout.tsx                    # LearnerShell (bottom nav, space BG)
│   ├── page.tsx                      # Mission Control
│   ├── launch-check/page.tsx         # Placement assessment
│   ├── missions/page.tsx             # Mission map
│   ├── read/[storyId]/page.tsx       # Story reader + comprehension
│   ├── rewards/page.tsx              # Badge collection
│   └── progress/page.tsx             # Journey map
│
├── parent/
│   ├── layout.tsx                    # DashboardShell (parent nav)
│   ├── page.tsx                      # Weekly summary
│   ├── child-progress/page.tsx       # Detailed progress
│   └── recommendations/page.tsx      # Home activities
│
├── teacher/
│   ├── layout.tsx                    # DashboardShell (teacher nav)
│   ├── page.tsx                      # Class overview
│   ├── learners/page.tsx             # Learner management
│   ├── groups/page.tsx               # Intervention groups
│   ├── reports/page.tsx              # Class reports
│   └── missions/page.tsx             # Mission assignment
│
├── admin/
│   ├── layout.tsx                    # DashboardShell (admin nav)
│   ├── page.tsx                      # Platform KPIs
│   ├── curriculum/page.tsx           # Levels & skills
│   ├── stories/page.tsx              # Content pipeline
│   ├── ai-review/page.tsx            # Safety review
│   └── programmes/page.tsx           # Programme impact
│
└── components-preview/page.tsx       # UI component gallery
```

---

## 3. Component Structure

```
src/components/
├── ui/                   # Primitive reusable components
│   ├── buttons           # PrimaryButton, SecondaryButton, SuccessButton, IconButton
│   ├── cards             # BaseCard, SoftPanel, StatCard, ActionCard
│   ├── progress          # ProgressBar, StepProgress, RocketFuelMeter
│   ├── badges            # Pill, SkillBadge, StatusBadge, RewardBadge
│   └── states            # EmptyState, LoadingState, SuccessMessage, GentleErrorMessage
│
├── layout/               # Shell and structural components
│   ├── PublicShell       # Landing page wrapper
│   ├── LearnerShell      # Mobile-first learner wrapper + bottom nav
│   ├── DashboardShell    # Sidebar + header for adult dashboards
│   ├── DashboardHeader   # Reusable page header
│   └── RoleSwitcher      # Dev-only role navigation
│
├── learner/              # Learner-specific composite components
├── parent/               # Parent-specific composite components
├── teacher/              # Teacher-specific composite components
└── admin/                # Admin-specific composite components
```

### Component Conventions

- All components use TypeScript props interfaces
- Learner components use large tap targets (min 44px), rounded corners, bold colours
- Dashboard components use compact professional styling
- No external UI library (no shadcn, Radix, or MUI) — custom components only
- Accessible focus states on all interactive elements

---

## 4. Mock Data Layer

```
src/lib/mock-data/
├── reading-levels.ts     # 9 levels (Launchpad 0 → Planet 8)
├── skills.ts             # 18 skills across levels
├── learners.ts           # 10 learners with realistic profiles
├── stories.ts            # 12 levelled stories with comprehension questions
├── missions.ts           # 18+ missions across 6 categories
├── rewards.ts            # Badges, streaks, rocket upgrades
└── reports.ts            # Parent, teacher, admin mock reports
```

### Design Principles

- All data is TypeScript-typed with exported interfaces
- Helper functions for common queries (e.g., `getStoryById`, `getLearnersByLevel`)
- Data aligns with `database/schema.sql` field names
- Content is child-safe and contextually appropriate (South African names/settings)
- No external data fetching — everything is in-memory

### Transition Strategy

When Supabase is connected:
1. Replace mock imports with Supabase client queries
2. Types remain the same (mock types mirror DB schema)
3. Helper functions become thin wrappers around Supabase calls
4. Pages switch from static to dynamic rendering

---

## 5. Reading Engine Helpers

```
src/lib/reading-engine/
├── index.ts              # Barrel exports
├── levels.ts             # Level lookup, progression, labels
├── placement.ts          # Placement questions, scoring, result generation
├── scoring.ts            # Read-session scoring (simulated)
└── recommendations.ts    # Mission/skill/activity recommendations
```

### Responsibilities

| Module | Purpose |
|--------|---------|
| `levels.ts` | Level lookup, next/previous, progress calculation, learner/teacher labels |
| `placement.ts` | 5-question placement flow, scoring logic, level assignment |
| `scoring.ts` | Read-session input → score output (fluency, accuracy, rewards) |
| `recommendations.ts` | Learner → recommended mission/skill/activity, intervention grouping |

### Scoring Model (Simulated)

Currently uses deterministic mock scoring. In production:
- Voice input → speech-to-text → word alignment → accuracy/fluency calculation
- Comprehension responses → AI marking → score

---

## 6. API Route Strategy

### Pattern

All API routes return consistent JSON:

```typescript
{
  success: boolean;
  data?: T;
  error?: string;
  meta?: {
    total?: number;
    filtered?: number;
    [key: string]: unknown;
  };
}
```

### Validation

- Required fields checked at route entry
- Missing fields return `400` with descriptive error message
- No external validation library (simple conditionals)

### Current Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/placement` | GET | Return placement questions |
| `/api/placement` | POST | Score placement answers → result |
| `/api/stories` | GET | List/filter stories |
| `/api/missions` | GET | List/filter missions |
| `/api/read-session` | POST | Score a reading session |
| `/api/comprehension` | POST | Score comprehension responses |
| `/api/ai/generate-story` | POST | Mock AI story generation |
| `/api/ai/reading-coach` | POST | Mock AI co-pilot response |
| `/api/ai/parent-report` | POST | Mock AI parent report |
| `/api/ai/teacher-recommendation` | POST | Mock AI teacher recommendations |

### Future API Evolution

- Add authentication middleware (Supabase Auth JWT verification)
- Add rate limiting on AI routes
- Add database persistence after scoring
- Add webhook endpoints for notifications

---

## 7. Future Supabase Integration

### Database

- PostgreSQL via Supabase (schema defined in `database/schema.sql`)
- 16 tables covering users, learners, content, sessions, rewards
- Row-level security (RLS) per role
- Indexes on frequently queried columns

### Authentication

- Supabase Auth with email/password
- Role-based access: learner, parent, teacher, admin
- JWT tokens verified in API middleware
- Parent-learner linking via `parents` table

### Client Integration

```
src/lib/supabase/
├── client.ts             # Browser client (createBrowserClient)
├── server.ts             # Server client (createServerClient)
├── middleware.ts         # Auth middleware for protected routes
└── types.ts              # Generated database types
```

### Migration Path

1. Set up Supabase project + run `schema.sql`
2. Generate TypeScript types from schema
3. Create Supabase client utilities
4. Add auth middleware to protected routes
5. Replace mock data imports with Supabase queries one module at a time
6. Add RLS policies per table/role

---

## 8. Future AI Integration

### Architecture

```
src/lib/ai/
├── prompts/              # Prompt .md files (already created)
│   ├── generate-story.md
│   ├── reading-coach.md
│   ├── comprehension-check.md
│   ├── parent-report.md
│   ├── teacher-recommendation.md
│   └── content-safety.md
├── prompt-builders.ts    # Structured payload builders (already created)
├── client.ts             # OpenAI client wrapper (future)
├── safety.ts             # Content safety pipeline (future)
└── types.ts              # AI request/response types (future)
```

### AI Provider

- **OpenAI API** (GPT-4o or GPT-4o-mini for cost efficiency)
- Structured JSON output mode for predictable parsing
- System prompts loaded from `.md` files
- Temperature tuned per use case (low for safety, medium for stories)

### Safety Pipeline

```
AI generates story
    → Content safety review (AI)
    → Reading-level alignment check (AI)
    → Human admin review (manual)
    → Approved for learners
```

---

## 9. Future Voice/Read-Aloud Architecture

### Options Under Consideration

| Approach | Pros | Cons |
|----------|------|------|
| Web Speech API | Free, browser-native | Poor accuracy for children, limited browser support |
| Deepgram | Real-time streaming, good accuracy | Cost per minute, requires server relay |
| Azure Speech | Child voice models, word-level timing | Complex setup, cost |
| Whisper (OpenAI) | High accuracy, simple API | Not real-time (batch), cost |

### Planned Architecture

```
Child speaks into microphone
    → Audio stream to server (WebSocket or chunked upload)
    → Speech-to-text service (word-level timestamps)
    → Word alignment against story text
    → Accuracy/fluency calculation
    → AI Co-Pilot response generation
    → Real-time feedback to learner
```

### Key Challenges

- Child speech is harder to recognise than adult speech
- South African accents and multilingual learners add complexity
- Real-time feedback requires low-latency pipeline
- Privacy: audio should not be stored long-term

---

## 10. Future Authentication and Permissions

### Role Matrix

| Resource | Learner | Parent | Teacher | Admin |
|----------|---------|--------|---------|-------|
| Own reading sessions | Read | Read (child) | Read (class) | Read (all) |
| Stories | Read | — | Read | CRUD |
| Missions | Read (assigned) | — | Assign | CRUD |
| Learner profile | Read (own) | Read (child) | Read (class) | Read (all) |
| Reports | — | Read (child) | Read (class) | Read (all) |
| AI review | — | — | — | CRUD |

### Implementation Plan

1. Supabase Auth (email + password)
2. Role stored in `users.role` column
3. RLS policies enforce access at database level
4. Middleware checks JWT + role before rendering protected pages
5. Parent-learner relationship verified via `parents` + `learners` tables
6. Teacher-learner relationship verified via `teachers` + `learners` tables

---

## 11. Deployment Considerations

### Current (Development)

- Local `npm run dev` on port 3000
- Static export possible (all pages are SSG-compatible)
- No environment variables required (mock data only)

### Production Plan

| Concern | Solution |
|---------|----------|
| Hosting | Vercel (optimised for Next.js) |
| Database | Supabase (managed PostgreSQL) |
| AI | OpenAI API (serverless functions) |
| CDN | Vercel Edge Network |
| Monitoring | Vercel Analytics + Sentry |
| CI/CD | GitHub Actions → Vercel auto-deploy |

### Environment Variables (Future)

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
DEEPGRAM_API_KEY=
```

### Performance Targets

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3s
- Learner pages optimised for 3G connections (target: South African mobile networks)

### Scaling Considerations

- Supabase handles connection pooling
- AI routes should use queuing for story generation (non-real-time)
- Read-aloud scoring needs WebSocket or streaming endpoint
- Static pages cached at edge (zero server cost for most page loads)
