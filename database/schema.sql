-- ============================================================
-- RocketReads Database Schema
-- Supabase / PostgreSQL compatible
-- ============================================================
-- TODO: Enable Row-Level Security (RLS) on all tables after auth integration
-- TODO: Create auth policies per role (learner, parent, teacher, admin)
-- TODO: Add school/programme-based access controls
-- TODO: Add pg_cron jobs for weekly report generation
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. users
-- Base authentication table. All roles link back here.
-- Managed by Supabase Auth in production.
-- ============================================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('learner', 'parent', 'teacher', 'admin')),
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- TODO: RLS policy — users can only read their own row
-- TODO: Admin can read all users

-- ============================================================
-- 2. schools
-- Schools or centres participating in RocketReads programmes.
-- ============================================================
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  region TEXT,
  district TEXT,
  province TEXT,
  country TEXT DEFAULT 'South Africa',
  contact_email TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_schools_region ON schools(region);

-- ============================================================
-- 3. programmes
-- Funded literacy programmes (CSI/NGO/government).
-- ============================================================
CREATE TABLE programmes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  sponsor_name TEXT,
  region TEXT,
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Link schools to programmes (many-to-many)
CREATE TABLE programme_schools (
  programme_id UUID NOT NULL REFERENCES programmes(id) ON DELETE CASCADE,
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (programme_id, school_id)
);

-- ============================================================
-- 4. teachers
-- Teacher profiles linked to a user and a school.
-- ============================================================
CREATE TABLE teachers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  class_name TEXT,
  grade TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_teachers_user ON teachers(user_id);
CREATE INDEX idx_teachers_school ON teachers(school_id);

-- TODO: RLS — teachers can only see learners in their school/class

-- ============================================================
-- 5. parents
-- Parent profiles linked to a user.
-- ============================================================
CREATE TABLE parents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  preferred_language TEXT DEFAULT 'en',
  notification_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_parents_user ON parents(user_id);

-- ============================================================
-- 6. learners
-- Child learner profiles. Linked to parent and optionally teacher/school.
-- ============================================================
CREATE TABLE learners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  parent_id UUID REFERENCES parents(id) ON DELETE SET NULL,
  teacher_id UUID REFERENCES teachers(id) ON DELETE SET NULL,
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age BETWEEN 3 AND 12),
  grade TEXT,
  avatar_url TEXT,
  current_reading_level_id UUID,
  reading_minutes_this_week INTEGER DEFAULT 0,
  total_words_read INTEGER DEFAULT 0,
  stories_completed INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  fluency_score INTEGER DEFAULT 0 CHECK (fluency_score BETWEEN 0 AND 100),
  comprehension_score INTEGER DEFAULT 0 CHECK (comprehension_score BETWEEN 0 AND 100),
  accuracy_percentage INTEGER DEFAULT 0 CHECK (accuracy_percentage BETWEEN 0 AND 100),
  skill_gaps TEXT[] DEFAULT '{}',
  strengths TEXT[] DEFAULT '{}',
  last_active TIMESTAMPTZ,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'needs_support')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_learners_parent ON learners(parent_id);
CREATE INDEX idx_learners_teacher ON learners(teacher_id);
CREATE INDEX idx_learners_school ON learners(school_id);
CREATE INDEX idx_learners_level ON learners(current_reading_level_id);
CREATE INDEX idx_learners_status ON learners(status);

-- TODO: RLS — parents see only their children
-- TODO: RLS — teachers see only learners in their class

-- ============================================================
-- 7. reading_levels
-- The 9 RocketReads reading levels (Launchpad 0 to Planet 8).
-- ============================================================
CREATE TABLE reading_levels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  planet_name TEXT NOT NULL,
  level_order INTEGER NOT NULL UNIQUE,
  description TEXT,
  focus_area TEXT,
  colour_theme TEXT,
  soft_background TEXT,
  icon_placeholder TEXT,
  sample_skills TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_reading_levels_order ON reading_levels(level_order);

