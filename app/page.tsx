"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const STORAGE_KEY = "quiz-user";

type StoredUser = {
  id: string;
  nickname: string;
};

export default function HomePage() {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: StoredUser = JSON.parse(raw);
      setNickname(parsed.nickname);
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const trimmed = nickname.trim();
    if (!trimmed) {
      setStatus("error");
      setError("Введите никнейм.");
      return;
    }

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname: trimmed })
      });

      if (!response.ok) {
        throw new Error("Не удалось войти");
      }

      const data = (await response.json()) as StoredUser;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      router.push("/subject");
    } catch (requestError) {
      setStatus("error");
      setError("Произошла ошибка при входе.");
      console.error(requestError);
    }
  };

  return (
    <main className="grid gap-8">
      <section className="rounded-3xl bg-slate-900/60 p-8 shadow-xl shadow-black/20">
        <h2 className="text-xl font-semibold text-white">Начнем игру</h2>
        <p className="mt-2 text-sm text-slate-300">
          Введите уникальный никнейм. Если он уже есть, мы вас авторизуем.
        </p>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-xl border border-slate-700 bg-white px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
            placeholder="Ваш никнейм"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
          />
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Входим..." : "Продолжить"}
          </button>
        </form>
      </section>

      <section className="grid gap-4 text-sm text-slate-300 md:grid-cols-3">
        {[
          "10 вопросов на раунд",
          "20 секунд на ответ",
          "Баллы за скорость и сложность"
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-4"
          >
            {item}
          </div>
        ))}
      </section>
    </main>
  );
}
