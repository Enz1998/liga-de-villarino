"use client";

import React, { useState } from "react";
import { CLUBS, type PlayerStat } from "@/data/leagueData";
import { ClubCrest } from "@/components/ClubCrest";

interface StatsViewProps {
  goleadores: PlayerStat[];
  vallaMenosVencida: PlayerStat[];
  tarjetasAmarillas?: PlayerStat[];
}

type StatType = "goleadores" | "valla" | "tarjetas";

export function StatsView({
  goleadores,
  vallaMenosVencida,
  tarjetasAmarillas,
}: StatsViewProps) {
  const [statType, setStatType] = useState<StatType>("goleadores");

  const rows =
    statType === "goleadores"
      ? goleadores
      : statType === "valla"
        ? vallaMenosVencida
        : tarjetasAmarillas ?? [];

  const valueLabel =
    statType === "goleadores"
      ? "Goles"
      : statType === "valla"
        ? "GC"
        : "Amarillas";

  const options: { id: StatType; label: string }[] = [
    { id: "goleadores", label: "Goleadores" },
    { id: "valla", label: "Valla Menos Vencida" },
    ...(tarjetasAmarillas
      ? [{ id: "tarjetas" as StatType, label: "Tarjetas Amarillas" }]
      : []),
  ];

  return (
    <div className="space-y-6">
      {/* Crisp Segmented Filter */}
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#dde3ec] dark:border-[#1e2a3d]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mr-2">
          Rubro
        </span>
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setStatType(opt.id)}
            className={`px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
              statType === opt.id
                ? "bg-[#0A192F] dark:bg-[#2B8FD9] text-white border-[#0A192F] dark:border-[#2B8FD9]"
                : "bg-white dark:bg-[#0f1622] text-slate-600 dark:text-slate-300 border-[#dde3ec] dark:border-[#1e2a3d] hover:border-[#0C356A]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      <div className="w-full overflow-x-auto border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622]">
        <table className="w-full text-left border-collapse min-w-[520px] tabular-nums">
          <thead>
            <tr className="bg-[#0A192F] dark:bg-[#060E1B] text-slate-300 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
              <th className="py-3 px-4 text-center w-16">#</th>
              <th className="py-3 px-4">Jugador</th>
              <th className="py-3 px-4">Club</th>
              <th className="py-3 px-4 text-center w-32 text-white bg-[#0C356A]/60">
                {valueLabel}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef1f6] dark:divide-[#1a2436] text-sm">
            {rows.map((item) => {
              const club = CLUBS[item.clubId];
              return (
                <tr
                  key={`${item.player}-${item.clubId}`}
                  className="hover:bg-[#f4f7fb] dark:hover:bg-[#141e2e] transition-colors"
                >
                  <td className="py-3.5 px-4 text-center font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {String(item.pos).padStart(2, "0")}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#0b1320] dark:text-white">
                    {item.player}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <ClubCrest clubId={item.clubId} size={22} />
                      <span className="font-display text-sm font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                        {club?.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-center font-display text-xl font-extrabold text-[#0C356A] dark:text-[#5BB4F5] bg-[#f7f9fc] dark:bg-[#111b2b]">
                    {item.value}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
