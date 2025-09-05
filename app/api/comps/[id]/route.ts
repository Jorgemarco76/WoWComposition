import { NextRequest, NextResponse } from "next/server";
import { conexion } from "@/lib/db";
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

type Params = Promise<{ id: string }>;

export async function GET(req: NextRequest, { params }: { params: Params }) {
  try {
    const userId = await requireUserId();
    const {id} = await params;
    const rows = await conexion.query<any[]>(
      `SELECT id, nombre, expansion, comp_data 
       FROM composiciones
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    if (!rows.length) {
      return NextResponse.json({ error: "No encontrado" }, { status: 404 });
    }

    const r = rows[0];
    return NextResponse.json({
      id: r.id,
      name: r.nombre,
      expansion: r.expansion,
      data: safeParseJSON(r.comp_data),
    });
  } catch (err: any) {
    if (err instanceof Response) return err;
    console.error("GET /api/comps/[id]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest,{ params }: { params: Params }) {
  try {
    const {id} = await params;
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

    const result: any = await conexion.query(
      `UPDATE composiciones
       SET nombre = ?, expansion = ?, comp_data = ?
       WHERE id = ? AND user_id = ?`,
      [body.name, body.expansion, dataJson, id, userId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "No encontrado" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("PUT /api/comps/[id]", error);
    if (error instanceof Response || error?.status === 401) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Params } ) {
  try {
    const {id} = await params;
    const userId = await requireUserId();
    const result: any = await conexion.query(
      `DELETE FROM composiciones WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "No encontrado" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE /api/comps/[id]", error);
    if (error instanceof Response || error?.status === 401) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}