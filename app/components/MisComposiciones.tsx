
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import pandaria from '@/public/images/box-art-classic.png';
import classic from '@/public/images/box-art-vanilla.png';
import retail from '@/public/images/box-art-tww.png';
import cata from '@/public/images/wow-cataclysm-classic.png';

export type SavedComp = {
  id: number;
  nombre: string;
  expansion: string;
};

const expansionesImg: Record<string, string> = {
    classic: classic.src,
    tbc: "",
    wotlk: "",
    cata: cata.src,
    mop: pandaria.src,
    wod: "",
    legion: "",
    bfa: "",
    shadowlands: "",
    dragonflight: "",
    tww: retail.src,
};

function getExpansionImage(expansion: string) {
  return expansionesImg[expansion];
}

async function fetchSavedComps(): Promise<SavedComp[]> {
  const res = await fetch("/api/comps", { cache: "no-store" });
  console.log("funciona")
  if (!res.ok) throw new Error("Fallo al cargar composiciones");
  return res.json();
}

async function deleteComp(id: number) {
  const res = await fetch(`/api/comps/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Fallo al borrar la compo");
}

export default function SavedCompsPage() {
  const router = useRouter();
  const [comps, setComps] = useState<SavedComp[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchSavedComps();
        setComps(data);
      } catch (e: any) {
        setError(e?.message ?? "Error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 px-4 sm:px-6 lg:px-10 py-10">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          Composiciones guardadas
        </h1>
      </header>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-#0f1420 shadow-[0_8px_24px_rgba(0,0,0,0.45)] animate-pulse"
            >
              <div className="relative h-40 w-full bg-slate-800" />
              <div className="p-5">
                <div className="h-6 w-2/3 bg-slate-800 rounded mb-4" />
                <div className="flex gap-3">
                  <div className="h-9 w-20 bg-slate-800 rounded" />
                  <div className="h-9 w-20 bg-slate-800 rounded" />
                  <div className="h-9 w-24 bg-slate-800 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && error && <div className="text-red-400">{error}</div>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {comps && comps.length > 0 ? (
            comps.map((c) => (
              <div
                key={c.id}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-[#0f1420] shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.6)] transition-shadow"
                >
                  <div className="p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-28 h-20 shrink-0 overflow-hidden rounded-xl border border-slate-800">
                      <img
                        src={getExpansionImage(c.expansion)}
                        alt={c.expansion}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center rounded-full bg-black/40 px-2.5 py-1 text-[11px] uppercase tracking-wide text-slate-200 ring-1 ring-white/10">
                        {c.expansion}
                      </span>
                      <h3 className="mt-2 text-xl font-semibold text-white truncate">
                        {c.nombre}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => router.push(`/comp/id/${c.id}`)}
                      className="rounded-2xl px-3 py-2 text-sm font-medium bg-white/10 text-white hover:bg-white/15 transition"
                    >
                      Editar
                    </button>
                    <button
                      onClick={async () => {
                        if (!confirm("¿Seguro que quieres borrar esta composición?")) return;
                        await deleteComp(c.id);
                        setComps((prev) => (prev ?? []).filter((x) => x.id !== c.id));
                      }}
                      className="rounded-2xl px-3 py-2 text-sm font-medium bg-red-600/80 text-white hover:bg-red-600 transition"
                    >
                      Borrar
                    </button>
                  </div>
                </div>             
              </div>
            ))
          ) : (
            <SinComposiciones />
          )}
        </div>
      )}
    </div>
  );
}

function SinComposiciones() {
  const router = useRouter();
  return (
    <div className="col-span-full flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-800 bg-[#0f1420] p-12 text-center text-slate-300">
      <div className="text-2xl font-semibold text-white">Aún no tienes ninguna composición</div>
      <button
        className="rounded-2xl px-4 py-2 text-sm font-medium bg-white/10 text-white hover:bg-white/15 transition"
        onClick={() => router.push("/")}
      >
        Menú principal
      </button>
    </div>
  );
}
