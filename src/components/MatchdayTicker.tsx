"use client";

import React from "react";
import Link from "next/link";
import { CATEGORIES, CLUBS } from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { ClubCrest } from "@/components/ClubCrest";

export function MatchdayTicker() {
  const { season } = useAppContext();
  const primera = CATEGORIES[0].seasons[season];
  const latestRound = season === "2026" ? 8 : 9;
  const matches = primera.fixtures.filter((m) => m.round === latestRound);

  return (
    <div className="w-full bg-[#060E1B] border-b border-white/10 text-white overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-stretch divide-x divide-white/10 min-w-max">
        {/* Label cell */}
        <Link
          href="/categorias/primera-masculina?tab=1"
          className="pr-5 py-2.5 flex flex-col justify-center hover:opacity-90 transition-opacity"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5BB4F5]">
            Primera • Fecha {latestRound}
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-wider text-white leading-tight">
            Últimos Resultados
          </span>
        </Link>

        {/* Score cells */}
        {matches.map((m) => {
          const home = CLUBS[m.homeClubId];
          const away = CLUBS[m.awayClubId];
          return (
            <Link
              key={m.id}
              href="/categorias/primera-masculina?tab=1"
              className="px-4 py-2 flex items-center gap-3 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <ClubCrest clubId={m.homeClubId} size={18} />
                <span className="font-display text-sm font-bold tracking-wider text-slate-200">
                  {home?.code}
                </span>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums px-2 py-0.5 bg-white/10 text-white">
                {m.homeScore}–{m.awayScore}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm font-bold tracking-wider text-slate-200">
                  {away?.code}
                </span>
                <ClubCrest clubId={m.awayClubId} size={18} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
