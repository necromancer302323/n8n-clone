import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/db";
import { getServerSession } from "next-auth";
export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    await prisma.user.create({
      data: {
        email: body.email,
        password: body.password,
      },
    });
    return NextResponse.json({
      message: "user signed up",
    });
  } catch (err) {
    console.log(err);
  }
}


