"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Difficulty, QuizQuestion, StoredResult, Subject } from "@/lib/types";

const USER_KEY = "quiz-user";
const RESULT_KEY = "quiz-last-result";

const difficultyBonus: Record<Difficulty, number> = {
  easy: 0,
  medium: 5,
  hard: 10
};

const labels: Record<Subject, string> = {
  informatics: "Информатика",
  physics: "Физика"
};

const shuffle = <T,>(array: T[]) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const shuffleOptions = (question: QuizQuestion): QuizQuestion => {
  const indexed = question.options.map((option, index) => ({ option, index }));
  const mixed = shuffle(indexed);
  const newOptions = mixed.map((item) => item.option);
  const newCorrectIndex = mixed.findIndex((item) => item.index === question.correctIndex);
  return { ...question, options: newOptions, correctIndex: newCorrectIndex };
};

export default function QuizPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const subject = searchParams.get("subject") as Subject | null;

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timer, setTimer] = useState(20);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [startTime] = useState(() => Date.now());

  const currentQuestion = useMemo(() => questions[currentIndex], [questions, currentIndex]);

  useEffect(() => {
    if (!subject) return;
    const loadQuestions = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/questions?subject=${subject}`);
        if (!response.ok) throw new Error("Ошибка загрузки");
        const data = (await response.json()) as QuizQuestion[];
        setQuestions(data.map(shuffleOptions));
      } catch (requestError) {
        console.error(requestError);
        setError("Не удалось загрузить вопросы.");
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [subject]);

  useEffect(() => {
    if (!currentQuestion || showAnswer) return;
    if (timer <= 0) {
      handleAnswer(null);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestion, timer, showAnswer]);

  const handleAnswer = (index: number | null) => {
    if (!currentQuestion || showAnswer) return;
    const isCorrect = index !== null && index === currentQuestion.correctIndex;
    const timeTaken = 20 - timer;
    let delta = 0;

    if (isCorrect) {
      delta += 10 + difficultyBonus[currentQuestion.difficulty];
      if (timeTaken <= 5) {
        delta += 5;
      } else if (timeTaken <= 10) {
        delta += 2;
      }
    } else {
      delta -= 3;
    }

    setScore((prev) => Math.max(0, prev + delta));
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    setSelectedIndex(index);
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (!currentQuestion) return;
    const nextIndex = currentIndex + 1;

    if (nextIndex >= questions.length) {
      finishQuiz();
      return;
    }

    setCurrentIndex(nextIndex);
    setSelectedIndex(null);
    setShowAnswer(false);
    setTimer(20);
  };

  const finishQuiz = async () => {
    const userRaw = localStorage.getItem(USER_KEY);
    if (!userRaw || !subject) {
      router.push("/");
      return;
    }

    const { id, nickname } = JSON.parse(userRaw) as { id: string; nickname: string };
    const durationSec = Math.max(1, Math.floor((Date.now() - startTime) / 1000));

    const result: StoredResult = {
      userId: id,
      nickname,
      subject,
      score,
      correctCount,
      totalCount: questions.length,
      durationSec,
      finishedAt: new Date().toISOString()
    };

    localStorage.setItem(RESULT_KEY, JSON.stringify(result));

    await fetch("/api/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: id,
        subject,
        score,
        correctCount,
        totalCount: questions.length,
        durationSec
      })
    });

    router.push("/result");
  };

  if (!subject) {
    return (
      <main className="rounded-3xl bg-slate-900/60 p-8">
        <p>Предмет не выбран. Вернитесь на выбор предмета.</p>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="rounded-3xl bg-slate-900/60 p-8">
        <p>Загрузка вопросов...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="rounded-3xl bg-slate-900/60 p-8">
        <p className="text-rose-300">{error}</p>
      </main>
    );
  }

  if (!currentQuestion) {
    return (
      <main className="rounded-3xl bg-slate-900/60 p-8">
        <p>Вопросы не найдены.</p>
      </main>
    );
  }

  return (
    <main className="grid gap-6">
      <section className="rounded-3xl bg-slate-900/60 p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
          <div>
            {labels[subject]} · Вопрос {currentIndex + 1} из {questions.length}
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-slate-800 px-3 py-1">
              ⏱ {timer}s
            </span>
            <span className="rounded-full bg-brand-600/40 px-3 py-1 text-white">
              Score: {score}
            </span>
          </div>
        </div>
        <h2 className="mt-4 text-xl font-semibold text-white">{currentQuestion.text}</h2>
        <p className="mt-2 text-sm text-slate-400">
          {currentQuestion.topic} · {currentQuestion.difficulty}
        </p>
      </section>

      <section className="grid gap-4">
        {currentQuestion.options.map((option, index) => {
          const isCorrect = index === currentQuestion.correctIndex;
          const isSelected = index === selectedIndex;
          const showCorrect = showAnswer && isCorrect;
          const showWrong = showAnswer && isSelected && !isCorrect;

          return (
            <button
              key={option}
              onClick={() => handleAnswer(index)}
              disabled={showAnswer}
              className={`rounded-2xl border px-5 py-4 text-left text-sm transition disabled:cursor-default ${
                showCorrect
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : showWrong
                    ? "border-rose-400 bg-rose-500/20 text-rose-200"
                    : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
              }`}
            >
              {option}
            </button>
          );
        })}
      </section>

      {showAnswer && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
          <p className="text-sm text-slate-200">
            {selectedIndex === currentQuestion.correctIndex
              ? "Верно!"
              : "Неверно. Правильный ответ выделен зелёным."}
          </p>
          {currentQuestion.explanation ? (
            <p className="mt-2 text-sm text-slate-400">
              {currentQuestion.explanation}
            </p>
          ) : null}
          <button
            onClick={handleNext}
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500"
          >
            {currentIndex + 1 === questions.length ? "Завершить" : "Следующий"}
          </button>
        </section>
      )}
    </main>
  );
}
