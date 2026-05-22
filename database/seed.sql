-- ============================================================
-- RocketReads Seed Data
-- Aligned with mock data in lib/mock-data/
-- Run after schema.sql
-- ============================================================

-- ============================================================
-- Reading Levels (Launchpad 0 to Planet 8)
-- ============================================================
INSERT INTO reading_levels (id, name, planet_name, level_order, description, focus_area, colour_theme, soft_background, icon_placeholder, sample_skills) VALUES
  ('rl-0', 'Pre-reader', 'Launchpad 0', 0, 'Getting ready to read', 'Print awareness and letter familiarity', '#7C5CFF', '#F1EDFF', '🚀', ARRAY['Print awareness', 'Letter recognition']),
  ('rl-1', 'Letter Explorer', 'Planet 1', 1, 'Learning letters and their shapes', 'Letter recognition and formation', '#1CB0F6', '#EAF7FF', '🌍', ARRAY['Letter recognition', 'Letter-sound knowledge']),
  ('rl-2', 'Sound Starter', 'Planet 2', 2, 'Connecting letters to sounds', 'Letter-sound correspondence', '#58CC02', '#ECFBE4', '🪐', ARRAY['Letter-sound knowledge', 'Phonemic awareness']),
  ('rl-3', 'Word Builder', 'Planet 3', 3, 'Building simple words', 'Blending and CVC words', '#FFC800', '#FFF7D6', '⭐', ARRAY['Blending', 'CVC decoding']),
  ('rl-4', 'Sentence Pilot', 'Planet 4', 4, 'Reading short sentences', 'Sight words and sentence reading', '#FF6B6B', '#FFF0F0', '🛸', ARRAY['Sight words', 'Sentence reading']),
  ('rl-5', 'Story Explorer', 'Planet 5', 5, 'Reading short stories', 'Fluency and vocabulary', '#1CB0F6', '#EAF7FF', '📖', ARRAY['Vocabulary', 'Fluency']),
  ('rl-6', 'Fluency Flyer', 'Planet 6', 6, 'Reading with expression', 'Fluency and expression', '#58CC02', '#ECFBE4', '✈️', ARRAY['Fluency', 'Expression']),
  ('rl-7', 'Comprehension Commander', 'Planet 7', 7, 'Understanding what you read', 'Comprehension strategies', '#7C5CFF', '#F1EDFF', '🎯', ARRAY['Literal comprehension', 'Inferential comprehension']),
  ('rl-8', 'Independent Reader', 'Planet 8', 8, 'Reading independently with confidence', 'Independent reading and written response', '#FFC800', '#FFF7D6', '🏆', ARRAY['Retelling', 'Written response']);

