import * as React from "react";
import RaidPlanner from "@/app/components/PlantillaRaid";
import { notFound } from "next/navigation";
import type { ExpansionData, ExpansionKey } from "@/app/data/types";
import { getExpansion } from "@/app/data/expansions/index";
import { auth } from "@/auth"; 


function getExpansionData(key: string): ExpansionData {
const safeKey = key as ExpansionKey;
const data = getExpansion(safeKey);
if (!data) notFound();
return data;
}
export default async function Page({params}: {
  params: Promise<{ expansion: ExpansionKey }>;
}) {
  const { expansion } = await params;
  const data = getExpansionData(expansion);
  const session = await auth();
  return <RaidPlanner data={data} session={session} />;
}