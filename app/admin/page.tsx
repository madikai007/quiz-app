"use client";

import { useState } from "react";
import type { Difficulty, Subject } from "@/lib/types";

const emptyOptions = ["", "", "", ""];

export default function AdminPage() {
  const [subject, setSubject] = useState<Subject>("informatics");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [topic, setTopic] = useState("");
  const [text, setText] = useState("");
  const [options, setOptions] = useState<string[]>(emptyOptions);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const handleOptionChange = (index: number, value: string) => {
    setOptions((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    if (!text || !topic || options.some((option) => !option)) {
      setStatus("error");
      setMessage("Заполните все поля.");
      return;
    }

    try {
      const response = await fetch("/api/admin/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password,
          subject,
          difficulty,
          topic,
          text,
          options,
          correctIndex,
          explanation: explanation || null
        })
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error || "Ошибка сохранения");
      }

      setStatus("success");
      setMessage("Вопрос добавлен!");
      setText("");
      setTopic("");
      setOptions(emptyOptions);
      setCorrectIndex(0);
      setExplanation("");
    } catch (requestError) {
      setStatus("error");
      setMessage(requestError instanceof Error ? requestError.message : "Ошибка");
    }
  };

  return (
    <main className="grid gap-6">
      <section className="rounded-3xl bg-slate-900/60 p-6 shadow-lg">
        <h2 className="text-xl font-semibold text-white">Добавить вопрос</h2>
        <p className="mt-2 text-sm text-slate-300">
          Простой админ-раздел. Пароль берется из переменной ADMIN_PASSWORD.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-3 rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
          <label className="text-xs uppercase text-slate-400">Пароль</label>
          <input
            type="password"
            className="rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <div className="grid gap-3 rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
          <label className="text-xs uppercase text-slate-400">Предмет</label>
          <select
            className="rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={subject}
            onChange={(event) => setSubject(event.target.value as Subject)}
          >
            <option value="informatics">Информатика</option>
            <option value="physics">Физика</option>
          </select>

          <label className="text-xs uppercase text-slate-400">Сложность</label>
          <select
            className="rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value as Difficulty)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <label className="text-xs uppercase text-slate-400">Тема</label>
          <input
            className="rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />
        </div>

        <div className="grid gap-3 rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
          <label className="text-xs uppercase text-slate-400">Текст вопроса</label>
          <textarea
            className="min-h-[120px] rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <label className="text-xs uppercase text-slate-400">Варианты ответов</label>
          {options.map((option, index) => (
            <input
              key={`option-${index}`}
              className="rounded-xl border border-slate-700 bg-white px-4 py-2"
              placeholder={`Вариант ${index + 1}`}
              value={option}
              onChange={(event) => handleOptionChange(index, event.target.value)}
            />
          ))}
          <label className="text-xs uppercase text-slate-400">Правильный индекс</label>
          <select
            className="rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={correctIndex}
            onChange={(event) => setCorrectIndex(Number(event.target.value))}
          >
            {options.map((_, index) => (
              <option key={`correct-${index}`} value={index}>
                {index}
              </option>
            ))}
          </select>
          <label className="text-xs uppercase text-slate-400">Пояснение (опционально)</label>
          <textarea
            className="min-h-[80px] rounded-xl border border-slate-700 bg-white px-4 py-2"
            value={explanation}
            onChange={(event) => setExplanation(event.target.value)}
          />
        </div>

        {message ? (
          <p
            className={`text-sm ${
              status === "success" ? "text-emerald-300" : "text-rose-300"
            }`}
          >
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-500 disabled:opacity-70"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Сохраняем..." : "Добавить вопрос"}
        </button>
      </form>
    </main>
  );
}