-- ============================================================
-- Skills (aligned with mock-data/skills.ts)
-- ============================================================
INSERT INTO skills (id, name, description, reading_level_id, mastery_indicator, sample_activity, learner_friendly_label, teacher_explanation) VALUES
  ('skill-1', 'Print awareness', 'Understanding that print carries meaning', 'rl-0', 'Points to words while being read to', 'Point to where reading starts on the page', 'I know books have words!', 'Can identify front cover, title, and directionality of print'),
  ('skill-2', 'Letter recognition', 'Identifying uppercase and lowercase letters', 'rl-1', 'Recognises 20+ letters by name', 'Name the letters you see', 'I know my letters!', 'Can name most uppercase and lowercase letters on sight'),
  ('skill-3', 'Letter-sound knowledge', 'Knowing the sound each letter makes', 'rl-2', 'Gives correct sound for 20+ letters', 'Say the sound this letter makes', 'I know letter sounds!', 'Associates graphemes with their primary phonemes'),
  ('skill-4', 'Phonemic awareness', 'Hearing and manipulating individual sounds', 'rl-2', 'Segments 3-sound words independently', 'Break this word into sounds', 'I can hear sounds in words!', 'Can isolate, blend, and segment phonemes in simple words'),
  ('skill-5', 'Rhyming', 'Recognising and producing rhyming words', 'rl-2', 'Identifies rhyming pairs consistently', 'Which words rhyme?', 'I can find words that rhyme!', 'Identifies and generates rhyming word pairs'),
  ('skill-6', 'Segmenting', 'Breaking words into individual sounds', 'rl-2', 'Segments CVC words into phonemes', 'Break the word into its sounds', 'I can split words into sounds!', 'Segments words into individual phonemes for spelling'),
  ('skill-7', 'Blending', 'Combining sounds to form words', 'rl-3', 'Blends 3-4 sounds into words fluently', 'Put these sounds together', 'I can put sounds together!', 'Blends phonemes smoothly to decode unfamiliar words'),
  ('skill-8', 'CVC decoding', 'Reading consonant-vowel-consonant words', 'rl-3', 'Reads CVC words without sounding out', 'Read these short words', 'I can read short words!', 'Decodes CVC words with automaticity'),
  ('skill-9', 'Sight words', 'Recognising high-frequency words instantly', 'rl-4', 'Reads 50+ sight words automatically', 'Read these words quickly', 'I know lots of words by sight!', 'Recognises high-frequency words without decoding'),
  ('skill-10', 'Vocabulary', 'Understanding word meanings in context', 'rl-5', 'Explains word meanings from context', 'What does this word mean?', 'I learn new words!', 'Uses context clues to determine word meaning'),
  ('skill-11', 'Sentence reading', 'Reading complete sentences fluently', 'rl-4', 'Reads simple sentences at 40+ wpm', 'Read this sentence out loud', 'I can read whole sentences!', 'Reads connected text with appropriate phrasing'),
  ('skill-12', 'Fluency', 'Reading at an appropriate pace with accuracy', 'rl-6', 'Reads at 60+ wpm with 95% accuracy', 'Read this passage smoothly', 'I read smoothly!', 'Reads grade-level text with appropriate rate and accuracy'),
  ('skill-13', 'Expression', 'Reading with appropriate intonation', 'rl-6', 'Uses expression for dialogue and punctuation', 'Read this like the character would say it', 'I read with feeling!', 'Reads with prosody matching text meaning and punctuation'),
  ('skill-14', 'Literal comprehension', 'Recalling facts directly stated in text', 'rl-7', 'Answers who/what/where questions correctly', 'What happened in the story?', 'I remember the story!', 'Recalls explicitly stated information from text'),
  ('skill-15', 'Inferential comprehension', 'Understanding implied meanings', 'rl-7', 'Makes logical inferences from text evidence', 'Why do you think that happened?', 'I can figure things out!', 'Makes inferences using text evidence and prior knowledge'),
  ('skill-16', 'Sequencing', 'Ordering story events correctly', 'rl-7', 'Retells events in correct order', 'What happened first, next, last?', 'I know the order!', 'Identifies and recalls sequence of events in narrative text'),
  ('skill-17', 'Retelling', 'Summarising a story in own words', 'rl-8', 'Retells with beginning, middle, end', 'Tell me what the story was about', 'I can retell stories!', 'Provides coherent oral summary including key story elements'),
  ('skill-18', 'Written response', 'Writing about what was read', 'rl-8', 'Writes 2-3 sentences about a text', 'Write about your favourite part', 'I can write about stories!', 'Composes written responses demonstrating comprehension');

-- ============================================================
-- One Programme
-- ============================================================
INSERT INTO programmes (id, name, sponsor_name, region, start_date, end_date, is_active) VALUES
  ('prog-1', 'Western Cape Literacy Initiative', 'FutureReads Foundation', 'Western Cape', '2026-01-15', '2026-12-15', true);

-- ============================================================
-- One School
-- ============================================================
INSERT INTO schools (id, name, region, district, province, country, contact_email, is_active) VALUES
  ('school-1', 'Sunrise Primary School', 'Cape Town Metro', 'Metro South', 'Western Cape', 'South Africa', 'admin@sunriseprimary.co.za', true);

-- Link school to programme
INSERT INTO programme_schools (programme_id, school_id) VALUES
  ('prog-1', 'school-1');

-- ============================================================
-- One Teacher
-- ============================================================
INSERT INTO users (id, email, role, display_name, is_active) VALUES
  ('user-teacher-1', 'ms.nkosi@sunriseprimary.co.za', 'teacher', 'Ms Nkosi', true);

INSERT INTO teachers (id, user_id, school_id, class_name, grade) VALUES
  ('teacher-1', 'user-teacher-1', 'school-1', 'Grade 1A', 'Grade 1');

-- ============================================================
-- One Parent
-- ============================================================
INSERT INTO users (id, email, role, display_name, is_active) VALUES
  ('user-parent-1', 'sarah.johnson@email.com', 'parent', 'Sarah Johnson', true);

