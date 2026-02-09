import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Difficulty, Subject } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    password?: string;
    subject?: Subject;
    topic?: string;
    difficulty?: Difficulty;
    text?: string;
    options?: string[];
    correctIndex?: number;
    explanation?: string | null;
  };

  if (body.password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (
    !body.subject ||
    !body.topic ||
    !body.difficulty ||
    !body.text ||
    !body.options ||
    body.options.length !== 4 ||
    body.correctIndex === undefined
  ) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const created = await prisma.question.create({
    data: {
      subject: body.subject,
      topic: body.topic,
      difficulty: body.difficulty,
      text: body.text,
      options: JSON.stringify(body.options),
      correctIndex: body.correctIndex,
      explanation: body.explanation
    }
  });

  return NextResponse.json({ id: created.id });
}
