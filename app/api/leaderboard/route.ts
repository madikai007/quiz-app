import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { LeaderboardEntry, Subject } from "@/lib/types";

const rangeToDate = (range: string) => {
  const now = new Date();
  if (range === "week") {
    return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  }
  if (range === "month") {
    return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  }
  return null;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = searchParams.get("range") ?? "week";
  const subject = searchParams.get("subject") ?? "all";

  const startDate = rangeToDate(range);

  const where: {
    subject?: Subject;
    createdAt?: { gte: Date };
  } = {};

  if (subject !== "all") {
    where.subject = subject as Subject;
  }

  if (startDate) {
    where.createdAt = { gte: startDate };
  }

  const grouped = await prisma.gameResult.groupBy({
    by: ["userId"],
    where,
    _sum: {
      score: true
    }
  });

  const userIds = grouped.map((item) => item.userId);

  if (userIds.length === 0) {
    return NextResponse.json([]);
  }

  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, nickname: true }
  });

  const userMap = new Map(users.map((user) => [user.id, user.nickname]));

  const entries: LeaderboardEntry[] = grouped
    .map((item) => ({
      userId: item.userId,
      nickname: userMap.get(item.userId) ?? "Unknown",
      score: item._sum.score ?? 0
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);

  return NextResponse.json(entries);
}