INSERT INTO parents (id, user_id, preferred_language, notification_enabled) VALUES
  ('parent-1', 'user-parent-1', 'en', true);

-- ============================================================
-- Learners (aligned with mock-data/learners.ts)
-- ============================================================
INSERT INTO users (id, email, role, display_name, is_active) VALUES
  ('user-learner-1', 'mia@rocketreads.app', 'learner', 'Mia', true),
  ('user-learner-2', 'thabo@rocketreads.app', 'learner', 'Thabo', true),
  ('user-learner-3', 'amara@rocketreads.app', 'learner', 'Amara', true),
  ('user-learner-4', 'liam@rocketreads.app', 'learner', 'Liam', true),
  ('user-learner-5', 'zara@rocketreads.app', 'learner', 'Zara', true);

INSERT INTO learners (id, user_id, parent_id, teacher_id, school_id, name, age, grade, current_reading_level_id, reading_minutes_this_week, total_words_read, stories_completed, streak_days, fluency_score, comprehension_score, accuracy_percentage, skill_gaps, strengths, last_active, status) VALUES
  ('learner-1', 'user-learner-1', 'parent-1', 'teacher-1', 'school-1', 'Mia', 6, 'Grade 1', 'rl-3', 45, 1200, 8, 5, 72, 78, 85, ARRAY['Fluency', 'Expression'], ARRAY['Sight words', 'Blending', 'CVC decoding'], now() - INTERVAL '1 day', 'active'),
  ('learner-2', 'user-learner-2', NULL, 'teacher-1', 'school-1', 'Thabo', 5, 'Grade R', 'rl-2', 20, 450, 3, 2, 38, 45, 62, ARRAY['Blending', 'CVC decoding'], ARRAY['Letter recognition', 'Letter-sound knowledge'], now() - INTERVAL '2 days', 'needs_support'),
  ('learner-3', 'user-learner-3', NULL, 'teacher-1', 'school-1', 'Amara', 6, 'Grade 1', 'rl-2', 10, 280, 2, 1, 32, 40, 55, ARRAY['Blending', 'CVC decoding', 'Segmenting'], ARRAY['Letter recognition'], now() - INTERVAL '4 days', 'needs_support'),
  ('learner-4', 'user-learner-4', NULL, 'teacher-1', 'school-1', 'Liam', 7, 'Grade 1', 'rl-4', 35, 2100, 12, 4, 58, 62, 78, ARRAY['Sight words', 'Fluency'], ARRAY['Blending', 'CVC decoding', 'Sentence reading'], now() - INTERVAL '1 day', 'active'),
  ('learner-5', 'user-learner-5', NULL, 'teacher-1', 'school-1', 'Zara', 7, 'Grade 2', 'rl-5', 55, 3400, 18, 7, 75, 80, 90, ARRAY['Inferential comprehension'], ARRAY['Fluency', 'Vocabulary', 'Literal comprehension'], now(), 'active');