-- Add FK now that reading_levels exists
ALTER TABLE learners
  ADD CONSTRAINT fk_learners_reading_level
  FOREIGN KEY (current_reading_level_id) REFERENCES reading_levels(id) ON DELETE SET NULL;

-- ============================================================
-- 8. skills
-- Reading skills taxonomy linked to levels.
-- ============================================================
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  reading_level_id UUID NOT NULL REFERENCES reading_levels(id) ON DELETE CASCADE,
  mastery_indicator TEXT,
  sample_activity TEXT,
  learner_friendly_label TEXT,
  teacher_explanation TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_skills_level ON skills(reading_level_id);

-- ============================================================
-- 9. stories
-- Reading stories — human-authored or AI-generated.
-- ============================================================
CREATE TABLE stories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  reading_level_id UUID NOT NULL REFERENCES reading_levels(id) ON DELETE RESTRICT,
  target_skill_id UUID REFERENCES skills(id) ON DELETE SET NULL,
  word_count INTEGER NOT NULL DEFAULT 0,
  estimated_minutes INTEGER DEFAULT 3,
  sections JSONB NOT NULL DEFAULT '[]',
  vocabulary_words JSONB DEFAULT '[]',
  comprehension_questions JSONB DEFAULT '[]',
  illustration_placeholder TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'in_review', 'approved', 'needs_changes', 'rejected')),
  created_by_ai BOOLEAN DEFAULT false,
  safety_status TEXT DEFAULT 'pending' CHECK (safety_status IN ('pending', 'safe', 'flagged', 'rejected')),
  review_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_stories_level ON stories(reading_level_id);
CREATE INDEX idx_stories_skill ON stories(target_skill_id);
CREATE INDEX idx_stories_status ON stories(status);
CREATE INDEX idx_stories_safety ON stories(safety_status);

-- ============================================================
-- 10. missions
-- Reading missions assigned to learners.
-- ============================================================
CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('story', 'sound', 'word', 'fluency', 'comprehension', 'bonus')),
  description TEXT,
  reading_level_id UUID NOT NULL REFERENCES reading_levels(id) ON DELETE RESTRICT,
  target_skill_id UUID REFERENCES skills(id) ON DELETE SET NULL,
  story_id UUID REFERENCES stories(id) ON DELETE SET NULL,
  estimated_minutes INTEGER DEFAULT 5,
  reward_type TEXT DEFAULT 'stars' CHECK (reward_type IN ('stars', 'badge', 'rocket_fuel', 'planet_unlock')),
  reward_value INTEGER DEFAULT 10,
  icon_placeholder TEXT,
  learner_friendly_instruction TEXT,
  is_daily BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_missions_level ON missions(reading_level_id);
CREATE INDEX idx_missions_category ON missions(category);
CREATE INDEX idx_missions_skill ON missions(target_skill_id);
CREATE INDEX idx_missions_daily ON missions(is_daily) WHERE is_daily = true;

