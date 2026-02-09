import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quiz App",
  description: "MVP quiz app"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto min-h-screen max-w-5xl px-6 py-10">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-white">Quiz App</h1>
              <p className="text-sm text-slate-300">Учись, играй, попадай в рейтинг</p>
            </div>
            <nav className="flex gap-4 text-sm text-slate-200">
              <a className="hover:text-white" href="/">
                Главная
              </a>
              <a className="hover:text-white" href="/leaderboard">
                Рейтинг
              </a>
              <a className="hover:text-white" href="/admin">
                Админ
              </a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