-- ============================================================
-- Stories (sample — aligned with mock-data/stories.ts)
-- ============================================================
INSERT INTO stories (id, title, reading_level_id, target_skill_id, word_count, estimated_minutes, sections, vocabulary_words, comprehension_questions, illustration_placeholder, status, created_by_ai, safety_status) VALUES
  ('story-1', 'The Big Red Bus', 'rl-3', 'skill-7', 85, 3,
    '[{"text": "Sam got on the big red bus. The bus went up the hill."}, {"text": "Sam sat at the top. He could see the park."}, {"text": "The bus stopped. Sam got off and ran to the swings."}]'::jsonb,
    '[{"word": "bus", "definition": "A big vehicle that carries people"}, {"word": "hill", "definition": "A small mountain"}]'::jsonb,
    '[{"id": "q1", "question": "What colour was the bus?", "options": ["Red", "Blue", "Green", "Yellow"], "correctAnswer": 0, "explanation": "The story says it was a big red bus.", "type": "literal_recall"}]'::jsonb,
    '🚌', 'approved', false, 'safe'),
  ('story-2', 'Cat on a Mat', 'rl-3', 'skill-8', 60, 2,
    '[{"text": "The cat sat on a mat. The cat is fat."}, {"text": "The cat had a nap. The cat got up."}, {"text": "The cat ran to the hat. Silly cat!"}]'::jsonb,
    '[{"word": "mat", "definition": "A flat thing you sit on"}, {"word": "nap", "definition": "A short sleep"}]'::jsonb,
    '[{"id": "q1", "question": "Where did the cat sit?", "options": ["On a mat", "On a bed", "On a chair", "On a box"], "correctAnswer": 0, "explanation": "The cat sat on a mat.", "type": "literal_recall"}]'::jsonb,
    '🐱', 'approved', false, 'safe'),
  ('story-3', 'Mia and the Moon', 'rl-5', 'skill-10', 150, 5,
    '[{"text": "Mia looked up at the night sky. The moon was big and bright tonight."}, {"text": "She wondered what it would be like to visit the moon. Would it be cold? Would she float?"}, {"text": "Her dad said the moon was very far away. But one day, people might live there."}, {"text": "Mia smiled. She would keep looking at the moon and dreaming."}]'::jsonb,
    '[{"word": "wondered", "definition": "Thought about something with curiosity"}, {"word": "float", "definition": "To hang in the air without falling"}]'::jsonb,
    '[{"id": "q1", "question": "What did Mia look at?", "options": ["The moon", "The sun", "A star", "A bird"], "correctAnswer": 0, "explanation": "Mia looked up at the moon.", "type": "literal_recall"}, {"id": "q2", "question": "Why do you think Mia smiled at the end?", "options": ["She was happy dreaming about the moon", "She saw a funny face", "She found a toy", "Her friend arrived"], "correctAnswer": 0, "explanation": "Mia smiled because she enjoyed dreaming about visiting the moon.", "type": "inference"}]'::jsonb,
    '🌙', 'approved', true, 'safe');

-- ============================================================
-- Missions (sample — aligned with mock-data/missions.ts)
-- ============================================================
INSERT INTO missions (id, title, category, description, reading_level_id, target_skill_id, story_id, estimated_minutes, reward_type, reward_value, icon_placeholder, learner_friendly_instruction, is_daily) VALUES
  ('mission-1', 'Read The Big Red Bus', 'story', 'Read a fun story about Sam and the bus', 'rl-3', 'skill-7', 'story-1', 5, 'stars', 20, '🚌', 'Read the story about Sam and his bus ride!', true),
  ('mission-2', 'Sound Blending: CVC Words', 'sound', 'Practise blending sounds to make words', 'rl-3', 'skill-7', NULL, 5, 'rocket_fuel', 15, '🔊', 'Put sounds together to make words!', false),
  ('mission-3', 'Cat on a Mat', 'story', 'Read a silly story about a cat', 'rl-3', 'skill-8', 'story-2', 4, 'stars', 15, '🐱', 'Read about a funny cat!', false),
  ('mission-4', 'Sight Word Sprint', 'word', 'Practise reading common words quickly', 'rl-4', 'skill-9', NULL, 5, 'stars', 20, '👀', 'Read these words as fast as you can!', false),
  ('mission-5', 'Moon Story Adventure', 'story', 'Read about Mia and the moon', 'rl-5', 'skill-10', 'story-3', 7, 'badge', 1, '🌙', 'Read a story about the moon!', false),
  ('mission-6', 'Letter Sound Match', 'sound', 'Match letters to their sounds', 'rl-2', 'skill-3', NULL, 4, 'stars', 10, '🔤', 'Match each letter to its sound!', false),
  ('mission-7', 'Fluency Challenge', 'fluency', 'Read a passage smoothly and quickly', 'rl-6', 'skill-12', NULL, 5, 'rocket_fuel', 25, '⚡', 'Read this passage as smoothly as you can!', false),
  ('mission-8', 'Story Detective', 'comprehension', 'Answer questions about a story', 'rl-7', 'skill-14', NULL, 6, 'badge', 1, '🔍', 'Find the answers hidden in the story!', false),
  ('mission-9', 'Rhyme Time', 'sound', 'Find words that rhyme', 'rl-2', 'skill-5', NULL, 4, 'stars', 10, '🎵', 'Find the words that sound the same!', false),
  ('mission-10', 'Word Builder Challenge', 'word', 'Build words from letter tiles', 'rl-3', 'skill-8', NULL, 5, 'rocket_fuel', 15, '🧱', 'Use letters to build words!', false);

