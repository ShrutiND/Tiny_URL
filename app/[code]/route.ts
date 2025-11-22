// // import { NextResponse } from "next/server";
// // import { PrismaClient } from "@prisma/client";

// // const prisma = new PrismaClient();

// // export async function GET(
// //   req: Request,
// //   { params }: { params: { code: string } }
// // ) {
// //   const  code  = params.code;

// //   if (!code) {
// //     return NextResponse.json({ error: "Code parameter is missing" }, { status: 400 });
// //   }

// //   const link = await prisma.link.findUnique({
// //     where: { code },
// //   });

// //   if (!link) {
// //     return NextResponse.json({ error: "Link not found" }, { status: 404 });
// //   }

// //   await prisma.link.update({
// //     where: { code },
// //     data: {
// //       totalClicks: link.totalClicks + 1,
// //       lastClickedAt: new Date(),
// //     },
// //   });

// //   return NextResponse.redirect(link.targetUrl);
// // }

// import { NextResponse, NextRequest } from "next/server";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// export async function GET(
//   req: NextRequest,
//   context: { params: Promise<{ code: string }> }
// ) {
//   const { code } = await context.params;

//   if (!code) {
//     return NextResponse.json({ error: "Code parameter is missing" }, { status: 400 });
//   }

//   const link = await prisma.link.findUnique({ where: { code } });

//   if (!link) {
//     return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL}/notfound`);
//   }

//   return NextResponse.redirect(link.targetUrl);
// }

export const dynamic = "force-dynamic";
import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;

  if (!code) {
    return NextResponse.json({ error: "Code parameter is missing" }, { status: 400 });
  }

  const link = await prisma.link.findUnique({
    where: { code },
  });

  if (!link) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL}/notfound`);
  }

 
  await prisma.link.update({
    where: { code },
    data: {
      totalClicks: link.totalClicks + 1,
      lastClickedAt: new Date(),
    },
  });



  return NextResponse.redirect(link.targetUrl);
}
