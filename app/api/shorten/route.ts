import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { targetUrl } = await req.json();

    if (!targetUrl) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    const code = Math.random().toString(36).substring(2, 8);

    await prisma.link.create({
      data: {
        code,
        targetUrl,
      },
    });

   return NextResponse.json({ shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${code}` });

  } catch (error) {
    console.error("Error in shorten API:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
