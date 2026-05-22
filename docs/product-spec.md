# RocketReads — Product Specification

## 1. Product Vision

RocketReads is an AI-powered reading companion that helps young learners (ages 4–9) build reading confidence through personalised stories, guided read-aloud missions, and measurable literacy progress.

The product turns reading practice into a space-themed adventure where children progress through planets, earn rewards, and receive real-time support from an AI Co-Pilot — while parents and teachers get clear, actionable insights without educational jargon.

### Why RocketReads Exists

- Many children in underserved communities lack access to patient, one-on-one reading support.
- Teachers manage large classes and cannot provide individualised reading practice daily.
- Parents want to help but don't know what to focus on or how to measure progress.
- Existing reading apps are either too gamified (no learning) or too academic (no engagement).

RocketReads bridges these gaps with adaptive AI coaching, structured skill progression, and reporting that serves every stakeholder.

---

## 2. Target Users

### Learners (ages 4–9)

- Primary users of the reading experience
- Interact via mobile-first, game-like interface
- Progress through reading levels (planets)
- Complete daily missions, read stories aloud, earn rewards
- Receive real-time encouragement from AI Co-Pilot

### Parents

- Monitor child's reading progress weekly
- Receive plain-language reports (no jargon)
- Get practical home activity suggestions
- See strengths and areas needing practice
- Do not need technical literacy to understand reports

### Teachers

- View class-level reading data at a glance
- Identify learners needing intervention
- Assign targeted reading missions
- Create intervention groups by skill gap
- Track fluency, comprehension, and engagement

### Admins (Content & Curriculum)

- Manage reading levels and skill taxonomy
- Review AI-generated stories for safety and alignment
- Monitor content pipeline (draft → review → approved)
- Maintain curriculum coverage across all levels

### Programme Sponsors (NGOs, CSI, Government)

- View aggregate impact metrics across schools
- Track programme reach, engagement, and outcomes
- Generate sponsor-ready reports
- Compare school performance within programmes

---

## 3. Core MVP Loop

The daily learning loop for a child:

```
┌─────────────────────────────────────────────────┐
│  1. LAUNCH CHECK (one-time placement)           │
│     → Determines starting reading level         │
├─────────────────────────────────────────────────┤
│  2. DAILY MISSION                               │
│     → Assigned based on level + skill gaps      │
├─────────────────────────────────────────────────┤
│  3. READ-ALOUD STORY                            │
│     → Levelled story matched to target skill    │
├─────────────────────────────────────────────────┤
│  4. AI CO-PILOT                                 │
│     → Listens, encourages, helps with words     │
├─────────────────────────────────────────────────┤
│  5. COMPREHENSION CHECK                         │
│     → 2–4 questions about the story             │
├─────────────────────────────────────────────────┤
│  6. REWARD MOMENT                               │
│     → Stars, rocket fuel, badges, streaks       │
├─────────────────────────────────────────────────┤
│  7. PARENT / TEACHER REPORTING                  │
│     → Progress visible to adults in real-time   │
└─────────────────────────────────────────────────┘
```

### Launch Check

- 5-question mini-assessment
- Covers letter recognition, sounds, blending, sight words, comprehension
- Feels like a game, not a test
- Places learner on the correct starting planet
- Run once at onboarding; can be retaken

### Daily Mission

- One featured mission per day
- Matches current reading level and skill focus
- Categories: story, sound, word, fluency, comprehension, bonus
- Estimated 3–7 minutes
- Rewards tied to completion

### Read-Aloud Story

- Levelled stories (60–200 words depending on level)
- Short sections displayed one at a time
- Vocabulary words are tappable for help
- AI Co-Pilot listens and provides feedback
- Calm, readable design with soft illustration placeholders

### AI Co-Pilot

- Warm, short, encouraging messages
- Helps sound out difficult words
- Never shames or punishes
- Provides "try again" support without frustration
- Asks comprehension prompts after reading

### Comprehension Check

- 2–4 multiple-choice questions per story
- Types: literal recall, sequencing, vocabulary, inference
- Gentle feedback (no harsh wrong states)
- Builds toward higher-order thinking at later levels

### Reward Moment

- Stars and rocket fuel earned per session
- Badges for milestones (first story, streak, level-up)
- Streak tracking (daily reading habit)
- Planet unlocks as reading level progresses
- Collection-style reward page

### Parent/Teacher Reporting

- Parents: weekly plain-language summary + home activity
- Teachers: class overview, intervention groups, skill gaps
- Generated automatically from reading session data

---

## 4. Feature Areas

### Learner Experience

| Feature | Description |
|---------|-------------|
| Mission Control | Home screen with daily mission, streak, fuel meter |
| Mission Map | Visual path through available missions |
| Story Reader | Read-aloud interface with AI Co-Pilot |
| Word Help | Tap any vocabulary word for sound-it-out guidance |
| Comprehension Flow | Post-story questions with gentle feedback |
| Rewards | Badge collection, streak, planets unlocked |
| Journey | Visual progress map through reading levels |

### Parent Experience

