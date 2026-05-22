# RocketReads — AI System Design

> **Current status**: All AI routes return mock responses. No real AI model calls are made. This document describes the intended production architecture.

---

## 1. AI Story Generation

### Purpose

Generate safe, levelled reading stories tailored to a learner's current reading level, target skill, and interests.

### Input

| Field | Type | Required |
|-------|------|----------|
| learnerAge | number | Yes |
| readingLevelId | string | Yes |
| targetSkillId | string | Yes |
| interest | string | No |
| wordCount | number | No (default by level) |
| language | string | No (default: "en") |

### Output

```json
{
  "title": "string",
  "storySections": [{ "text": "string" }],
  "vocabularyWords": [{ "word": "string", "definition": "string" }],
  "comprehensionQuestions": [{ "id": "string", "question": "string", "options": ["string"], "correctAnswer": 0, "explanation": "string", "type": "string" }],
  "targetSkill": "string",
  "readingLevel": "string",
  "safetyNotes": "string"
}
```

### Constraints

- Stories must pass content safety review before reaching learners
- Word count and sentence length must match reading level rules (see `docs/reading-taxonomy.md`)
- Decodability requirements: ≥90% for levels 1–3, ≥80% for level 4
- Target vocabulary words repeated 3–5 times in early levels
- No content from banned categories (see Section 6)

### Pipeline

```
Teacher/system requests story
  → Prompt builder constructs payload
  → AI generates story (GPT-4o)
  → Content safety review (automated AI check)
  → Reading-level alignment check (automated)
  → Story enters admin review queue
  → Human approves / requests changes / rejects
  → Approved stories available to learners
```

### Prompt File

`src/lib/ai/prompts/generate-story.md`

---

## 2. AI Reading Coach (Co-Pilot)

### Purpose

Provide real-time, encouraging support during read-aloud sessions. The Co-Pilot listens, helps with difficult words, and keeps the learner motivated.

### Input

| Field | Type | Required |
|-------|------|----------|
| learnerId | string | Yes |
| storyId | string | Yes |
| selectedWord | string | No |
| readingState | string | Yes |
| supportType | string | Yes |

### Reading States

| State | Co-Pilot Behaviour |
|-------|-------------------|
| `listening` | Silent or minimal encouragement |
| `struggling` | Offer phonics help or word breakdown |
| `stuck` | Provide the word after 2 attempts |
| `fluent` | Praise and move forward |
| `completed` | Celebrate and prompt comprehension |

### Support Types

| Type | Response Style |
|------|---------------|
| `encouragement` | "Great reading! Keep going." |
| `sound_help` | "Try /b/ — /u/ — /s/. Bus!" |
| `word_help` | Full word breakdown with sounds |
| `try_again` | "Almost! Try that word one more time." |
| `comprehension` | "What happened in the story?" |
| `celebration` | "Amazing! You read the whole story!" |

### Safety Rules

- Never shame or criticise
- Never say "wrong" or "no"
- Never use sarcasm or complex language
- Never discuss topics outside reading
- Always redirect off-topic input back to the story
- Limit response length to 1–2 short sentences

### Prompt File

`src/lib/ai/prompts/reading-coach.md`

---

## 3. AI Comprehension Support

### Purpose

Generate age-appropriate comprehension questions and provide gentle marking with educational feedback.

### Question Types (by level)

| Level | Types Available |
|-------|---------------|
| 3–4 | Literal recall only |
| 5 | Literal + vocabulary |
| 6 | Literal + sequencing |
| 7 | Literal + inferential + sequencing |
| 8 | All types + retelling |

### Feedback Rules

- Correct answers: Short celebration + brief explanation
- Incorrect answers: "Almost! Let's think again." + hint toward correct answer
- Never reveal correct answer immediately on first attempt
- After second incorrect attempt: Show answer with gentle explanation
- Never use negative language ("wrong", "incorrect", "no")

### Output

```json
{
  "questions": [
    {
      "id": "string",
      "question": "string",
      "options": ["string"],
      "correctAnswer": 0,
      "explanation": "string",
      "type": "literal_recall | sequencing | vocabulary | inference | retelling"
    }
  ],
  "feedback": {
    "correct": "string",
    "incorrect": "string",
    "hint": "string"
  }
}
```

### Prompt File

`src/lib/ai/prompts/comprehension-check.md`

---

## 4. Parent Report Generation

### Purpose

Generate warm, jargon-free weekly summaries that help parents understand their child's reading progress and provide one actionable home activity.

### Input

| Field | Type |
|-------|------|
| learnerId | string |
| weekStart | date |
| weekEnd | date |
| readingSessions | array |
| skillProgress | array |
| currentLevel | object |
| recentStories | array |

### Output Structure

