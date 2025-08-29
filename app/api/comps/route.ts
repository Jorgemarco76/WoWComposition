import { NextResponse } from "next/server";
import { conexion } from "../../../lib/db";
import { requireUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await requireUserId();
    const comps = await conexion.query(
      "SELECT * FROM composiciones WHERE user_id = ? ORDER BY id",
      [userId],
    );
    console.log("userId = " + userId)
    return NextResponse.json(comps);
  } catch (error: any) {
    console.error("/api/comps", error);
    if (error instanceof Response || error?.status === 401) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}