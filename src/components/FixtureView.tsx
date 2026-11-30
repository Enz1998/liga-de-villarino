"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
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
    <div className="w-full space-y-6">
      {/* Crisp Horizontal Matchday Selector Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#dde3ec] dark:border-[#1e2a3d]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mr-2 shrink-0">
            Jornada
          </span>
          {rounds.map((r) => {
            const active = r === selectedRound;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRound(r)}
                className={`px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer border shrink-0 ${
                  active
                    ? "bg-[#0A192F] dark:bg-[#2B8FD9] text-white border-[#0A192F] dark:border-[#2B8FD9]"
                    : "bg-white dark:bg-[#0f1622] text-slate-600 dark:text-slate-300 border-[#dde3ec] dark:border-[#1e2a3d] hover:border-[#0C356A] dark:hover:border-[#5BB4F5]"
                }`}
              >
                F{r}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0">
          FECHA {selectedRound} • {roundMatches.length} ENCUENTROS
        </span>
      </div>

      {/* Broadcast Match Rows */}
      <div className="border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] divide-y divide-[#eef1f6] dark:divide-[#1a2436]">
        {roundMatches.map((m) => {
          const home = CLUBS[m.homeClubId];
          const away = CLUBS[m.awayClubId];

          return (
            <div
              key={m.id}
              className="px-4 sm:px-6 py-3.5 border-l-2 border-l-transparent hover:border-l-[#2B8FD9] hover:bg-[#f5f7fa] dark:hover:bg-[#131c2b] transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Date, Time & Status */}
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400 lg:w-48 shrink-0">
                  <span
                    className={`px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                      m.status === "Finalizado"
                        ? "bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300"
                        : "bg-[#2B8FD9]/15 text-[#0C356A] dark:text-[#5BB4F5]"
                    }`}
                  >
                    {m.status === "Finalizado" ? "FIN" : "PROG"}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-[#0C356A] dark:text-[#5BB4F5] shrink-0" />
                  <span className="tabular-nums">
                    {m.date} • {m.time}
                  </span>
                </div>

                {/* Teams + Crisp Scoreboard Box */}
                <div className="flex-1 min-w-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
                  <div className="flex items-center justify-end gap-2.5 text-right min-w-0">
                    <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#0b1320] dark:text-white truncate">
                      {home?.shortName}
                    </span>
                    <ClubCrest clubId={m.homeClubId} size={28} />
                  </div>

                  <div className="px-3.5 py-1.5 bg-[#0A192F] dark:bg-[#060E1B] border border-white/10 text-white font-display text-lg font-extrabold tracking-widest min-w-[74px] text-center tabular-nums shrink-0">
                    {m.homeScore !== null && m.awayScore !== null
                      ? `${m.homeScore} — ${m.awayScore}`
                      : "VS"}
                  </div>

                  <div className="flex items-center justify-start gap-2.5 text-left min-w-0">
                    <ClubCrest clubId={m.awayClubId} size={28} />
                    <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#0b1320] dark:text-white truncate">
                      {away?.shortName}
                    </span>
                  </div>
                </div>

                {/* Stadium + Ficha button */}
                <div className="flex items-center justify-between lg:justify-end gap-3 lg:w-64 shrink-0 min-w-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-[#eef1f6] dark:border-[#1a2436]">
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#0C356A] dark:border-[#2B8FD9] text-[#0C356A] dark:text-[#5BB4F5] hover:bg-[#0C356A] hover:text-white dark:hover:bg-[#2B8FD9] dark:hover:text-[#060E1B] font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                  >
                    Ficha
                    <ArrowUpRight className="w-3 h-3" />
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
