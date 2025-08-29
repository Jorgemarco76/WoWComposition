"use client";

import { useMemo, useState } from "react";
import type { ExpansionData } from "@/app/data/types";
import { Pencil, X } from "lucide-react";

const MAX_GROUPS = 8;
const GROUP_SIZE = 5;

type SlotSpec = { cls: string; spec: string; displayName: string, iconId: string } | null;

export default function RaidPlanner({ data }: { data: ExpansionData }) {
    const specs = useMemo(
    () =>
        Object.entries(data.classes).flatMap(([cls, classData]) =>
        classData.specs.map((spec) => ({
            cls,
            color: classData.color,
            spec: spec.name,
            iconId: spec.iconId,
        }))
        ),
    [data.classes]
    );

    const BUFF_KEYS = useMemo(() => new Set(Object.keys(data.buffs)), [data.buffs]);
    const DEBUFF_KEYS = useMemo(() => new Set(Object.keys(data.debuffs)),[data.debuffs]);

    const [title, setTitle] = useState<string>(`Composición — ${data.name}`);
    const [isEditing, setisEditing] = useState(false);
    const [titlePlanner, setTitlePlanner] = useState(title);

    const startEdit = () => {
        setTitlePlanner(title);
        setisEditing(true);
    };
    const saveEdit = () => {
        setTitle(titlePlanner.trim() || `Composición — ${data.name}`);
        setisEditing(false);
    };
    const cancelEdit = () => {
        setisEditing(false);
        setTitlePlanner(title);
    };

    const [grid, setGrid] = useState<SlotSpec[]>
        (() => Array.from({ length: MAX_GROUPS * GROUP_SIZE }, () => null)
    );

    const onDragStart = (e: React.DragEvent, item: { cls: string; spec: string, iconId: string }) => {
        e.dataTransfer.setData("cls", item.cls);
        e.dataTransfer.setData("spec", item.spec);
        e.dataTransfer.setData("iconId", item.iconId);
    };

    const handleDrop = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        const cls = e.dataTransfer.getData("cls");
        const spec = e.dataTransfer.getData("spec");
        const iconId = e.dataTransfer.getData("iconId");
        if (!cls || !spec || !iconId) return;

        setGrid((prev) => {
            const next = [...prev];
            next[index] = { cls, spec, displayName: spec, iconId };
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
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [editingValue, setEditingValue] = useState<string>("");

    const startEditSlot = (index: number) => {
        const slot = grid[index];
        if (!slot) return;
        setEditingIndex(index);
        setEditingValue(slot.displayName);
    };

    const editSlot = () => {
        if (editingIndex === null) return;
        setGrid((prev) => {
            const next = [...prev];
            const slot = next[editingIndex];
            if (slot) {
                const newName = editingValue.trim();
                slot.displayName = newName || slot.displayName;
            }
            return next;
        });
        setEditingIndex(null);
    };

    const cancelEditSlot = () => {
        setEditingIndex(null);
        setEditingValue("");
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
                            key={`${s.cls}-${s.spec}`}
                            draggable
                            onDragStart={(e) => onDragStart(e, s)}
                            className="flex items-center gap-2 rounded px-2 py-1 text-sm cursor-move"
                            style={{ backgroundColor: s.color }}
                        >
                            <img
                                src={`https://wow.zamimg.com/images/wow/icons/medium/${s.iconId}.jpg`}
                                alt={`${s.spec}`}
                                className="w-6 h-6 rounded-sm shrink-0"
                                draggable={false}
                            />
                            <span className="truncate">{s.spec}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1">
                <div className="mb-4 flex items-center gap-3">
                    {isEditing ? (
                        <>
                            <input
                                autoFocus
                                value={titlePlanner}
                                onChange={(e) => setTitlePlanner(e.target.value)}
                                onBlur={saveEdit}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") saveEdit();
                                    if (e.key === "Escape") cancelEdit();
                                }}
                                className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-2xl font-bold"
                            />
                            <button
                                className="px-3 py-2 bg-green-700 rounded hover:bg-green-600 text-sm"
                                onClick={saveEdit}
                            >
                                Guardar
                            </button>
                            <button
                                className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600 text-sm"
                                onClick={cancelEdit}
                            >
                                Cancelar
                            </button>
                        </>
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold">{title}</h2>
                            <button
                                className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600 text-sm"
                                onClick={startEdit}
                            >
                                Editar titulo
                            </button>
                        </>
                    )}
                </div>
                <div className="grid grid-cols-4 gap-8">
                    {Array.from({ length: MAX_GROUPS }).map((_, groupIndex) => (
                        <div key={groupIndex} className="flex flex-col items-center">
                            <div className="text-lg font-semibold mb-2">Grupo {groupIndex + 1}</div>
                            <div className="flex flex-col gap-2">
                                {Array.from({ length: GROUP_SIZE }).map((_, slotIndex) => {
                                    const globalIndex = groupIndex * GROUP_SIZE + slotIndex;
                                    const slot = grid[globalIndex];
                                    const isEditing = editingIndex === globalIndex;

                                    return (
                                        <div
                                            key={globalIndex}
                                            draggable
                                            onDrop={(e) => handleDrop(e, globalIndex)}
                                            onDragOver={(e) => e.preventDefault()}
                                            className="w-48 h-10 flex items-center justify-start border rounded px-2 bg-gray-800 text-sm font-medium"
                                        >
                                            {slot ? (
                                                <div className="flex items-center gap-2 w-full">
                                                    <div className="w-6 h-6 rounded bg-gray-600 grid place-items-center text-[10px]">
                                                        {slot.cls[0]}
                                                    </div>
                                                    {isEditing ? (
                                                        <input
                                                            autoFocus
                                                            className="flex-1 bg-gray-900 border border-gray-700 rounded px-2 py-1"
                                                            value={editingValue}
                                                            onChange={(e) => setEditingValue(e.target.value)}
                                                            onBlur={editSlot}
                                                            onKeyDown={(e) => {
                                                                if (e.key === "Enter") editSlot();
                                                                if (e.key === "Escape") cancelEditSlot();
                                                            }}
                                                        />
                                                    ) : (
                                                        <span className="flex-1 truncate">
                                                            {slot.displayName}
                                                        </span>
                                                    )}

                                                    {!isEditing && (
                                                        <div className="flex items-center gap-1">
                                                            <button
                                                                className="p-1 rounded hover:bg-gray-700"
                                                                title="Rename"
                                                                onClick={() => startEditSlot(globalIndex)}>
                                                                <Pencil size={14} />
                                                            </button>
                                                            <button
                                                                className="p-1 rounded hover:bg-red-700"
                                                                title="Remove"
                                                                onClick={() => removeSpec(globalIndex)}>
                                                                <X size={14} />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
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

                <div id="buff-display" className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-800 rounded-lg p-4">
                        <h3 className="text-xl font-bold mb-3 text-green-300">Buffs</h3>
                        <div className="grid gap-2">
                            {Object.entries(data.buffs).map(([key, info]) => {
                                const isActive = activeBuffs.has(key);
                                return (
                                    <div
                                        key={key}
                                        className={`p-2 rounded border ${isActive
                                                ? "border-green-500 bg-green-900"
                                                : "border-gray-700 bg-gray-700 text-gray-400"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="font-semibold">{info.label}</div>
                                        </div>
                                        <div className="text-sm italic opacity-90">{info.description}</div>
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
                                        className={`p-2 rounded border ${isActive
                                                ? "border-red-500 bg-red-900"
                                                : "border-gray-700 bg-gray-700 text-gray-400"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="font-semibold">{info.label}</div>
                                        </div>
                                        <div className="text-sm italic opacity-90">{info.description}</div>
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


//"use client";

//import { useMemo, useState } from "react";
//import type { ExpansionData } from "@/app/data/types";

//const MAX_GROUPS = 8;
//const GROUP_SIZE = 5;

//type SlotSpec = { cls: string; spec: string } | null;

//export default function RaidPlanner({ data }: { data: ExpansionData }) {
//  const specs = useMemo(
//    () =>
//      Object.entries(data.classes).flatMap(([cls, specList]) =>
//        specList.map((spec) => ({ cls, spec }))
//      ),
//    [data.classes]
//  );

//  const BUFF_KEYS = useMemo(() => new Set(Object.keys(data.buffs)), [data.buffs]);
//  const DEBUFF_KEYS = useMemo(
//    () => new Set(Object.keys(data.debuffs)),
//    [data.debuffs]
//  );

//  const [grid, setGrid] = useState<SlotSpec[]>(
//    Array.from({ length: MAX_GROUPS * GROUP_SIZE }, () => null)
//  );

//  const onDragStart = (e: React.DragEvent, item: { cls: string; spec: string }) => {
//    e.dataTransfer.setData("cls", item.cls);
//    e.dataTransfer.setData("spec", item.spec);
//  };

//  const handleDrop = (e: React.DragEvent, index: number) => {
//    e.preventDefault();
//    const cls = e.dataTransfer.getData("cls");
//    const spec = e.dataTransfer.getData("spec");
//    if (!cls || !spec) return;

//    setGrid((prev) => {
//      const next = [...prev];
//      next[index] = { cls, spec };
//      return next;
//    });
//  };

//  const removeSpec = (index: number) => {
//    setGrid((prev) => {
//      const next = [...prev];
//      next[index] = null;
//      return next;
//    });
//  };

//  const { activeBuffs, activeDebuffs } = useMemo(() => {
//    const buffSet = new Set<string>();
//    const debuffSet = new Set<string>();

//    for (const slot of grid) {
//      if (!slot) continue;
//      const provByClass = data.provides[slot.cls];
//      const provided = provByClass?.[slot.spec] ?? [];
//      for (const key of provided) {
//        if (BUFF_KEYS.has(key)) buffSet.add(key);
//        if (DEBUFF_KEYS.has(key)) debuffSet.add(key);
//      }
//    }
//    return { activeBuffs: buffSet, activeDebuffs: debuffSet };
//  }, [grid, data.provides, BUFF_KEYS, DEBUFF_KEYS]);

//  return (
//    <div className="flex flex-col md:flex-row gap-6 p-4 text-white bg-gray-900 min-h-screen">
//      <div className="md:w-64 bg-gray-800 p-4 rounded-xl">
//        <h2 className="text-xl font-bold mb-4">Specs</h2>
//        <div className="grid grid-cols-1 gap-2">
//          {specs.map((s) => (
//            <div
//              key={`${s.cls}:${s.spec}`}
//              draggable
//              onDragStart={(e) => onDragStart(e, s)}
//              className="flex items-center gap-2 bg-gray-700 rounded px-2 py-1 text-sm cursor-move"
//              title={`${s.cls} • ${s.spec}`}
//            >
//              <div className="w-6 h-6 rounded bg-gray-600 grid place-items-center text-[10px]">
//                {s.cls[0]}
//              </div>
//              <span>{s.cls} — {s.spec}</span>
//            </div>
//          ))}
//        </div>
//      </div>
//      <div className="flex-1">
//        <h2 className="text-3xl font-bold mb-4">Raid Planner — {data.name}</h2>
//        <div className="grid grid-cols-4 gap-8">
//          {Array.from({ length: MAX_GROUPS }).map((_, groupIndex) => (
//            <div key={groupIndex} className="flex flex-col items-center">
//              <div className="text-lg font-semibold mb-2">
//                Grupo {groupIndex + 1}
//              </div>
//              <div className="flex flex-col gap-2">
//                {Array.from({ length: GROUP_SIZE }).map((_, slotIndex) => {
//                  const globalIndex = groupIndex * GROUP_SIZE + slotIndex;
//                  const slot = grid[globalIndex];

//                  return (
//                    <div
//                      key={globalIndex}
//                      draggable
//                      onClick={() => removeSpec(globalIndex)}
//                      onDrop={(e) => handleDrop(e, globalIndex)}
//                      onDragOver={(e) => e.preventDefault()}
//                      className="w-44 h-10 flex items-center justify-start border rounded cursor-pointer px-2 bg-gray-800 text-sm font-medium"
//                    >
//                      {slot ? (
//                        <>
//                          <div className="w-6 h-6 rounded bg-gray-600 grid place-items-center text-[10px] mr-2">
//                            {slot.cls[0]}
//                          </div>
//                          {slot.cls} — {slot.spec}
//                        </>
//                      ) : (
//                        <span className="text-gray-500">-</span>
//                      )}
//                    </div>
//                  );
//                })}
//              </div>
//            </div>
//          ))}
//        </div>
//        <div
//          id="buff-display"
//          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
//        >
//          <div className="bg-gray-800 rounded-lg p-4">
//            <h3 className="text-xl font-bold mb-3 text-green-300">Buffs</h3>
//            <div className="grid gap-2">
//              {Object.entries(data.buffs).map(([key, info]) => {
//                const isActive = activeBuffs.has(key);
//                return (
//                  <div
//                    key={key}
//                    className={`p-2 rounded border ${
//                      isActive
//                        ? "border-green-500 bg-green-900"
//                        : "border-gray-700 bg-gray-700 text-gray-400"
//                    }`}
//                  >
//                    <div className="flex items-center justify-between">
//                      <div className="font-semibold">{info.label}</div>
//                      <div className="text-xs opacity-80">{key}</div>
//                    </div>
//                    <div className="text-sm italic opacity-90">
//                      {info.description}
//                    </div>
//                    {info.spells?.length > 0 && (
//                      <ul className="flex flex-wrap gap-2 mt-2 text-xs">
//                        {info.spells.map((s) => (
//                          <li key={s.id} className="px-2 py-0.5 rounded bg-gray-900/40">
//                            {s.name}
//                          </li>
//                        ))}
//                      </ul>
//                    )}
//                  </div>
//                );
//              })}
//            </div>
//          </div>
//          <div className="bg-gray-800 rounded-lg p-4">
//            <h3 className="text-xl font-bold mb-3 text-red-300">Debuffs</h3>
//            <div className="grid gap-2">
//              {Object.entries(data.debuffs).map(([key, info]) => {
//                const isActive = activeDebuffs.has(key);
//                return (
//                  <div
//                    key={key}
//                    className={`p-2 rounded border ${
//                      isActive
//                        ? "border-red-500 bg-red-900"
//                        : "border-gray-700 bg-gray-700 text-gray-400"
//                    }`}
//                  >
//                    <div className="flex items-center justify-between">
//                      <div className="font-semibold">{info.label}</div>
//                      <div className="text-xs opacity-80">{key}</div>
//                    </div>
//                    <div className="text-sm italic opacity-90">
//                      {info.description}
//                    </div>
//                    {info.spells?.length > 0 && (
//                      <ul className="flex flex-wrap gap-2 mt-2 text-xs">
//                        {info.spells.map((s) => (
//                          <li key={s.id} className="px-2 py-0.5 rounded bg-gray-900/40">
//                            {s.name}
//                          </li>
//                        ))}
//                      </ul>
//                    )}
//                  </div>
//                );
//              })}
//            </div>
//          </div>
//        </div>
//      </div>
//    </div>
//  );
//}