| Feature | Description |
|---------|-------------|
| Weekly Summary | Reading minutes, stories, level, streak |
| Progress View | Skill mastery, fluency, comprehension over time |
| Recommendations | Practical home activities (5-minute ideas) |
| AI Notes | Plain-language progress explanations |

### Teacher Experience

| Feature | Description |
|---------|-------------|
| Class Dashboard | KPIs, skill gaps, learners needing support |
| Learner Profiles | Individual detail with recommendations |
| Intervention Groups | Auto-grouped by shared skill gaps |
| Mission Assignment | Assign targeted missions to groups |
| Reports | Weekly activity, skill mastery, growth trends |

### Admin Experience

| Feature | Description |
|---------|-------------|
| Content Pipeline | Story review queue (AI-generated → approved) |
| Curriculum Management | Reading levels, skills, story alignment |
| AI Safety Review | Content safety checklist and approval workflow |
| Programme Dashboard | Multi-school impact metrics |

---

## 5. Success Metrics

### Learner Engagement

- Daily active learners (DAL)
- Average session duration (target: 5–10 min)
- Streak retention (% maintaining 3+ day streak)
- Mission completion rate
- Stories completed per week

### Learning Outcomes

- Reading level progression (planets unlocked over time)
- Fluency score improvement (words correct per minute)
- Comprehension score improvement
- Skill mastery rate (skills moving from "practising" to "mastered")
- Accuracy percentage trend

### Platform Health

- Teacher weekly active rate
- Parent report open rate
- Content pipeline throughput (stories approved per week)
- AI safety review pass rate
- Programme learner activation rate

---

## 6. User Journeys

### Journey 1: New Learner

1. Parent/teacher creates account
2. Learner opens app → sees Mission Control
3. Learner takes Rocket Launch Check (placement)
4. System assigns starting planet (e.g., Planet 3: Word Builder)
5. Daily mission appears → learner starts reading
6. AI Co-Pilot provides support during read-aloud
7. Comprehension questions follow the story
8. Rewards earned → streak begins
9. Parent receives first weekly summary

### Journey 2: Returning Learner

1. Learner opens app → sees streak and daily mission
2. Starts today's mission (matched to current skill gap)
3. Reads story with Co-Pilot support
4. Completes comprehension check
5. Earns stars, rocket fuel, maybe a badge
6. Checks rewards collection
7. Closes app (session: ~7 minutes)

### Journey 3: Teacher Weekly Workflow

1. Opens teacher dashboard Monday morning
2. Sees class KPIs and learners needing support
3. Reviews intervention groups (auto-generated)
4. Assigns targeted missions to struggling group
5. Checks class report on Friday
6. Notes improvement in blending group
7. Adjusts focus for next week

### Journey 4: Parent Check-in

1. Receives weekly summary notification
2. Opens parent dashboard
3. Sees: "Mia read 4 stories this week. Her fluency improved."
4. Sees recommended home activity: "Practise these 5 sight words at bedtime"
5. Feels reassured and informed
6. Asks child about their reading rocket progress

### Journey 5: Programme Sponsor Review

1. Opens programme dashboard (quarterly)
2. Sees: 450 learners across 6 schools
3. Reviews impact KPIs: reading minutes, level growth, engagement
4. Downloads sponsor report
5. Shares results with board/funders

---

## 7. Future Roadmap (Summary)

| Phase | Focus |
|-------|-------|
| MVP | Core loop with mock data, placement, reading, rewards |
| V1 | Real database, auth, AI story generation, basic voice |
| V2 | Real read-aloud scoring, adaptive missions, parent notifications |
| V3 | Multi-language, offline mode, teacher collaboration |
| Enterprise | Multi-programme, sponsor portals, government integration |

See `docs/roadmap.md` for detailed phase breakdown.

---

## 8. Product Principles

### 1. Child-first, always

Every design decision starts with "How does this feel for a 5-year-old?" The app must feel magical, not educational. Reading is an adventure, not homework.

### 2. Never shame

Wrong answers get "Let's try again" — never red crosses or failure sounds. The Co-Pilot is patient and encouraging. Streaks are celebrated but not punished when broken.

### 3. Useful for adults in 30 seconds

Parents and teachers are busy. Dashboards must communicate the most important thing in under 30 seconds. No jargon. No dense tables. Clear next actions.

### 4. Safety is non-negotiable

All content reviewed for child safety. No scary, violent, biased, or adult material. AI outputs are reviewed before reaching children. Content safety prompt is strict and production-grade.

### 5. Progress must be real

Gamification supports learning, not replaces it. Rewards are tied to genuine reading effort. Levels map to real literacy milestones (not inflated progress).

### 6. Works for the whole system

A reading app that only serves the child fails. RocketReads serves the ecosystem: child reads → parent understands → teacher intervenes → programme measures impact.

### 7. Start small, prove value, expand

MVP proves the core loop works. Each phase adds capability only when the previous phase demonstrates value. Don't build enterprise features before 10 children love reading with the app.

### 8. South African context-aware

Content reflects South African learners, names, and contexts. Supports multilingual readiness (English first, with architecture for isiZulu, Afrikaans, isiXhosa). Aligns with CAPS curriculum structure where relevant.
