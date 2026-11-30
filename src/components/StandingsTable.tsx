"use client";

import React from "react";
import Link from "next/link";
import { CLUBS, type FormResult, type StandingRow } from "@/data/leagueData";
import { ClubCrest } from "@/components/ClubCrest";

interface StandingsTableProps {
  rows: StandingRow[];
  cutoff?: number;
  title?: string;
}

const FORM_STYLES: Record<FormResult, string> = {
  G: "bg-emerald-500 text-white",
  E: "bg-slate-400 dark:bg-slate-600 text-white",
  P: "bg-rose-500 text-white",
};

const FORM_TITLES: Record<FormResult, string> = {
  G: "Ganado",
  E: "Empatado",
  P: "Perdido",
};

export function StandingsTable({
  rows,
  cutoff = 4,
  title,
}: StandingsTableProps) {
  const hasNextMatch = rows.some((r) => r.nextClubId !== null);

  return (
    <div className="w-full">
      {title && (
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
            {title}
          </h3>
        </div>
      )}

      <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-xs">
        <table className="w-full text-left border-collapse min-w-[760px] tabular-nums">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <th className="py-3.5 px-3 text-center w-12">Pos</th>
              <th className="py-3.5 px-3">Club</th>
              <th className="py-3.5 px-2 text-center">PJ</th>
              <th className="py-3.5 px-2 text-center">PG</th>
              <th className="py-3.5 px-2 text-center">PE</th>
              <th className="py-3.5 px-2 text-center">PP</th>
              <th className="py-3.5 px-2 text-center">GF</th>
              <th className="py-3.5 px-2 text-center">GC</th>
              <th className="py-3.5 px-2 text-center">DG</th>
              <th className="py-3.5 px-3.5 text-center text-[#081B4B] dark:text-[#38BDF8]">
                Pts
              </th>
              <th className="py-3.5 px-3 text-center">Forma</th>
              {hasNextMatch && <th className="py-3.5 px-3 text-center">Próximo</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {rows.map((row) => {
              const club = CLUBS[row.clubId];
              const nextClub = row.nextClubId ? CLUBS[row.nextClubId] : null;
              const isQualifying = row.pos <= cutoff;
              const isCutoffRow = row.pos === cutoff;

              return (
                <tr
                  key={row.clubId}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                    isCutoffRow ? "border-b-2 !border-b-emerald-500/70" : ""
                  }`}
                >
                  <td
                    className={`py-3 px-3 text-center text-xs font-extrabold border-l-4 ${
                      isQualifying
                        ? "border-l-emerald-500 text-slate-900 dark:text-white"
                        : "border-l-transparent text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {row.pos}
                  </td>
                  <td className="py-3 px-3">
                    <Link
                      href={`/clubes/${row.clubId}`}
                      className="group flex items-center gap-3"
                    >
                      <ClubCrest clubId={row.clubId} size={26} />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E3A8A] dark:group-hover:text-[#38BDF8] leading-tight transition-colors">
                          {club?.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {club?.town}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-2 text-center text-slate-700 dark:text-slate-300 font-medium">
                    {row.pj}
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600 dark:text-slate-400">
                    {row.pg}
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600 dark:text-slate-400">
                    {row.pe}
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600 dark:text-slate-400">
                    {row.pp}
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600 dark:text-slate-400">
                    {row.gf}
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600 dark:text-slate-400">
                    {row.gc}
                  </td>
                  <td
                    className={`py-3 px-2 text-center text-xs font-bold ${
                      row.dg > 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : row.dg < 0
                          ? "text-rose-600 dark:text-rose-400"
                          : "text-slate-500"
                    }`}
                  >
                    {row.dg > 0 ? `+${row.dg}` : row.dg}
                  </td>
                  <td className="py-3 px-3.5 text-center font-display text-base font-extrabold text-[#081B4B] dark:text-[#38BDF8]">
                    {row.pts}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((res, idx) => (
                        <span
                          key={idx}
                          title={FORM_TITLES[res]}
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${FORM_STYLES[res]}`}
                        >
                          {res}
                        </span>
                      ))}
                    </div>
                  </td>
                  {hasNextMatch && (
                    <td className="py-3 px-3">
                      {nextClub ? (
                        <Link
                          href={`/clubes/${nextClub.id}`}
                          className="flex items-center justify-center gap-1.5 hover:opacity-80 transition-opacity"
                          title={`Próximo rival: ${nextClub.name}`}
                        >
                          <ClubCrest clubId={nextClub.id} size={20} />
                          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                            {nextClub.code}
                          </span>
                        </Link>
                      ) : (
                        <span className="block text-center text-xs text-slate-400">
                          —
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-xs bg-emerald-500" />
          <span>Clasificación directa a Playoffs (Top {cutoff})</span>
        </div>
        <span>G: Ganado • E: Empatado • P: Perdido</span>
      </div>
    </div>
  );
}
