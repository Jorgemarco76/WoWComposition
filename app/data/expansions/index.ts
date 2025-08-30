import type { ExpansionData, ExpansionKey } from "@/app/data/types";
import { mop } from "./mop";
import { classic } from "./classic";
import { cata } from "./cata";

export const EXPANSIONS: Record<ExpansionKey, ExpansionData | undefined> = {
classic,
tbc: undefined,
wotlk: undefined,
cata,
mop,
wod: undefined,
legion: undefined,
bfa: undefined,
shadowlands: undefined,
dragonflight: undefined,
tww: undefined,
};


export const EXPANSION_KEYS = (Object.keys(EXPANSIONS) as ExpansionKey[]).filter(
(k) => !!EXPANSIONS[k]
) as ExpansionKey[];


export function getExpansion(key: ExpansionKey): ExpansionData | null {
return (EXPANSIONS[key] as ExpansionData) ?? null;
}