-- ============================================================
-- Badges
-- ============================================================
INSERT INTO badges (id, name, description, icon_placeholder, category, requirement_type, requirement_value) VALUES
  ('badge-1', 'First Story', 'Complete your first story', '📖', 'milestone', 'stories_completed', 1),
  ('badge-2', 'Reading Streak 3', 'Read for 3 days in a row', '🔥', 'streak', 'streak_days', 3),
  ('badge-3', 'Reading Streak 7', 'Read for 7 days in a row', '⭐', 'streak', 'streak_days', 7),
  ('badge-4', 'Word Builder', 'Read 500 words total', '🧱', 'milestone', 'total_words_read', 500),
  ('badge-5', 'Story Explorer', 'Complete 5 stories', '🗺️', 'milestone', 'stories_completed', 5),
  ('badge-6', 'Planet Hopper', 'Reach Planet 3', '🪐', 'milestone', 'reading_level', 3),
  ('badge-7', 'Speed Reader', 'Reach 60 words per minute', '⚡', 'achievement', 'fluency_score', 60),
  ('badge-8', 'Comprehension Star', 'Score 80% on comprehension', '🎯', 'achievement', 'comprehension_score', 80),
  ('badge-9', 'Reading Rocket', 'Read for 100 minutes total', '🚀', 'milestone', 'reading_minutes', 100),
  ('badge-10', 'Super Streak 14', 'Read for 14 days in a row', '💫', 'streak', 'streak_days', 14);

-- Award some badges to learners
INSERT INTO learner_badges (learner_id, badge_id, earned_at) VALUES
  ('learner-1', 'badge-1', now() - INTERVAL '30 days'),
  ('learner-1', 'badge-2', now() - INTERVAL '20 days'),
  ('learner-1', 'badge-4', now() - INTERVAL '10 days'),
  ('learner-1', 'badge-5', now() - INTERVAL '5 days'),
  ('learner-1', 'badge-6', now() - INTERVAL '15 days'),
  ('learner-2', 'badge-1', now() - INTERVAL '14 days'),
  ('learner-4', 'badge-1', now() - INTERVAL '25 days'),
  ('learner-4', 'badge-2', now() - INTERVAL '18 days'),
  ('learner-4', 'badge-3', now() - INTERVAL '8 days'),
  ('learner-4', 'badge-4', now() - INTERVAL '12 days'),
  ('learner-4', 'badge-5', now() - INTERVAL '4 days'),
  ('learner-5', 'badge-1', now() - INTERVAL '40 days'),
  ('learner-5', 'badge-2', now() - INTERVAL '35 days'),
  ('learner-5', 'badge-3', now() - INTERVAL '28 days'),
  ('learner-5', 'badge-4', now() - INTERVAL '30 days'),
  ('learner-5', 'badge-5', now() - INTERVAL '20 days'),
  ('learner-5', 'badge-6', now() - INTERVAL '25 days'),
  ('learner-5', 'badge-7', now() - INTERVAL '10 days'),
  ('learner-5', 'badge-8', now() - INTERVAL '7 days');

-- ============================================================
-- Learner Missions (sample assignments)
-- ============================================================
INSERT INTO learner_missions (learner_id, mission_id, status, assigned_by, started_at, completed_at, score, reward_earned) VALUES
  ('learner-1', 'mission-1', 'completed', 'teacher-1', now() - INTERVAL '3 days', now() - INTERVAL '3 days', 85, 20),
  ('learner-1', 'mission-3', 'completed', 'teacher-1', now() - INTERVAL '2 days', now() - INTERVAL '2 days', 90, 15),
  ('learner-1', 'mission-2', 'in_progress', 'teacher-1', now() - INTERVAL '1 day', NULL, NULL, 0),
  ('learner-2', 'mission-6', 'completed', 'teacher-1', now() - INTERVAL '5 days', now() - INTERVAL '4 days', 70, 10),
  ('learner-2', 'mission-9', 'assigned', 'teacher-1', NULL, NULL, NULL, 0),
  ('learner-4', 'mission-4', 'completed', 'teacher-1', now() - INTERVAL '2 days', now() - INTERVAL '2 days', 80, 20),
  ('learner-4', 'mission-1', 'completed', 'teacher-1', now() - INTERVAL '4 days', now() - INTERVAL '4 days', 92, 20),
  ('learner-5', 'mission-5', 'completed', 'teacher-1', now() - INTERVAL '1 day', now() - INTERVAL '1 day', 95, 1),
  ('learner-5', 'mission-7', 'in_progress', NULL, now(), NULL, NULL, 0);