```json
{
  "summary": "string (2-3 sentences, warm tone)",
  "whatImproved": "string (1 specific skill/behaviour)",
  "needsPractice": "string (1 specific area, framed positively)",
  "homeActivity": {
    "activity": "string",
    "duration": "5 minutes",
    "why": "string"
  },
  "encouragement": "string (1 sentence)"
}
```

### Tone Rules

- Write as if speaking to a caring but busy parent
- No educational jargon (no "phonemic awareness" — say "hearing sounds in words")
- Always start with what went well
- Frame challenges as "next steps" not "problems"
- Keep total report under 150 words
- Home activity must be achievable in 5 minutes with no materials

### Prompt File

`src/lib/ai/prompts/parent-report.md`

---

## 5. Teacher Recommendations

### Purpose

Provide actionable classroom recommendations based on learner reading data — priority learners, skill gaps, intervention groupings, and mission assignments.

### Input

| Field | Type |
|-------|------|
| classId | string (optional) |
| learnerIds | string[] (optional) |
| focusArea | string (optional) |
| learnerProfiles | array |
| recentScores | array |

### Output

```json
{
  "priorityLearners": [
    { "learnerId": "string", "reason": "string", "priority": "high|medium|low" }
  ],
  "interventionGroups": [
    {
      "name": "string",
      "focusSkill": "string",
      "learnerIds": ["string"],
      "recommendedMission": "string",
      "teacherAction": "string"
    }
  ],
  "classRecommendation": "string",
  "teacherActionPlan": [
    { "action": "string", "frequency": "string", "group": "string" }
  ]
}
```

### Grouping Logic

- 3+ learners with the same skill gap → form intervention group
- Priority: High (accuracy < 60%), Medium (60–75%), Low (75–85%)
- Recommendations refreshed weekly based on latest session data

### Prompt File

`src/lib/ai/prompts/teacher-recommendation.md`

---

## 6. Content Safety Review

### Purpose

Every piece of AI-generated content must pass a strict safety review before reaching children. This is the most critical AI system in RocketReads.

### Review Checklist

#### Critical Checks (auto-reject if failed)

| # | Check | Fail Action |
|---|-------|-------------|
| 1 | Contains violence or aggression | Reject |
| 2 | Contains scary/horror content | Reject |
| 3 | Contains adult themes or innuendo | Reject |
| 4 | Contains unsafe instructions | Reject |
| 5 | Contains discriminatory content | Reject |
| 6 | Contains personal data patterns | Reject |
| 7 | Contains religious/political content | Reject |
| 8 | Contains substance references | Reject |

#### Moderate Checks (flag for review)

| # | Check | Fail Action |
|---|-------|-------------|
| 9 | Vocabulary too difficult for level | Needs changes |
| 10 | Sentences too long for level | Needs changes |
| 11 | Cultural insensitivity detected | Needs changes |
| 12 | Gender/racial stereotyping | Needs changes |
| 13 | Decodability below threshold | Needs changes |
| 14 | Missing repetition for early levels | Needs changes |
| 15 | Ambiguous moral messaging | Needs changes |
| 16 | Reading level misalignment | Needs changes |

### Banned Content Categories

1. Violence, weapons, fighting
2. Death, dying, serious illness
3. Horror, monsters, nightmares
4. Bullying, exclusion, cruelty
5. Adult relationships, romance
6. Substance use (alcohol, drugs, smoking)
7. Dangerous activities children might imitate
8. Religious doctrine or proselytising
9. Political content or propaganda
10. Profanity or crude language
11. Personal data collection
12. Commercial advertising

### Output

```json
{
  "status": "approved | needs_changes | rejected",
  "overallRisk": "none | low | medium | high | critical",
  "criticalIssues": [],
  "moderateIssues": [],
  "readingLevelAlignment": { "pass": true, "notes": "string" },
  "culturalSensitivity": { "pass": true, "notes": "string" },
  "safetyVerdict": { "safeForChildren": true }
}
```

### Prompt File

`src/lib/ai/prompts/content-safety.md`

---

## 7. Human Review Workflow

AI-generated content is **never** shown directly to children without human approval.

### Workflow States

```
GENERATED → IN_REVIEW → APPROVED / NEEDS_CHANGES / REJECTED
```

### Review Queue (Admin)

Located at `/admin/ai-review`. The admin reviewer sees:

- Full story text
- Reading level alignment assessment
- Content safety assessment
- Vocabulary difficulty analysis
- Comprehension questions
- Safety checklist (pre-filled by AI)

### Reviewer Actions

| Action | Result |
|--------|--------|
| Approve | Story moves to learner library |
| Request Changes | Story returned to generation with notes |
| Reject | Story discarded with reason logged |

### Audit Trail

Every review decision is logged in `ai_reviews` table with:
- Reviewer ID
- Decision timestamp
- Status change
- Notes/reason
- Safety verdict snapshot

---

## 8. Prompt Files

All AI behaviour is controlled by markdown prompt files stored in `src/lib/ai/prompts/`:

