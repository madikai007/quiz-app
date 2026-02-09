"use client";

import { useEffect, useState } from "react";
import type { LeaderboardEntry, Subject } from "@/lib/types";

const ranges = [
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
  { id: "all", label: "All-time" }
] as const;

const subjects = [
  { id: "all", label: "All" },
  { id: "informatics", label: "Informatics" },
  { id: "physics", label: "Physics" }
] as const;

export default function LeaderboardPage() {
  const [range, setRange] = useState<(typeof ranges)[number]["id"]>("week");
  const [subject, setSubject] = useState<(typeof subjects)[number]["id"]>("all");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      setLoading(true);
      const response = await fetch(
        `/api/leaderboard?range=${range}&subject=${subject}`
      );
      if (response.ok) {
        const data = (await response.json()) as LeaderboardEntry[];
        setEntries(data);
      }
      setLoading(false);
    };

    loadLeaderboard();
  }, [range, subject]);

  return (
    <main className="grid gap-6">
      <section className="rounded-3xl bg-slate-900/60 p-6 shadow-lg">
        <h2 className="text-xl font-semibold text-white">Рейтинг</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {ranges.map((item) => (
            <button
              key={item.id}
              onClick={() => setRange(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                range === item.id
                  ? "bg-brand-600 text-white"
                  : "border border-slate-700 text-slate-200 hover:border-slate-500"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {subjects.map((item) => (
            <button
              key={item.id}
              onClick={() => setSubject(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                subject === item.id
                  ? "bg-slate-700 text-white"
                  : "border border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        {loading ? (
          <p className="text-sm text-slate-300">Загрузка...</p>
        ) : entries.length === 0 ? (
          <p className="text-sm text-slate-300">
            Пока нет результатов. Сыграйте первую игру!
          </p>
        ) : (
          <div className="grid gap-3">
            {entries.map((entry, index) => (
              <div
                key={entry.userId}
                className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-slate-800 text-center text-sm leading-8">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {entry.nickname}
                    </p>
                    <p className="text-xs text-slate-400">
                      {subject === "all"
                        ? "Все предметы"
                        : (subject as Subject) === "informatics"
                          ? "Информатика"
                          : "Физика"}
                    </p>
                  </div>
                </div>
                <div className="text-sm font-semibold text-brand-500">
                  {entry.score} pts
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
