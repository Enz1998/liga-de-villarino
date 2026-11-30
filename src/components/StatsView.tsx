"use client";

import React, { useState } from "react";
import Link from "next/link";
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
        ? "Goles en Contra"
        : "Amarillas";

  const options: { id: StatType; label: string }[] = [
    { id: "goleadores", label: "Goleadores" },
    { id: "valla", label: "Valla Menos Vencida" },
    ...(tarjetasAmarillas
      ? [{ id: "tarjetas" as StatType, label: "Tarjetas Amarillas" }]
      : []),
  ];

  return (
    <div className="space-y-5">
      {/* Pill Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setStatType(opt.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              statType === opt.id
                ? "bg-[#081B4B] dark:bg-[#0284C7] text-white border-[#081B4B] dark:border-[#0284C7]"
                : "bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#081B4B]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-xs">
        <table className="w-full text-left border-collapse min-w-[520px] tabular-nums">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <th className="py-3.5 px-4 text-center w-16">Pos</th>
              <th className="py-3.5 px-4">Jugador</th>
              <th className="py-3.5 px-4">Club</th>
              <th className="py-3.5 px-4 text-center w-36 text-[#081B4B] dark:text-[#38BDF8]">
                {valueLabel}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {rows.map((item) => {
              const club = CLUBS[item.clubId];
              return (
                <tr
                  key={`${item.player}-${item.clubId}`}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3.5 px-4 text-center text-xs font-extrabold text-slate-500">
                    {item.pos}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    {item.player}
                  </td>
                  <td className="py-3.5 px-4">
                    <Link
                      href={`/clubes/${item.clubId}`}
                      className="flex items-center gap-2.5 group"
                    >
                      <ClubCrest clubId={item.clubId} size={22} />
                      <span className="font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#0E3A8A] dark:group-hover:text-[#38BDF8] transition-colors">
                        {club?.name}
                      </span>
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-center font-display text-lg font-extrabold text-[#081B4B] dark:text-[#38BDF8]">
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
