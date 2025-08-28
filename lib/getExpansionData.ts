import { notFound } from "next/navigation";
import type { ExpansionData, ExpansionKey } from "@/app/data/types";
import { getExpansion } from "@/app/data/expansions/index";


export function getExpansionData(key: string): ExpansionData {
const safeKey = key as ExpansionKey;
const data = getExpansion(safeKey);
if (!data) notFound();
return data;
}