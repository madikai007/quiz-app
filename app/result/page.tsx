"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { StoredResult } from "@/lib/types";

const RESULT_KEY = "quiz-last-result";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<StoredResult | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(RESULT_KEY);
    if (raw) {
      setResult(JSON.parse(raw) as StoredResult);
    }
  }, []);

  if (!result) {
    return (
      <main className="rounded-3xl bg-slate-900/60 p-8">
        <p>Результат не найден. Сыграйте ещё раз.</p>
        <button
          onClick={() => router.push("/subject")}
          className="mt-4 inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500"
        >
          Выбрать предмет
        </button>
      </main>
    );
  }

  return (
    <main className="grid gap-6">
      <section className="rounded-3xl bg-slate-900/60 p-8 shadow-lg">
        <h2 className="text-2xl font-semibold text-white">Итог</h2>
        <p className="mt-2 text-sm text-slate-300">
          {result.nickname}, отличный раунд!
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
            <p className="text-xs uppercase text-slate-400">Score</p>
            <p className="mt-2 text-2xl font-semibold text-white">{result.score}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
            <p className="text-xs uppercase text-slate-400">Точность</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {result.correctCount}/{result.totalCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
            <p className="text-xs uppercase text-slate-400">Время</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {result.durationSec} сек
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
            <p className="text-xs uppercase text-slate-400">Предмет</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {result.subject === "informatics" ? "Информатика" : "Физика"}
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => router.push(`/quiz?subject=${result.subject}`)}
          className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-500"
        >
          Ещё раз
        </button>
        <button
          onClick={() => router.push("/leaderboard")}
          className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500"
        >
          В рейтинг
        </button>
      </div>
    </main>
  );
}
