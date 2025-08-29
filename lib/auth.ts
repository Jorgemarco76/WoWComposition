import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function requireUserId() {
  const session = await auth();
  const id = (session?.user as any)?.email;
  if (!id) throw new NextResponse("Unauthorized", { status: 401 });
  return id;
}