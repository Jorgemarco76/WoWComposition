import { auth } from "@/auth";
import RaidPlanner from "@/app/components/PlantillaRaid";
import type { ExpansionData, ExpansionKey } from "@/app/data/types";
import { getExpansion } from "@/app/data/expansions/index";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";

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

type CompResponse = {
  id: number;
  name: string;
  expansion: string;
  data: {
    groups: number;
    groupSize: number;
    slots: TableSlot[];
  } | null;
};

function getExpansionData(key: string): ExpansionData {
const safeKey = key as ExpansionKey;
const data = getExpansion(safeKey);
if (!data) notFound();
return data;
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {  
  const {id} = await params;
  const cookie = await cookies();
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/comps/${id}`, {
  cache: "no-store",
  headers: { cookie: cookie.toString() },
  });

  const comp: CompResponse = await res.json();
  const data = getExpansionData(comp.expansion);
  const session = await auth();


  return (
    <RaidPlanner
      data={data}
      session={session}
      savedComp={{
        id: comp.id,
        name: comp.name,
        expansion: comp.expansion,
        data: comp.data,
      }}
      modo="edit"
    />
  );
}