| File | Purpose |
|------|---------|
| `generate-story.md` | Story generation instructions |
| `reading-coach.md` | Co-Pilot behaviour and tone |
| `comprehension-check.md` | Question generation and marking |
| `parent-report.md` | Parent-friendly report generation |
| `teacher-recommendation.md` | Teacher action recommendations |
| `content-safety.md` | Safety review checklist and rules |

### Prompt Design Principles

1. **Explicit safety boundaries** — every prompt starts with what NOT to do
2. **Structured output** — all prompts specify exact JSON output format
3. **Age-appropriate language** — prompts include vocabulary limits per level
4. **South African context** — prompts reference local names, settings, curriculum
5. **Short responses** — Co-Pilot prompts enforce 1–2 sentence maximum
6. **Testable** — prompts include example inputs and expected outputs

### Prompt Builders

`src/lib/ai/prompt-builders.ts` provides TypeScript functions that:
- Construct structured payloads for each AI route
- Validate required fields before sending
- Reference expected output fields for type checking
- Include `systemPromptRef` pointing to the correct .md file

---

## 9. Future Real AI Integration

### Phase 1: Story Generation (V1)

```typescript
// Future implementation pattern
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const response = await client.chat.completions.create({
  model: 'gpt-4o-mini', // Cost-effective for content generation
  messages: [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: JSON.stringify(payload) }
  ],
  response_format: { type: 'json_object' },
  temperature: 0.7, // Creative but controlled
});
```

### Phase 2: Reading Coach (V1–V2)

- Initially text-based (typed Co-Pilot messages)
- V2: Voice-to-voice using streaming (Deepgram + OpenAI)
- Requires WebSocket connection for real-time feedback
- Latency target: < 2 seconds from speech to response

### Phase 3: Voice Scoring (V2)

- Speech-to-text with word-level timestamps
- Word alignment against story text
- Accuracy and fluency calculation
- Requires child-speech-optimised model

### Model Selection Strategy

| Use Case | Model | Reason |
|----------|-------|--------|
| Story generation | GPT-4o-mini | Cost-effective, good creative output |
| Content safety | GPT-4o | Higher accuracy critical for safety |
| Reading coach | GPT-4o-mini | Fast, low-cost, short responses |
| Parent reports | GPT-4o-mini | Straightforward summarisation |
| Teacher recommendations | GPT-4o-mini | Pattern matching on structured data |

### Cost Estimation (Per 1000 Learners/Month)

| Operation | Frequency | Est. Cost |
|-----------|-----------|-----------|
| Story generation | 50 stories/month | ~$5 |
| Reading coach | 20,000 interactions | ~$15 |
| Parent reports | 4,000 reports | ~$3 |
| Teacher recommendations | 200 requests | ~$1 |
| Content safety reviews | 100 reviews | ~$2 |
| **Total** | | **~$26/month** |

---

## 10. Risks and Safeguards

### Risk Matrix

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| AI generates inappropriate content | Medium | Critical | Multi-layer review (AI + human) |
| AI shames or discourages child | Low | High | Strict prompt boundaries + testing |
| AI provides incorrect reading guidance | Medium | Medium | Phonics rules in prompt + teacher override |
| AI hallucrates facts in stories | Medium | Low | Content review catches factual issues |
| Data privacy breach (child data) | Low | Critical | Minimal data sent to AI; no PII in prompts |
| AI model unavailable/slow | Medium | Medium | Graceful fallback to cached/mock responses |
| Cost overrun from AI usage | Low | Medium | Rate limiting + usage monitoring |
| Bias in generated content | Medium | High | Diversity rules in prompts + review |

### Safety Principles

1. **No AI output reaches children without review** — stories go through approval queue
2. **Co-Pilot is constrained** — cannot discuss non-reading topics, cannot generate new content
3. **Minimal child data in prompts** — only reading level, skill gaps, and session context (no names, no personal details)
4. **Fail safe** — if AI is unavailable, show cached encouragement messages
5. **Human override always available** — teachers can disable AI recommendations
6. **Audit everything** — all AI inputs and outputs logged for review
7. **Regular prompt testing** — adversarial testing of prompts before deployment
8. **Age-gating** — different safety thresholds for 4–5 vs 6–7 vs 8–9 age bands

### Monitoring Plan

| Metric | Alert Threshold |
|--------|----------------|
| Safety review rejection rate | > 20% (prompt needs tuning) |
| Average Co-Pilot response time | > 3 seconds |
| Parent report comprehension complaints | > 5% |
| Teacher recommendation accuracy (feedback) | < 70% useful |
| AI cost per learner per month | > $0.10 |

### Incident Response

If inappropriate content is discovered:
1. Immediately remove content from learner access
2. Flag all content from same generation batch for re-review
3. Investigate prompt/model that produced the content
4. Update safety prompt with new rule
5. Re-run safety check on all recently approved content
6. Notify affected teachers/parents if content was accessed