-- ============================================================
-- 11. learner_missions
-- Tracks which missions a learner has started/completed.
-- ============================================================
CREATE TABLE learner_missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  learner_id UUID NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  mission_id UUID NOT NULL REFERENCES missions(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'assigned' CHECK (status IN ('assigned', 'in_progress', 'completed', 'skipped')),
  assigned_by UUID REFERENCES teachers(id) ON DELETE SET NULL,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  score INTEGER,
  reward_earned INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_learner_missions_learner ON learner_missions(learner_id);
CREATE INDEX idx_learner_missions_mission ON learner_missions(mission_id);
CREATE INDEX idx_learner_missions_status ON learner_missions(status);
CREATE UNIQUE INDEX idx_learner_missions_unique ON learner_missions(learner_id, mission_id);

-- ============================================================
-- 12. reading_sessions
-- Records of each read-aloud session.
-- ============================================================
CREATE TABLE reading_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  learner_id UUID NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  mission_id UUID REFERENCES missions(id) ON DELETE SET NULL,
  duration_seconds INTEGER DEFAULT 0,
  words_read INTEGER DEFAULT 0,
  words_correct_per_minute INTEGER DEFAULT 0,
  accuracy_percentage INTEGER DEFAULT 0 CHECK (accuracy_percentage BETWEEN 0 AND 100),
  fluency_score INTEGER DEFAULT 0 CHECK (fluency_score BETWEEN 0 AND 100),
  comprehension_score INTEGER DEFAULT 0 CHECK (comprehension_score BETWEEN 0 AND 100),
  support_flags TEXT[] DEFAULT '{}',
  reward_earned INTEGER DEFAULT 0,
  learner_feedback TEXT,
  parent_summary TEXT,
  teacher_summary TEXT,
  completed_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_sessions_learner ON reading_sessions(learner_id);
CREATE INDEX idx_sessions_story ON reading_sessions(story_id);
CREATE INDEX idx_sessions_completed ON reading_sessions(completed_at);

-- TODO: Add audio recording reference column when voice pipeline is ready

-- ============================================================
-- 13. comprehension_responses
-- Individual answers to comprehension questions.
-- ============================================================
CREATE TABLE comprehension_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES reading_sessions(id) ON DELETE CASCADE,
  learner_id UUID NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  selected_answer INTEGER NOT NULL,
  is_correct BOOLEAN NOT NULL,
  response_time_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_comp_responses_session ON comprehension_responses(session_id);
CREATE INDEX idx_comp_responses_learner ON comprehension_responses(learner_id);

-- ============================================================
-- 14. badges
-- Available badges/achievements in the system.
-- ============================================================
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  icon_placeholder TEXT,
  category TEXT DEFAULT 'achievement' CHECK (category IN ('achievement', 'streak', 'milestone', 'special')),
  requirement_type TEXT,
  requirement_value INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- 15. learner_badges
-- Badges earned by learners.
-- ============================================================
CREATE TABLE learner_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  learner_id UUID NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_learner_badges_learner ON learner_badges(learner_id);
CREATE UNIQUE INDEX idx_learner_badges_unique ON learner_badges(learner_id, badge_id);

-- ============================================================
-- 16. ai_reviews
-- Tracks AI content safety reviews for generated stories.
-- ============================================================
CREATE TABLE ai_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  reviewer_type TEXT DEFAULT 'ai' CHECK (reviewer_type IN ('ai', 'human')),
  reviewer_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  status TEXT NOT NULL CHECK (status IN ('approved', 'needs_changes', 'rejected')),
  overall_risk_level TEXT DEFAULT 'none' CHECK (overall_risk_level IN ('none', 'low', 'medium', 'high', 'critical')),
  critical_issues JSONB DEFAULT '[]',
  moderate_issues JSONB DEFAULT '[]',
  reading_level_alignment JSONB DEFAULT '{}',
  cultural_sensitivity JSONB DEFAULT '{}',
  safety_verdict JSONB DEFAULT '{}',
  reviewer_notes TEXT,
  recommended_action TEXT,
  reviewed_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_ai_reviews_story ON ai_reviews(story_id);
CREATE INDEX idx_ai_reviews_status ON ai_reviews(status);
CREATE INDEX idx_ai_reviews_risk ON ai_reviews(overall_risk_level);

-- ============================================================
-- Helper: updated_at trigger function
-- Automatically updates updated_at on row modification.
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_schools_updated_at BEFORE UPDATE ON schools FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_programmes_updated_at BEFORE UPDATE ON programmes FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_teachers_updated_at BEFORE UPDATE ON teachers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_parents_updated_at BEFORE UPDATE ON parents FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_learners_updated_at BEFORE UPDATE ON learners FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_stories_updated_at BEFORE UPDATE ON stories FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_missions_updated_at BEFORE UPDATE ON missions FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- END OF SCHEMA
-- ============================================================
-- TODO: Add RLS policies after Supabase Auth is connected
-- TODO: Add storage bucket for audio recordings
-- TODO: Add realtime subscriptions for teacher dashboard
-- TODO: Add pg_cron scheduled jobs for weekly report generation
-- TODO: Add programme-level access controls (teachers only see their school's data)
