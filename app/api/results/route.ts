import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Subject } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    userId?: string;
    subject?: Subject;
    score?: number;
    correctCount?: number;
    totalCount?: number;
    durationSec?: number;
  };

  if (
    !body.userId ||
    !body.subject ||
    body.score === undefined ||
    body.correctCount === undefined ||
    body.totalCount === undefined ||
    body.durationSec === undefined
  ) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const result = await prisma.gameResult.create({
    data: {
      userId: body.userId,
      subject: body.subject,
      score: body.score,
      correctCount: body.correctCount,
      totalCount: body.totalCount,
      durationSec: body.durationSec
    }
  });

  return NextResponse.json({ id: result.id });
}
