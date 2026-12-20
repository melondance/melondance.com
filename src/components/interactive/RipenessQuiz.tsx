"use client";

import { useMemo, useState } from "react";
import { quizQuestions } from "@/content/quiz";
import { ButtonLink } from "../layout/ButtonLink";

type Result = { title: string; summary: string; advice: string };

function resultFor(score: number, max: number): Result {
  const ratio = score / max;
  if (ratio > .82) return { title: "Permeable Cantaloupe", summary: "Your responses suggest patience, humility and a consistent willingness to share. The Institute recommends continued disciplined cultivation.", advice: "Proceed to Seed Consciousness reading and continue the practice of measured reflection." };
  if (ratio > .62) return { title: "Developing Honeydew", summary: "You possess substantial cultivation potential with occasional rind thickening under administrative pressure. Your vine is directional, though continued cultivation remains necessary.", advice: "Practice hydration meditation and decline one unnecessary performance of certainty this week." };
  if (ratio > .4) return { title: "Emerging Vine in Measured Order", summary: "You demonstrate curiosity, intermittent generosity and a developing respect for structure. Continued progress depends upon placing practice before measurement.", advice: "Begin with Seed Separation and undertake one act of quiet service." };
  return { title: "Dormant Seed in Transition", summary: "Your current responses indicate pronounced rind density and a tendency to confuse outward firmness with ripeness. The Institute regards this as an important and workable beginning.", advice: "Drink water, sit quietly and begin the discipline of unobserved reflection." };
}

export function RipenessQuiz() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const max = quizQuestions.length * 3;
  const result = useMemo(() => resultFor(score, max), [score, max]);
  const question = quizQuestions[index];

  function answer(points: number) {
    const nextScore = score + points;
    setScore(nextScore);
    if (index + 1 >= quizQuestions.length) {
      const final = resultFor(nextScore, max);
      localStorage.setItem("sacredMelonEvaluation", JSON.stringify({ score: nextScore, max, title: final.title, date: new Date().toISOString() }));
      setDone(true);
    } else setIndex(index + 1);
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-3xl border border-gold/35 bg-white p-8 shadow-xl">
        <p className="small-caps text-gold">Before you begin</p>
        <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">A Personal Evaluation of Ripeness</h2>
        <p className="mt-4 leading-8 text-muted">This questionnaire contains {quizQuestions.length} questions and produces a confidential cultivation classification. Responses remain within this browser.</p>
        <button onClick={() => setStarted(true)} className="small-caps mt-7 w-full bg-gold px-6 py-4 text-forest-deep transition-colors hover:bg-gold-light">Begin the evaluation</button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="mx-auto max-w-3xl border border-gold/35 bg-white p-8 text-center shadow-xl">
        <p className="small-caps text-gold">Your evaluation result</p>
        <h2 className="font-serif-display mt-3 text-4xl font-bold leading-tight text-forest-deep">{result.title}</h2>
        <p className="mt-3 text-sm font-semibold text-muted">Ripeness index: {score} of {max} cultivation points</p>
        <p className="editorial-copy mt-6 text-lg text-charcoal/90">{result.summary}</p>
        <blockquote className="mt-7 bg-ivory p-6 font-serif-display text-xl italic leading-9 text-forest">“{result.advice}”</blockquote>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/membership/dashboard">Enter Dashboard</ButtonLink>
          <ButtonLink href="/membership/courses" variant="secondary">Choose a Course</ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl border border-gold/35 bg-white p-8 shadow-xl">
      <div className="flex items-center justify-between gap-4">
        <p className="small-caps text-gold">Question {index + 1} of {quizQuestions.length}</p>
        <p className="text-sm text-muted">{Math.round((index / quizQuestions.length) * 100)}% complete</p>
      </div>
      <div className="mt-3 h-2 bg-ivory"><div className="h-full bg-gold transition-all" style={{ width: `${(index / quizQuestions.length) * 100}%` }} /></div>
      <h2 className="font-serif-display mt-8 text-3xl font-bold leading-tight text-forest-deep">{question.question}</h2>
      <div className="mt-8 space-y-3">
        {question.answers.map((item) => (
          <button key={item.text} onClick={() => answer(item.ripeness)} className="w-full border border-gold/25 bg-ivory p-5 text-left text-lg leading-7 transition-colors hover:border-gold hover:bg-gold/15">
            {item.text}
          </button>
        ))}
      </div>
      <p className="mt-6 text-xs leading-5 text-muted">There are no correct answers, only answers the Institute can classify with greater confidence.</p>
    </div>
  );
}
