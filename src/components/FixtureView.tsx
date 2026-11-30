"use client";

import React, { useMemo, useState } from "react";
import { Calendar, ChevronRight, MapPin } from "lucide-react";
import { CLUBS, type Match } from "@/data/leagueData";
import { ClubCrest } from "@/components/ClubCrest";
import {
  MatchDetailModal,
  type MatchDetailData,
} from "@/components/MatchDetailModal";

interface FixtureViewProps {
  matches: Match[];
}

export function FixtureView({ matches }: FixtureViewProps) {
  const rounds = useMemo(
    () => Array.from(new Set(matches.map((m) => m.round))).sort((a, b) => a - b),
    [matches]
  );

  const [selectedRound, setSelectedRound] = useState<number>(rounds[0] ?? 1);
  const [selectedMatch, setSelectedMatch] = useState<MatchDetailData | null>(null);

  const roundMatches = useMemo(
    () => matches.filter((m) => m.round === selectedRound),
    [matches, selectedRound]
  );

  return (
    <div className="w-full space-y-5">
      {/* Pill Matchday Selector (Premier League / LPF style) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {rounds.map((r) => {
            const active = r === selectedRound;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRound(r)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer shrink-0 border ${
                  active
                    ? "bg-[#081B4B] dark:bg-[#0284C7] text-white border-[#081B4B] dark:border-[#0284C7]"
                    : "bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#081B4B]"
                }`}
              >
                Fecha {r}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
          {roundMatches.length} partidos
        </span>
      </div>

      {/* Clean White Matchday List */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-xs">
        {roundMatches.map((m) => {
          const home = CLUBS[m.homeClubId];
          const away = CLUBS[m.awayClubId];

          return (
            <div
              key={m.id}
              className="px-4 sm:px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Date, Time & Status */}
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 lg:w-48 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      m.status === "Finalizado"
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        : "bg-sky-50 dark:bg-sky-950/60 text-[#0E3A8A] dark:text-[#38BDF8]"
                    }`}
                  >
                    {m.status === "Finalizado" ? "Final" : "Prog."}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="tabular-nums font-medium">
                    {m.date} • {m.time}
                  </span>
                </div>

                {/* Teams + Score */}
                <div className="flex-1 min-w-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
                  <div className="flex items-center justify-end gap-2.5 text-right min-w-0">
                    <span className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                      {home?.shortName}
                    </span>
                    <ClubCrest clubId={m.homeClubId} size={28} />
                  </div>

                  <div className="px-3.5 py-1.5 rounded-lg bg-[#081B4B] text-white font-display text-base font-extrabold min-w-[70px] text-center tabular-nums shrink-0">
                    {m.homeScore !== null && m.awayScore !== null
                      ? `${m.homeScore} - ${m.awayScore}`
                      : "VS"}
                  </div>

                  <div className="flex items-center justify-start gap-2.5 text-left min-w-0">
                    <ClubCrest clubId={m.awayClubId} size={28} />
                    <span className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                      {away?.shortName}
                    </span>
                  </div>
                </div>

                {/* Stadium + Ver detalle */}
                <div className="flex items-center justify-between lg:justify-end gap-3 lg:w-64 shrink-0 min-w-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 dark:border-slate-800">
                  <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 min-w-0 truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{m.stadium}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMatch({
                        title: `Fecha ${m.round}`,
                        date: m.date,
                        time: m.time,
                        stadium: m.stadium,
                        referee: m.referee,
                        homeClubId: m.homeClubId,
                        awayClubId: m.awayClubId,
                        homeScore: m.homeScore,
                        awayScore: m.awayScore,
                        status: m.status,
                        events: m.events,
                      })
                    }
                    className="inline-flex items-center gap-0.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#081B4B] dark:bg-slate-800 dark:hover:bg-[#0284C7] text-slate-700 hover:text-white dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    Detalle
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <MatchDetailModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
      />
    </div>
  );
}
