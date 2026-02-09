import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { QuizQuestion, Subject } from "@/lib/types";

const shuffle = <T,>(array: T[]) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subject = searchParams.get("subject") as Subject | null;

  if (!subject) {
    return NextResponse.json({ error: "Subject required" }, { status: 400 });
  }

  const questions = await prisma.question.findMany({
    where: { subject },
    select: {
      id: true,
      subject: true,
      topic: true,
      difficulty: true,
      text: true,
      options: true,
      correctIndex: true,
      explanation: true
    }
  });

  const normalized: QuizQuestion[] = questions.map((question) => ({
    ...question,
    subject: question.subject as Subject,
    options: JSON.parse(question.options) as string[],
    explanation: question.explanation
  }));

  const picked = shuffle(normalized).slice(0, 10);

  return NextResponse.json(picked);
}