-- ============================================================
-- Reading Sessions (sample)
-- ============================================================
INSERT INTO reading_sessions (id, learner_id, story_id, mission_id, duration_seconds, words_read, words_correct_per_minute, accuracy_percentage, fluency_score, comprehension_score, support_flags, reward_earned, learner_feedback, parent_summary, teacher_summary, completed_at) VALUES
  ('session-1', 'learner-1', 'story-1', 'mission-1', 180, 85, 28, 85, 72, 78, ARRAY['needed_word_help'], 20, 'Great reading! You read 85 words.', 'Mia read The Big Red Bus with 85% accuracy. She needed help with one word but kept going.', 'Mia shows good blending skills. Fluency improving — encourage reading longer passages.', now() - INTERVAL '3 days'),
  ('session-2', 'learner-1', 'story-2', 'mission-3', 120, 60, 30, 90, 75, 80, '{}', 15, 'Wonderful! You read so smoothly.', 'Mia read Cat on a Mat with great accuracy. She is getting more confident.', 'Mia decoded CVC words confidently. Ready for longer texts with more sight words.', now() - INTERVAL '2 days'),
  ('session-3', 'learner-2', 'story-1', NULL, 300, 50, 10, 62, 38, 45, ARRAY['needed_sound_help', 'needed_word_help', 'slow_pace'], 10, 'Good try! You are learning new sounds.', 'Thabo worked hard on The Big Red Bus. He is still building confidence with blending.', 'Thabo struggles with blending — needs targeted CVC practice. Consider small group intervention.', now() - INTERVAL '4 days'),
  ('session-4', 'learner-4', 'story-1', 'mission-1', 150, 85, 34, 78, 58, 62, ARRAY['needed_word_help'], 20, 'Nice reading! Keep practising.', 'Liam completed The Big Red Bus. He reads well but some sight words need practice.', 'Liam has solid decoding. Focus on automatic sight word recognition to improve fluency.', now() - INTERVAL '4 days'),
  ('session-5', 'learner-5', 'story-3', 'mission-5', 240, 150, 38, 90, 75, 80, '{}', 25, 'Amazing! You understood the whole story.', 'Zara read Mia and the Moon beautifully. She understood the story and answered all questions.', 'Zara reads fluently at level. Push inferential comprehension with why/how questions.', now() - INTERVAL '1 day');

-- ============================================================
-- Comprehension Responses (sample)
-- ============================================================
INSERT INTO comprehension_responses (session_id, learner_id, story_id, question_id, selected_answer, is_correct, response_time_ms) VALUES
  ('session-1', 'learner-1', 'story-1', 'q1', 0, true, 3200),
  ('session-2', 'learner-1', 'story-2', 'q1', 0, true, 2800),
  ('session-3', 'learner-2', 'story-1', 'q1', 2, false, 8500),
  ('session-4', 'learner-4', 'story-1', 'q1', 0, true, 4100),
  ('session-5', 'learner-5', 'story-3', 'q1', 0, true, 2100),
  ('session-5', 'learner-5', 'story-3', 'q2', 0, true, 4500);

-- ============================================================
-- AI Review (sample — one approved story review)
-- ============================================================
INSERT INTO ai_reviews (story_id, reviewer_type, status, overall_risk_level, critical_issues, moderate_issues, reading_level_alignment, cultural_sensitivity, safety_verdict, reviewer_notes, recommended_action) VALUES
  ('story-3', 'ai', 'approved', 'none', '[]'::jsonb, '[]'::jsonb,
    '{"targetLevel": "planet-5", "sentenceLengthPass": true, "phonicsAlignmentPass": true, "decodabilityPass": true, "decodabilityScore": 92, "repetitionPass": true, "sightWordsPass": true}'::jsonb,
    '{"pass": true, "notes": "Story features a girl interested in space. Positive representation."}'::jsonb,
    '{"safeForChildren": true, "safeForAge4to5": true, "safeForAge6to7": true, "safeForAge8to9": true}'::jsonb,
    'Clean story. Age-appropriate content about curiosity and dreaming. No issues found.',
    'No action needed. Story approved for publication.');

-- ============================================================
-- END OF SEED DATA
-- ============================================================
