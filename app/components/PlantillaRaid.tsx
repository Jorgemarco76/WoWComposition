"use client";

import { useMemo, useState } from "react";
import type { ExpansionData } from "@/app/data/types";

const MAX_GROUPS = 8;
const GROUP_SIZE = 5;

type SlotSpec = { cls: string; spec: string } | null;

export default function RaidPlanner({ data }: { data: ExpansionData }) {
  const specs = useMemo(
    () =>
      Object.entries(data.classes).flatMap(([cls, specList]) =>
        specList.map((spec) => ({ cls, spec }))
      ),
    [data.classes]
  );

  const BUFF_KEYS = useMemo(() => new Set(Object.keys(data.buffs)), [data.buffs]);
  const DEBUFF_KEYS = useMemo(
    () => new Set(Object.keys(data.debuffs)),
    [data.debuffs]
  );

  const [grid, setGrid] = useState<SlotSpec[]>(
    Array.from({ length: MAX_GROUPS * GROUP_SIZE }, () => null)
  );

  const onDragStart = (e: React.DragEvent, item: { cls: string; spec: string }) => {
    e.dataTransfer.setData("cls", item.cls);
    e.dataTransfer.setData("spec", item.spec);
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    const cls = e.dataTransfer.getData("cls");
    const spec = e.dataTransfer.getData("spec");
    if (!cls || !spec) return;

    setGrid((prev) => {
      const next = [...prev];
      next[index] = { cls, spec };
      return next;
    });
  };

  const removeSpec = (index: number) => {
    setGrid((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  };

  const { activeBuffs, activeDebuffs } = useMemo(() => {
    const buffSet = new Set<string>();
    const debuffSet = new Set<string>();

    for (const slot of grid) {
      if (!slot) continue;
      const provByClass = data.provides[slot.cls];
      const provided = provByClass?.[slot.spec] ?? [];
      for (const key of provided) {
        if (BUFF_KEYS.has(key)) buffSet.add(key);
        if (DEBUFF_KEYS.has(key)) debuffSet.add(key);
      }
    }
    return { activeBuffs: buffSet, activeDebuffs: debuffSet };
  }, [grid, data.provides, BUFF_KEYS, DEBUFF_KEYS]);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 text-white bg-gray-900 min-h-screen">
      <div className="md:w-64 bg-gray-800 p-4 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Specs</h2>
        <div className="grid grid-cols-1 gap-2">
          {specs.map((s) => (
            <div
              key={`${s.cls}:${s.spec}`}
              draggable
              onDragStart={(e) => onDragStart(e, s)}
              className="flex items-center gap-2 bg-gray-700 rounded px-2 py-1 text-sm cursor-move"
              title={`${s.cls} • ${s.spec}`}
            >
              <div className="w-6 h-6 rounded bg-gray-600 grid place-items-center text-[10px]">
                {s.cls[0]}
              </div>
              <span>{s.cls} — {s.spec}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1">
        <h2 className="text-3xl font-bold mb-4">Raid Planner — {data.name}</h2>
        <div className="grid grid-cols-4 gap-8">
          {Array.from({ length: MAX_GROUPS }).map((_, groupIndex) => (
            <div key={groupIndex} className="flex flex-col items-center">
              <div className="text-lg font-semibold mb-2">
                Group {groupIndex + 1}
              </div>
              <div className="flex flex-col gap-2">
                {Array.from({ length: GROUP_SIZE }).map((_, slotIndex) => {
                  const globalIndex = groupIndex * GROUP_SIZE + slotIndex;
                  const slot = grid[globalIndex];

                  return (
                    <div
                      key={globalIndex}
                      draggable
                      onClick={() => removeSpec(globalIndex)}
                      onDrop={(e) => handleDrop(e, globalIndex)}
                      onDragOver={(e) => e.preventDefault()}
                      className="w-44 h-10 flex items-center justify-start border rounded cursor-pointer px-2 bg-gray-800 text-sm font-medium"
                    >
                      {slot ? (
                        <>
                          <div className="w-6 h-6 rounded bg-gray-600 grid place-items-center text-[10px] mr-2">
                            {slot.cls[0]}
                          </div>
                          {slot.cls} — {slot.spec}
                        </>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div
          id="buff-display"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-xl font-bold mb-3 text-green-300">Buffs</h3>
            <div className="grid gap-2">
              {Object.entries(data.buffs).map(([key, info]) => {
                const isActive = activeBuffs.has(key);
                return (
                  <div
                    key={key}
                    className={`p-2 rounded border ${
                      isActive
                        ? "border-green-500 bg-green-900"
                        : "border-gray-700 bg-gray-700 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{info.label}</div>
                      <div className="text-xs opacity-80">{key}</div>
                    </div>
                    <div className="text-sm italic opacity-90">
                      {info.description}
                    </div>
                    {info.spells?.length > 0 && (
                      <ul className="flex flex-wrap gap-2 mt-2 text-xs">
                        {info.spells.map((s) => (
                          <li key={s.id} className="px-2 py-0.5 rounded bg-gray-900/40">
                            {s.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-xl font-bold mb-3 text-red-300">Debuffs</h3>
            <div className="grid gap-2">
              {Object.entries(data.debuffs).map(([key, info]) => {
                const isActive = activeDebuffs.has(key);
                return (
                  <div
                    key={key}
                    className={`p-2 rounded border ${
                      isActive
                        ? "border-red-500 bg-red-900"
                        : "border-gray-700 bg-gray-700 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{info.label}</div>
                      <div className="text-xs opacity-80">{key}</div>
                    </div>
                    <div className="text-sm italic opacity-90">
                      {info.description}
                    </div>
                    {info.spells?.length > 0 && (
                      <ul className="flex flex-wrap gap-2 mt-2 text-xs">
                        {info.spells.map((s) => (
                          <li key={s.id} className="px-2 py-0.5 rounded bg-gray-900/40">
                            {s.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


// "use client";
// // import { useState, useMemo } from "react";

// // const specs = [
// //   { name: "Blood", icon: "spell_deathknight_bloodpresence" },
// //   { name: "Guardian", icon: "ability_racial_bearform" },
// //   { name: "Protection", icon: "inv_shield_06" },
// //   { name: "Brewmaster", icon: "monk_stance_drunkenox" },
// //   { name: "Restoration", icon: "spell_nature_healingtouch" },
// //   { name: "Discipline", icon: "spell_holy_powerwordshield" },
// //   { name: "Holy", icon: "spell_holy_guardianspirit" },
// //   { name: "Mistweaver", icon: "monk_stance_wiseserpent" },
// //   { name: "BM", icon: "ability_hunter_bestialdiscipline" },
// //   { name: "Marksmanship", icon: "ability_hunter_focusedaim" },
// //   { name: "Survival", icon: "ability_hunter_camouflage" },
// //   { name: "Arcane", icon: "spell_holy_magicalsentry" },
// //   { name: "Fire", icon: "spell_fire_firebolt02" },
// //   { name: "Frost Mage", icon: "spell_frost_frostbolt02" },
// //   { name: "Affliction", icon: "spell_shadow_deathcoil" },
// //   { name: "Demonology", icon: "spell_shadow_metamorphosis" },
// //   { name: "Destruction", icon: "spell_shadow_rainoffire" },
// //   { name: "Balance", icon: "spell_nature_starfall" },
// //   { name: "Shadow", icon: "spell_shadow_shadowwordpain" },
// //   { name: "Elemental", icon: "spell_nature_lightning" },
// //   { name: "Assassination", icon: "ability_rogue_eviscerate" },
// //   { name: "Combat", icon: "ability_backstab" },
// //   { name: "Subtlety", icon: "ability_stealth" },
// //   { name: "Frost DK", icon: "spell_deathknight_frostpresence" },
// //   { name: "Unholy", icon: "spell_deathknight_unholypresence" },
// //   { name: "Feral", icon: "ability_druid_catform" },
// //   { name: "Arms", icon: "ability_warrior_savageblow" },
// //   { name: "Fury", icon: "ability_warrior_innerrage" },
// //   { name: "Retribution", icon: "spell_holy_auraoflight" },
// //   { name: "Enhancement", icon: "spell_nature_lightningshield" },
// //   { name: "Windwalker", icon: "ability_monk_risingsunkick" },
// // ];

// // const BUFF_INFO = {
// //   "Battle Shout": {
// //     type: "Attack Power",
// //     spellId: 6673,
// //     icon: "ability_warrior_battleshout",
// //   },
// //   "Intellect": {
// //     type: "Stat",
// //     spellId: 1459,
// //     icon: "spell_holy_magicalsentry",
// //   },
// //   "Fortitude": {
// //     type: "Stamina",
// //     spellId: 21562,
// //     icon: "spell_holy_wordfortitude",
// //   },
// //   "Power Word: Shield": {
// //     type: "Absorb",
// //     spellId: 17,
// //     icon: "spell_holy_powerwordshield",
// //   },
// // };

// // const DEBUFF_INFO = {
// //   "Weakened Armor": {
// //     type: "Physical Vulnerability",
// //     spellId: 7386,
// //     icon: "ability_warrior_sunder",
// //   },
// //   "Curse of Weakness": {
// //     type: "Attack Power Reduction",
// //     spellId: 702,
// //     icon: "spell_shadow_curseofmannoroth",
// //   },
// // };

// // const classes = [
// //   {
// //     name: "Warrior",
// //     spec: "Arms",
// //     buffs: ["Battle Shout"],
// //     debuffs: ["Weakened Armor"],
// //   },
// //   {
// //     name: "Mage",
// //     spec: "Frost Mage",
// //     buffs: ["Intellect"],
// //     debuffs: [],
// //   },
// //   {
// //     name: "Priest",
// //     spec: "Discipline",
// //     buffs: ["Fortitude", "Power Word: Shield"],
// //     debuffs: ["Curse of Weakness"],
// //   },
// // ];

// // const MAX_GROUPS = 8;
// // const GROUP_SIZE = 5;

// // export default function RaidComp() {
// //   const [grid, setGrid] = useState<(string | null)[]>(
// //     Array(MAX_GROUPS * GROUP_SIZE).fill(null)
// //   );

// //   const addSpec = (spec: string) => {
// //     const idx = grid.findIndex((slot) => slot === null);
// //     if (idx !== -1) {
// //       const newGrid = [...grid];
// //       newGrid[idx] = spec;
// //       setGrid(newGrid);
// //     }
// //   };

// //   const removeSpec = (i: number) => {
// //     const newGrid = [...grid];
// //     newGrid[i] = null;
// //     setGrid(newGrid);
// //   };

// //   // recompute active buffs/debuffs each render
// //   const { activeBuffs, activeDebuffs } = useMemo(() => {
// //     const buffs = new Set<string>();
// //     const debuffs = new Set<string>();
// //     grid.forEach((spec) => {
// //       if (!spec) return;
// //       const cls = classes.find((c) => c.spec === spec);
// //       if (!cls) return;
// //       cls.buffs?.forEach((b) => buffs.add(b));
// //       cls.debuffs?.forEach((d) => debuffs.add(d));
// //     });
// //     return { activeBuffs: buffs, activeDebuffs: debuffs };
// //   }, [grid]);

// //   const iconStyle = (icon: string) => ({
// //     backgroundImage: `url(https://wow.zamimg.com/images/wow/icons/medium/${icon}.jpg)`,
// //     backgroundSize: "cover",
// //     width: "20px",
// //     height: "20px",
// //     borderRadius: "4px",
// //     marginRight: "8px",
// //   });

// //   return (
// //     <div className="flex flex-col md:flex-row gap-6 p-4 text-white bg-gray-900 min-h-screen">
// //       {/* Spec Selector */}
// //       <div className="md:w-64 bg-gray-800 p-4 rounded-xl">
// //         <h2 className="text-xl font-bold mb-4">Specs</h2>
// //         <div className="grid grid-cols-2 gap-2">
// //           {specs.map((s) => (
// //             <button
// //               key={s.name}
// //               onClick={() => addSpec(s.name)}
// //               className="bg-gray-700 rounded px-2 py-1 text-sm truncate flex items-center"
// //             >
// //               <span style={iconStyle(s.icon)}></span>
// //               {s.name}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Raid Table + Buff/Debuff Tracker */}
// //       <div className="flex-1">
// //         <h2 className="text-3xl font-bold mb-4">Raid Planner MoP</h2>
// //         <div className="grid grid-cols-4 gap-8">
// //           {Array.from({ length: MAX_GROUPS }).map((_, groupIndex) => (
// //             <div key={groupIndex} className="flex flex-col items-center">
// //               <div className="text-lg font-semibold mb-2">
// //                 Group {groupIndex + 1}
// //               </div>
// //               <div className="flex flex-col gap-2">
// //                 {Array.from({ length: GROUP_SIZE }).map((_, slotIndex) => {
// //                   const globalIndex = groupIndex * GROUP_SIZE + slotIndex;
// //                   const spec = grid[globalIndex];
// //                   return (
// //                     <div
// //                       key={globalIndex}
// //                       onClick={() => spec && removeSpec(globalIndex)}
// //                       className={`w-28 h-10 flex items-center justify-center border rounded cursor-pointer text-sm font-medium ${
// //                         spec
// //                           ? "bg-green-700 text-white hover:bg-red-700"
// //                           : "bg-gray-100 text-gray-500 cursor-default"
// //                       }`}
// //                     >
// //                       {spec || "-"}
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Buffs + Debuffs */}
// //         <div
// //           id="buff-display"
// //           className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
// //         >
// //           {/* Buffs */}
// //           <div className="bg-gray-800 rounded-lg p-4">
// //             <h3 className="text-xl font-bold mb-3 text-green-300">Buffs</h3>
// //             <div className="grid gap-2">
// //               {Object.entries(BUFF_INFO).map(([buff, info]) => (
// //                 <div
// //                   key={buff}
// //                   className={`p-2 rounded border flex items-center ${
// //                     activeBuffs.has(buff)
// //                       ? "border-green-500 bg-green-900"
// //                       : "border-gray-700 bg-gray-700 text-gray-400"
// //                   }`}
// //                 >
// //                   <span style={iconStyle(info.icon)}></span>
// //                   <div>
// //                     <div className="font-semibold">{buff}</div>
// //                     <div className="text-sm italic">{info.type}</div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Debuffs */}
// //           <div className="bg-gray-800 rounded-lg p-4">
// //             <h3 className="text-xl font-bold mb-3 text-red-300">Debuffs</h3>
// //             <div className="grid gap-2">
// //               {Object.entries(DEBUFF_INFO).map(([debuff, info]) => (
// //                 <div
// //                   key={debuff}
// //                   className={`p-2 rounded border flex items-center ${
// //                     activeDebuffs.has(debuff)
// //                       ? "border-red-500 bg-red-900"
// //                       : "border-gray-700 bg-gray-700 text-gray-400"
// //                   }`}
// //                 >
// //                   <span style={iconStyle(info.icon)}></span>
// //                   <div>
// //                     <div className="font-semibold">{debuff}</div>
// //                     <div className="text-sm italic">{info.type}</div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// // import { useParams } from "next/navigation";

// const specs = [
//   { name: "Blood", icon: "https://wow.zamimg.com/images/wow/icons/medium/spell_deathknight_bloodpresence.jpg" },
//   { name: "Guardian", icon: "https://wow.zamimg.com/images/wow/icons/medium/ability_racial_bearform.jpg" },
//   { name: "Discipline", icon: "https://wow.zamimg.com/images/wow/icons/medium/spell_holy_powerwordshield.jpg" },
//   { name: "Frost Mage", icon: "https://wow.zamimg.com/images/wow/icons/medium/spell_frost_frostbolt02.jpg" },
// ];

// const BUFF_INFO = {
//   "Battle Shout": {
//     type: "Attack Power",
//     description: "Increases attack power of the raid.",
//     spellId: 6673,
//     icon: "https://wow.zamimg.com/images/wow/icons/medium/ability_warrior_battleshout.jpg",
//   },
//   Intellect: {
//     type: "Stat",
//     description: "Increases intellect of party and raid members.",
//     spellId: 1459,
//     icon: "https://wow.zamimg.com/images/wow/icons/medium/spell_holy_magicalsentry.jpg",
//   },
// };

// const DEBUFF_INFO = {
//   "Weakened Armor": {
//     type: "Physical Vulnerability",
//     description: "Increases physical damage taken.",
//     spellId: 7386,
//     icon: "https://wow.zamimg.com/images/wow/icons/medium/ability_warrior_sunder.jpg",
//   },
// };

// const classes = [
//   {
//     name: "Warrior",
//     spec: "Arms",
//     buffs: ["Battle Shout"],
//     debuffs: ["Weakened Armor"],
//   },
//   {
//     name: "Mage",
//     spec: "Frost Mage",
//     buffs: ["Intellect"],
//     debuffs: [],
//   },
// ];

// const MAX_GROUPS = 8;
// const GROUP_SIZE = 5;

// export default function RaidComp() {
//   const [grid, setGrid] = useState<(string | null)[]>(
//     Array(MAX_GROUPS * GROUP_SIZE).fill(null)
//   );

//   const addSpec = (spec: string, index: number | null = null) => {
//     const newGrid = [...grid];
//     if (index !== null) {
//       newGrid[index] = spec;
//     } else {
//       const idx = newGrid.findIndex((slot) => slot === null);
//       if (idx !== -1) newGrid[idx] = spec;
//     }
//     setGrid(newGrid);
//   };

//   const removeSpec = (i: number) => {
//     const newGrid = [...grid];
//     newGrid[i] = null;
//     setGrid(newGrid);
//   };

//   const activeBuffs = new Set<string>();
//   const activeDebuffs = new Set<string>();

//   grid.forEach((spec) => {
//     if (!spec) return;
//     const cls = classes.find((c) => c.spec === spec);
//     if (!cls) return;
//     cls.buffs?.forEach((b) => activeBuffs.add(b));
//     cls.debuffs?.forEach((d) => activeDebuffs.add(d));
//   });

//   const handleDrop = (e: React.DragEvent, index: number) => {
//     e.preventDefault();
//     const spec = e.dataTransfer.getData("spec");
//     addSpec(spec, index);
//   };

//   return (
//     <div className="flex flex-col md:flex-row gap-6 p-4 text-white bg-gray-900 min-h-screen">
//       {/* Specs list */}
//       <div className="md:w-64 bg-gray-800 p-4 rounded-xl">
//         <h2 className="text-xl font-bold mb-4">Specs</h2>
//         <div className="grid grid-cols-1 gap-2">
//           {specs.map((s) => (
//             <div
//               draggable
//               onDragStart={(e) => e.dataTransfer.setData("spec", s.name)}
//               key={s.name}
//               className="flex items-center gap-2 bg-gray-700 rounded px-2 py-1 text-sm cursor-move"
//             >
//               <div

//                 style={{ backgroundImage: `url(${s.icon})` }}
//                 className="w-6 h-6 bg-cover rounded"
//               />
//               <span>{s.name}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Raid planner */}
//       <div className="flex-1">
//         <h2 className="text-3xl font-bold mb-4">Raid Planner MoP</h2>
//         <div className="grid grid-cols-4 gap-8">
//           {Array.from({ length: MAX_GROUPS }).map((_, groupIndex) => (
//             <div key={groupIndex} className="flex flex-col items-center">
//               <div className="text-lg font-semibold mb-2">
//                 Group {groupIndex + 1}
//               </div>
//               <div className="flex flex-col gap-2">
//                 {Array.from({ length: GROUP_SIZE }).map((_, slotIndex) => {
//                   const globalIndex = groupIndex * GROUP_SIZE + slotIndex;
//                   const specName = grid[globalIndex];
//                   const specObj = specs.find((s) => s.name === specName);

//                   return (
//                     <div
//                       draggable
//                       key={globalIndex}
//                       onClick={() => removeSpec(globalIndex)}
//                       onDrop={(e) => handleDrop(e, globalIndex)}
//                       onDragOver={(e) => e.preventDefault()}
//                       className="w-32 h-10 flex items-center justify-start border rounded cursor-pointer px-2 bg-gray-800 text-sm font-medium"
//                     >
//                       {specObj ? (
//                         <>
//                           <div
//                             style={{ backgroundImage: `url(${specObj.icon})` }}
//                             className="w-6 h-6 bg-cover rounded mr-2"
//                           />
//                           {specObj.name}
//                         </>
//                       ) : (
//                         <span className="text-gray-500">-</span>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Buffs / Debuffs */}
//         <div
//           id="buff-display"
//           className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
//         >
//           <div className="bg-gray-800 rounded-lg p-4">
//             <h3 className="text-xl font-bold mb-3 text-green-300">Buffs</h3>
//             <div className="grid gap-2">
//               {Object.entries(BUFF_INFO).map(([buff, info]) => (
//                 <div
//                   key={buff}
//                   className={`flex items-center gap-2 p-2 rounded border ${
//                     activeBuffs.has(buff)
//                       ? "border-green-500 bg-green-900"
//                       : "border-gray-700 bg-gray-700 text-gray-400"
//                   }`}
//                 >
//                   <div
//                     style={{ backgroundImage: `url(${info.icon})` }}
//                     className="w-6 h-6 bg-cover rounded"
//                   />
//                   <div>
//                     <div className="font-semibold">{buff}</div>
//                     <div className="text-sm italic">{info.type}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="bg-gray-800 rounded-lg p-4">
//             <h3 className="text-xl font-bold mb-3 text-red-300">Debuffs</h3>
//             <div className="grid gap-2">
//               {Object.entries(DEBUFF_INFO).map(([debuff, info]) => (
//                 <div
//                   key={debuff}
//                   className={`flex items-center gap-2 p-2 rounded border ${
//                     activeDebuffs.has(debuff)
//                       ? "border-red-500 bg-red-900"
//                       : "border-gray-700 bg-gray-700 text-gray-400"
//                   }`}
//                 >
//                   <div
//                     style={{ backgroundImage: `url(${info.icon})` }}
//                     className="w-6 h-6 bg-cover rounded"
//                   />
//                   <div>
//                     <div className="font-semibold">{debuff}</div>
//                     <div className="text-sm italic">{info.type}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }