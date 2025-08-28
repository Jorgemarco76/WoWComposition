import * as React from "react";
import RaidPlanner from "@/app/components/PlantillaRaid";
import { getExpansionData } from "@/lib/getExpansionData";
import type { ExpansionKey } from "@/app/data/types";

export default async function Page({
  params,
}: {
  params: Promise<{ expansion: ExpansionKey }>;
}) {
  const { expansion } = await params;
  const data = getExpansionData(expansion);
  return <RaidPlanner data={data as any} />;
}

// "use client";
// import Link from "next/link";
// import * as React from "react";
// import type { ExpansionKey } from "@/app/data/types";
// import { getExpansionData } from "@/lib/getExpansionData";

// type Params = { expansion: ExpansionKey };

// export default function CompPage({ params }: { params: Promise<Params> }) {
//   const { expansion } = React.use(params);
//   const data = getExpansionData(expansion);
  
// return (
//     <div className="p-6 space-y-6">
//       <div className="flex items-center gap-4">
//         <div>
//           <h1 className="text-2xl font-bold">Raid Comp – {data.name}</h1>
//           <p className="text-sm text-muted-foreground">
//             Buffs: {Object.keys(data.buffs).length} · Debuffs: {Object.keys(data.debuffs).length}
//           </p>
//         </div>
//         <div className="ml-auto">
//           <Link href="/" className="underline">← Back to expansions</Link>
//         </div>
//       </div>
//       <div className="rounded-xl border p-4">
//         <h2 className="font-semibold mb-3">Buffs</h2>
//         <ul className="space-y-2">
//           {Object.entries(data.buffs).map(([key, buff]) => (
//             <li key={key} className="border-b last:border-none pb-2 last:pb-0">
//               <div className="font-medium">{buff.label}</div>
//               <div className="text-sm text-muted-foreground">{buff.description}</div>
//               <ul className="flex flex-wrap gap-2 mt-1 text-xs">
//                 {buff.spells.map((s) => (
//                   <li key={s.id} className="px-2 py-0.5 rounded bg-muted">
//                     {s.name}
//                   </li>
//                 ))}
//               </ul>
//             </li>
//           ))}
//         </ul>
//       </div>
//       <div className="rounded-xl border p-4">
//         <h2 className="font-semibold mb-3">Debuffs</h2>
//         <ul className="space-y-2">
//           {Object.entries(data.debuffs).map(([key, debuff]) => (
//             <li key={key} className="border-b last:border-none pb-2 last:pb-0">
//               <div className="font-medium">{debuff.label}</div>
//               <div className="text-sm text-muted-foreground">{debuff.description}</div>
//               <ul className="flex flex-wrap gap-2 mt-1 text-xs">
//                 {debuff.spells.map((s) => (
//                   <li key={s.id} className="px-2 py-0.5 rounded bg-muted">
//                     {s.name}
//                   </li>
//                 ))}
//               </ul>
//             </li>
//           ))}
//         </ul>
//       </div>
//       <div className="rounded-xl border p-4">
//         <h2 className="font-semibold mb-3">Classes & Specs</h2>
//         <ul className="space-y-3">
//           {Object.entries(data.classes).map(([cls, specs]) => (
//             <li key={cls}>
//               <div className="font-semibold text-lg">{cls}</div>
//               <ul className="ml-4 mt-1 space-y-1">
//                 {specs.map((spec) => (
//                   <li key={spec}>
//                     <span className="font-medium">{spec}</span>
//                     {data.provides?.[cls]?.[spec] && (
//                       <span className="ml-2 text-sm text-muted-foreground">
//                         → provides {data.provides[cls][spec].join(", ")}
//                       </span>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }
