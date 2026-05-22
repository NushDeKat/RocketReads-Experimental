/**
 * Exercise scoring — calculates stars, rocket fuel, and badges for completed missions.
 */

export interface ExerciseScoreInput {
  missionId: string;
  totalItems: number;
  correctCount: number;
  durationSeconds: number;
}

export interface ExerciseScore {
  correctCount: number;
  totalItems: number;
  percentCorrect: number;
  starsEarned: number; // 0–3
  rocketFuel: number;
  badge: string | null;
  feedback: string;
}

export function scoreExercise(input: ExerciseScoreInput): ExerciseScore {
  const { totalItems, correctCount, durationSeconds } = input;
  const percentCorrect = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;

  // Stars: 3 (≥90%), 2 (≥75%), 1 (completed anything), 0 (nothing correct)
  let starsEarned = 0;
  if (percentCorrect >= 90) starsEarned = 3;
  else if (percentCorrect >= 75) starsEarned = 2;
  else if (correctCount > 0) starsEarned = 1;

  // Rocket fuel: base 10 + bonus for accuracy
  const rocketFuel = Math.round(10 + percentCorrect * 0.2 + (durationSeconds < 60 ? 5 : 0));

  // Badge for perfect score
  const badge = percentCorrect === 100 ? "perfect-mission" : null;

  // Feedback message
  let feedback = "";
  if (percentCorrect === 100) feedback = "Perfect score! You're a sound superstar!";
  else if (percentCorrect >= 90) feedback = "Amazing work! You really know your sounds!";
  else if (percentCorrect >= 75) feedback = "Great job! You're getting really good at this!";
  else if (percentCorrect >= 50) feedback = "Nice try! A little more practice and you'll nail it!";
  else feedback = "Keep practising! Every try makes you stronger!";

  return {
    correctCount,
    totalItems,
    percentCorrect,
    starsEarned,
    rocketFuel,
    badge,
    feedback,
  };
}
