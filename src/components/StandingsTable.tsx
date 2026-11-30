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
  G: "bg-emerald-600 text-white",
  E: "bg-slate-400 dark:bg-slate-600 text-white",
  P: "bg-rose-600 text-white",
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
          <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white">
            {title}
          </h3>
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Tabla de Posiciones
          </span>
        </div>
      )}

      <div className="w-full overflow-x-auto border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622]">
        <table className="w-full text-left border-collapse min-w-[780px] tabular-nums">
          <thead>
            <tr className="bg-[#0A192F] dark:bg-[#060E1B] text-slate-300 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
              <th className="py-3 px-3 text-center w-12">#</th>
              <th className="py-3 px-3">Equipo</th>
              <th className="py-3 px-2 text-center">PJ</th>
              <th className="py-3 px-2 text-center">PG</th>
              <th className="py-3 px-2 text-center">PE</th>
              <th className="py-3 px-2 text-center">PP</th>
              <th className="py-3 px-2 text-center">GF</th>
              <th className="py-3 px-2 text-center">GC</th>
              <th className="py-3 px-2 text-center">DG</th>
              <th className="py-3 px-3.5 text-center text-white bg-[#0C356A]/60">
                PTS
              </th>
              <th className="py-3 px-3 text-center">Últimos 5</th>
              {hasNextMatch && <th className="py-3 px-3 text-center">Próximo</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef1f6] dark:divide-[#1a2436] text-sm">
            {rows.map((row) => {
              const club = CLUBS[row.clubId];
              const nextClub = row.nextClubId ? CLUBS[row.nextClubId] : null;
              const isQualifying = row.pos <= cutoff;
              const isCutoffRow = row.pos === cutoff;

              return (
                <tr
                  key={row.clubId}
                  className={`hover:bg-[#f4f7fb] dark:hover:bg-[#141e2e] transition-colors ${
                    isCutoffRow ? "border-b-2 !border-b-emerald-500/80" : ""
                  }`}
                >
                  <td
                    className={`py-3 px-3 text-center font-mono text-xs font-semibold border-l-[3px] ${
                      row.pos === 1
                        ? "border-l-[#D4AF37] text-[#0A192F] dark:text-[#D4AF37]"
                        : isQualifying
                          ? "border-l-emerald-500 text-[#0b1320] dark:text-white"
                          : "border-l-transparent text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {String(row.pos).padStart(2, "0")}
                  </td>
                  <td className="py-3 px-3">
                    <Link
                      href={`/clubes/${row.clubId}`}
                      className="group flex items-center gap-3"
                    >
                      <ClubCrest clubId={row.clubId} size={26} />
                      <div>
                        <p className="font-display text-[15px] font-bold uppercase tracking-wide text-[#0b1320] dark:text-white group-hover:text-[#0C356A] dark:group-hover:text-[#5BB4F5] leading-none transition-colors">
                          {club?.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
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
                    className={`py-3 px-2 text-center font-mono text-xs font-semibold ${
                      row.dg > 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : row.dg < 0
                          ? "text-rose-600 dark:text-rose-400"
                          : "text-slate-500"
                    }`}
                  >
                    {row.dg > 0 ? `+${row.dg}` : row.dg}
                  </td>
                  <td className="py-3 px-3.5 text-center font-display text-lg font-extrabold text-[#0C356A] dark:text-[#5BB4F5] bg-[#f7f9fc] dark:bg-[#111b2b]">
                    {row.pts}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((res, idx) => (
                        <span
                          key={idx}
                          title={FORM_TITLES[res]}
                          className={`w-5 h-5 flex items-center justify-center font-mono text-[10px] font-bold ${FORM_STYLES[res]}`}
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
                          <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                            {nextClub.code}
                          </span>
                        </Link>
                      ) : (
                        <span className="block text-center font-mono text-xs text-slate-400">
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

      {/* Subtle Editorial Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 border-l-[3px] border-emerald-500 bg-emerald-500/15" />
          <span>Clasificación directa a Playoffs (Top {cutoff})</span>
        </div>
        <span className="font-mono text-[11px]">
          G: Ganado • E: Empatado • P: Perdido • Tocá un club para ver su ficha
        </span>
      </div>
    </div>
  );
}
