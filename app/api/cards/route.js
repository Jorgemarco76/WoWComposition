import { NextResponse } from "next/server";
import { conexion } from "../../../lib/db";

export async function GET()
{
    const result = await conexion.query('SELECT * FROM cards')
    console.log(result)
    return NextResponse.json(result)
}