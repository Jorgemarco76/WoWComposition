// export type ExpansionKey = string;
export type ExpansionKey =
| "classic"
| "tbc"
| "wotlk"
| "cata"
| "mop"
| "wod"
| "legion"
| "bfa"
| "shadowlands"
| "dragonflight"
| "tww";
export type ClassKey = string;
export type SpecKey = string;
export type EffectKey = string;
export type EffectCatalog = Record<EffectKey, EffectInfo>;
export type ClassSpecMap = Record<ClassKey, Record<SpecKey, EffectKey[]>>;
export type SpellRef = {
id: number; 
name: string;
};
export type EffectInfo = {
label: string;
description: string; 
spells: SpellRef[];
};
export type SpecData = {
    name: string;
    iconId: string;
};

export type ClassData = {
    color: string;
    specs: SpecData[];
};
export interface ExpansionData {
key: ExpansionKey;
name: string;
buffs: EffectCatalog;
debuffs: EffectCatalog;
provides: ClassSpecMap;
classes: Record<ClassKey, ClassData>;
}