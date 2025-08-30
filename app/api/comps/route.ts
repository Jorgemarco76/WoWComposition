import { NextResponse, NextRequest } from "next/server";
import { conexion } from "../../../lib/db";
import { requireUserId } from "@/lib/auth";


type TableSlot = {
  index: number;
  group: number;
  position: number;
  cls: string;
  spec: string;
  displayName: string;
  iconId: string;
  color: string;
};


type SaveCompBody = {
  name: string;
  expansion: string;
  slots: (TableSlot | null)[] | TableSlot[];
};

function safeParseJSON(input: unknown) {
  if (input == null) return null;
  if (typeof input === "object") return input;
  const s = String(input).trim();
  if (!s || s === "undefined") return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}


export async function GET() {
  try {
    const userId = await requireUserId();
    const res = await conexion.query<any[]>(
      "SELECT * FROM composiciones WHERE user_id = ? ORDER BY id",
      [userId],
    );
    const comps = res.map((r) => ({
      id: r.id,
      nombre: r.nombre,
      expansion: r.expansion,
      data: safeParseJSON(r.comp_data),
    }));
    console.log("userId = " + userId)
    return NextResponse.json(comps);
  } catch (error: any) {
    console.error("/api/comps ->get", error);
    if (error instanceof Response || error?.status === 401) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
export async function POST(req: NextRequest) {
  try {
    const userId = await requireUserId();
    const body = (await req.json()) as SaveCompBody;

    if (!body?.name || !body?.expansion || !Array.isArray(body.slots)) {
      return NextResponse.json({ error: "Información invalida" }, { status: 400 });
    }

    const filtroTableSlots = (body.slots as (TableSlot | null)[])
      .filter((s): s is TableSlot => Boolean(s))
      .map((s) => ({
        index: s.index,
        group: s.group,
        position: s.position,
        cls: s.cls,
        spec: s.spec,
        displayName: s.displayName,
        iconId: s.iconId,
        color: s.color,
      }));

    const dataJson = JSON.stringify({
      slots: filtroTableSlots,
    });

    const res: any = await conexion.query(
      `INSERT INTO composiciones (user_id, nombre, expansion, comp_data)
      VALUES (?, ?, ?, ?)`,
       [userId, body.name, body.expansion, dataJson]);

    return NextResponse.json({ id: res?.insertId }, { status: 201 });
  } catch (error: any) {
    console.error("/api/comps ->post", error);
    if (error instanceof Response || error?.status === 401) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}