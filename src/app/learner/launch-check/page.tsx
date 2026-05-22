"use client";
import { Trophy, Star, Rocket, Bot, Volume2, Dumbbell, Zap } from "lucide-react";

import { useState } from "react";
import Link from "next/link";
import { launchCheckQuestions } from "@/lib/mock-data";

const CORRECT_MESSAGES = [
  "Yes!",
  "Great reading!",
  "You got it!",
  "Super! Keep going!",
  "Amazing!",
];

const TRY_AGAIN_MESSAGES = [
  "Good try! Let's try again.",
  "Almost there!",
  "Let's sound it out together.",
  "Start with the first sound!",
  "You're getting stronger!",
];

export default function LaunchCheckPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const question = launchCheckQuestions[currentQ];
  const total = launchCheckQuestions.length;
  const progress = ((currentQ) / total) * 100;
  const isAnswered = feedback !== null;

  function handleAnswer(isCorrect: boolean, idx: number) {
    if (isAnswered) return;
    setSelected(idx);
    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore((s) => s + 1);
  }

  function handleNext() {
    if (currentQ < total - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setFeedback(null);
    } else {
      setCompleted(true);
    }
  }

  if (completed) {
    const perfect = score === total;
    const great = score >= total * 0.8;
    return (
      <div
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center overflow-y-auto"
        style={{ background: "linear-gradient(160deg, #1A0845 0%, #3B1F82 50%, #1CB0F6 100%)" }}
      >
        <span className="text-8xl mb-4 animate-bounce-in block">
          {perfect ? <Trophy size={40} className="text-[#FFC800]" strokeWidth={1.5} /> : great ? <Star size={40} className="text-yellow-400" strokeWidth={1.5} /> : <Rocket size={40} className="text-[#1CB0F6]" strokeWidth={1.5} />}
        </span>
        <h1 className="text-white font-extrabold text-4xl mb-2">
          {perfect ? "Perfect!" : great ? "Great job!" : "Mission done!"}
        </h1>
        <p className="text-white/70 text-lg mb-6">
          You got {score} out of {total}!
        </p>

        {/* Stars earned */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className="text-3xl animate-star-pop"
              style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}
            >
              {i < score ? <Star size={20} className="text-[#FFC800]" strokeWidth={1.5} /> : <Star size={20} className="text-white/20" strokeWidth={1.5} />}
            </span>
          ))}
        </div>

        {/* Reward card */}
        <div className="bg-white/15 rounded-3xl p-5 w-full max-w-xs mb-8">
          <p className="text-white/60 text-sm font-semibold mb-1">Rocket Fuel earned</p>
          <p className="text-[#58CC02] font-extrabold text-3xl">+{score * 5}</p>
        </div>

        <Link href="/learner/read/moon-cat" className="block w-full max-w-xs">
          <span className="btn-game btn-game-green text-xl py-5 mb-3 block text-center">
            Read The Moon Cat
          </span>
        </Link>
        <Link href="/learner" className="block w-full max-w-xs">
          <span className="btn-game btn-game-blue text-lg py-4 block text-center">
            Back to Mission Control
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col overflow-hidden font-nunito"
      style={{ background: "linear-gradient(160deg, #080B22 0%, #111540 30%, #0D1F4A 65%, #0A1228 100%)" }}
    >

      {/* Top bar */}
      <div className="flex items-center gap-3 px-5 pt-5 pb-4">
        <Link href="/learner" className="text-white/40 font-bold text-xl leading-none" aria-label="Close and return to Mission Control">×</Link>
        <div className="flex-1 h-4 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
          <div
            className="h-full bg-[#1CB0F6] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-extrabold text-white/40">{currentQ + 1}/{total}</span>
      </div>

      {/* Centered question panel — max-w-xl on iPad */}
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-5 pt-2 pb-4">

        {/* Co-Pilot hint */}
        <div className="flex items-center gap-3 mb-6">
          <Bot size={36} className="text-[#7C5CFF] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <div className="rounded-2xl rounded-tl-sm px-4 py-2.5 relative" style={{ background: "rgba(124,92,255,0.15)", border: "1px solid rgba(124,92,255,0.3)" }}>
            <div
              className="absolute -left-2 top-3 w-0 h-0"
              style={{
                borderTop: "7px solid transparent",
                borderBottom: "7px solid transparent",
                borderRight: "9px solid rgba(124,92,255,0.15)",
              }}
            />
            <p className="font-bold text-white/90 text-sm">
              {question.instruction}{" "}
              <span className="text-[#9B7BFF] font-extrabold">{question.highlight}</span>
            </p>
          </div>
        </div>

        {/* Audio button */}
        <button
          className="flex items-center justify-center gap-2 font-bold py-3 px-5 rounded-2xl text-base mx-auto mb-8"
          style={{ background: "rgba(28,176,246,0.15)", color: "#1CB0F6", border: "1px solid rgba(28,176,246,0.3)" }}
          aria-label="Listen"
        >
          <Volume2 size={18} strokeWidth={1.8} aria-hidden="true" /> Tap to listen
        </button>

        {/* Answer tiles — 2x2 grid, constrained width for tap comfort */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 flex-1">
          {question.options.map((option, idx) => {
            let tileClass = "answer-tile";
            if (selected !== null) {
              if (idx === selected) {
                tileClass += feedback === "correct" ? " correct" : " wrong";
              } else if (option.correct && feedback === "wrong") {
                tileClass += " correct";
              }
            }
            return (
              <button
                key={idx}
                className={tileClass}
                onClick={() => handleAnswer(option.correct, idx)}
                disabled={isAnswered}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback panel — slides up */}
      {feedback && (
        <div
          className={`${feedback === "correct" ? "feedback-correct" : "feedback-wrong"} animate-slide-up px-5 py-5`}
          style={{ paddingBottom: "max(env(safe-area-inset-bottom), 20px)" }}
        >
          <div className="flex items-center gap-3 mb-4">
            {feedback === "correct"
            ? <Zap size={28} strokeWidth={2} className="text-[#FFC800]" />
            : <Dumbbell size={28} strokeWidth={2} className="text-white" />}
            <p className="text-white font-extrabold text-xl">
              {feedback === "correct"
                ? CORRECT_MESSAGES[currentQ % CORRECT_MESSAGES.length]
                : TRY_AGAIN_MESSAGES[currentQ % TRY_AGAIN_MESSAGES.length]}
            </p>
          </div>
          <button
            className="btn-game bg-white text-[#101828] font-extrabold text-lg py-4"
            style={{ boxShadow: "0 4px 0 0 rgba(0,0,0,0.15)" }}
            onClick={handleNext}
          >
            {currentQ < total - 1 ? "Continue →" : "Finish!"}
          </button>
        </div>
      )}
    </div>
  );
}
