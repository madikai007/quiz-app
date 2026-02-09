import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = (await request.json()) as { nickname?: string };
  const nickname = body.nickname?.trim();

  if (!nickname) {
    return NextResponse.json({ error: "Nickname is required" }, { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { nickname },
    update: {},
    create: { nickname }
  });

  return NextResponse.json({ id: user.id, nickname: user.nickname });
}
