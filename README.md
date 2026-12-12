# RocketReads

AI-powered reading companion for young learners (ages 4–9). Builds reading confidence through personalised stories, guided read-aloud missions, and measurable literacy progress.

## Product Vision

Every child deserves a patient, encouraging reading partner. RocketReads combines adaptive reading levels, AI coaching, and game-like missions to help young learners progress from letter recognition to independent reading — while giving parents and teachers clear, actionable insights.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Fonts | Inter (adults), Nunito (learners) via next/font/google |
| Icons | lucide-react |
| Database (future) | Supabase (PostgreSQL) |
| AI (future) | OpenAI API |
| Deployment (future) | Vercel |

## How to Run Locally

```bash
# Clone the repository
git clone <repo-url>
cd RocketReads

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
open http://localhost:3000
```

`/api/ai` is not public. In local development the server signs a session cookie for you. In production those routes stay disabled until you set a long random `AI_ROUTE_SECRET` (see `.env.example`). Put `OPENAI_API_KEY` in `.env.local` only when you want live story, speech, and assessment calls.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `node_modules/.bin/tsc --noEmit --skipLibCheck` | Type check |

## Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API route stubs
│   │   ├── ai/           # AI route stubs (generate-story, reading-coach, parent-report, teacher-recommendation)
│   │   ├── comprehension/ # Comprehension scoring API
│   │   ├── missions/     # Missions API
│   │   ├── placement/    # Placement check API
│   │   ├── read-session/ # Read session scoring API
│   │   └── stories/      # Stories API
│   ├── admin/            # Admin dashboard pages
│   ├── learner/          # Learner app pages
│   ├── parent/           # Parent dashboard pages
│   ├── teacher/          # Teacher dashboard pages
│   └── components-preview/ # UI component gallery
├── components/
│   ├── ui/               # Reusable UI components (buttons, cards, progress, badges)
│   ├── layout/           # Shell components (LearnerShell, DashboardShell, PublicShell)
│   ├── learner/          # Learner-specific components
│   ├── parent/           # Parent-specific components
│   ├── teacher/          # Teacher-specific components
│   └── admin/            # Admin-specific components
├── lib/
│   ├── mock-data/        # All mock data (learners, stories, missions, rewards, etc.)
│   ├── reading-engine/   # Reading engine helpers (levels, placement, scoring, recommendations)
│   └── ai/              # AI prompt builders and prompt files (.md)
database/
├── schema.sql            # Full PostgreSQL schema (16 tables)
└── seed.sql              # Sample seed data
docs/                     # Product and technical documentation
design.md                 # Design system authority
```

## Available Routes

### Public
- `/` — Landing page

### Learner (child-facing, game-like)
- `/learner` — Mission Control (home)
- `/learner/launch-check` — Placement assessment (Rocket Launch Check)
- `/learner/missions` — Mission map
- `/learner/read/[storyId]` — Story reader with read-aloud simulation
- `/learner/rewards` — Badge/reward collection
- `/learner/progress` — Journey/progress map

### Parent
- `/parent` — Weekly summary dashboard
- `/parent/child-progress` — Detailed progress view
- `/parent/recommendations` — Home activity recommendations

### Teacher
- `/teacher` — Class overview dashboard
- `/teacher/learners` — Individual learner management
- `/teacher/groups` — Intervention groups
- `/teacher/reports` — Class reports
- `/teacher/missions` — Mission assignment

### Admin
- `/admin` — Platform KPIs
- `/admin/curriculum` — Reading levels and skills
- `/admin/stories` — Story content management
- `/admin/ai-review` — AI content safety review
- `/admin/programmes` — Programme/sponsor reporting

### Dev
- `/components-preview` — UI component gallery

## Mock Data Approach

The current build uses **mock data only** — no database or external services are connected. All data lives in `src/lib/mock-data/` as TypeScript arrays with helper functions.

This allows:
- Full UI development without backend dependencies
- Realistic demo flows for stakeholders
- Type-safe data structures that mirror the future database schema

Mock data includes: 10 learners, 12 stories, 18+ missions, 9 reading levels, 18 skills, badges, rewards, and reports.

## Current Limitations

| Area | Status |
|------|--------|
| Authentication | No user login yet. `/api/ai` requires a server-signed session, size limits, and rate limits |
| Database | Schema defined in SQL, not connected |
| AI story generation | Mock responses only |
| AI reading coach | Mock responses only |
| Read-aloud / microphone | Simulated — no real speech recognition |
| Parent reports | Mock AI-generated text |
| Teacher recommendations | Mock AI-generated text |
| Content safety review | Prompt defined, not connected to AI |
| Notifications | Not implemented |
| PDF export | Placeholder button only |

## Future Integrations

1. **Supabase** — PostgreSQL database, auth, row-level security, realtime
2. **OpenAI API** — Story generation, reading coach, comprehension marking, reports
3. **Speech-to-text** — Real read-aloud scoring (Web Speech API or Deepgram)
4. **Vercel** — Deployment with edge functions
5. **Resend/SendGrid** — Parent notification emails
6. **Analytics** — Usage tracking and programme impact reporting

## Development Workflow

1. **Read `design.md`** before making UI changes — it is the design authority.
2. **Type check** after every change: `node_modules/.bin/tsc --noEmit --skipLibCheck`
3. **Build** to verify static generation: `./node_modules/.bin/next build`
4. **Mobile-first** — learner pages must work beautifully on small screens.
5. **Child safety** — all content must be safe for ages 4–9. Review `src/lib/ai/prompts/content-safety.md`.

### Design Principles

- Learner UI: playful, colourful, game-like, mobile-first, space-adventure themed
- Parent UI: calm, reassuring, simple, jargon-free
- Teacher UI: professional, actionable, desktop-friendly
- Admin UI: operational, clean, data-focused

### Key Colours

| Token | Hex | Usage |
|-------|-----|-------|
| Rocket Blue | `#1CB0F6` | Primary actions |
| Rocket Green | `#58CC02` | Success/progress |
| Star Yellow | `#FFC800` | Rewards/highlights |
| Space Purple | `#7C5CFF` | Special/premium |
| Deep Navy | `#101828` | Text/dark backgrounds |

## Contributing

1. Follow the existing patterns in `src/lib/mock-data/` for data structures.
2. API routes return `{ success: boolean, data?: ..., error?: string, meta?: ... }`.
3. Use `lucide-react` for icons. Use the `DynamicIcon` component for string-to-icon rendering.
4. Keep learner-facing text short, warm, and encouraging.
5. Never add content that could frighten, shame, or confuse a young child.
