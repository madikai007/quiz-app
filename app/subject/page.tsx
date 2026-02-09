"use client";

import { useRouter } from "next/navigation";

const subjects = [
  {
    id: "informatics",
    title: "Информатика",
    subtitle: "Код, алгоритмы, сети",
    icon: "💻",
    style: "from-indigo-500/40 via-blue-500/20 to-slate-900"
  },
  {
    id: "physics",
    title: "Физика",
    subtitle: "Атомы, волны, энергия",
    icon: "⚛️",
    style: "from-emerald-500/40 via-cyan-500/20 to-slate-900"
  }
] as const;

export default function SubjectPage() {
  const router = useRouter();

  return (
    <main className="grid gap-6">
      <h2 className="text-xl font-semibold">Выберите предмет</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => router.push(`/quiz?subject=${subject.id}`)}
            className={`group relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br ${subject.style} p-6 text-left shadow-lg transition hover:-translate-y-1 hover:border-slate-600`}
          >
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_60%)]" />
            </div>
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-300">
                  {subject.subtitle}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {subject.title}
                </h3>
                <p className="mt-4 text-sm text-slate-200">
                  10 вопросов — 1 раунд
                </p>
              </div>
              <span className="text-4xl">{subject.icon}</span>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}
