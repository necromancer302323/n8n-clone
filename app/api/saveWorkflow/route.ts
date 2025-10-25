import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/db";
import { getServerSession } from "next-auth";
export async function POST(req: NextRequest) {
  const body = await req.json();
  const session = await getServerSession();
  try {
    const workflowExists = await prisma.workflow.findFirst({
      where: {
        id: body.id,
      },
    });
    console.log(body.id)
    if (workflowExists) {
      await prisma.workflow.update({
        where: {
          id: body.id,
        },
        data: {
          nodes: JSON.stringify(body.nodes),
          edges: JSON.stringify(body.edges),
        },
      });
      return NextResponse.json({
        message: "workflow updated",
      });
    }
    if (session?.user?.email) {
      const user = await prisma.user.findFirst({
        where: {
          email: session?.user?.email,
        },
      });

      if (user) {
        await prisma.workflow.create({
          data: {
            nodes: body.nodes,
            edges: body.edges,
            userId: user?.id,
          },
        });
      }
      return NextResponse.json({
        message: "workflow created",
      });
    }
  } catch (err) {
    console.log(err);
  }
}
