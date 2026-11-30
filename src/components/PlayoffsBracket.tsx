"use client";

import React, { useState } from "react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { CLUBS, type PlayoffTie } from "@/data/leagueData";
import { ClubCrest } from "@/components/ClubCrest";
import {
  MatchDetailModal,
  type MatchDetailData,
} from "@/components/MatchDetailModal";

interface PlayoffsBracketProps {
  ties: PlayoffTie[];
}

function BracketBox({
  tie,
  onSelect,
  highlight = false,
}: {
  tie: PlayoffTie;
  onSelect: () => void;
  highlight?: boolean;
}) {
  const home = CLUBS[tie.homeClubId];
  const away = CLUBS[tie.awayClubId];
  const homeAgg = tie.leg1Home + (tie.leg2Home ?? 0);
  const awayAgg = tie.leg1Away + (tie.leg2Away ?? 0);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left bg-[#0A192F] dark:bg-[#0D1A2E] text-white transition-all cursor-pointer border ${
        highlight
          ? "border-[#D4AF37]/70 shadow-lg"
          : "border-[#1e3354] hover:border-[#2B8FD9]"
      }`}
    >
      {/* Home Row */}
      <div
        className={`flex items-center justify-between px-3 py-2 border-b border-white/10 ${
          tie.winnerId === tie.homeClubId
            ? "border-l-2 border-l-[#2B8FD9] bg-white/6"
            : "opacity-65"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ClubCrest clubId={tie.homeClubId} size={20} />
          <span className="font-display text-sm font-bold tracking-wider truncate">
            {home?.code}
          </span>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums px-1.5 py-0.5 bg-black/35">
          {homeAgg}
        </span>
      </div>

      {/* Away Row */}
      <div
        className={`flex items-center justify-between px-3 py-2 ${
          tie.winnerId === tie.awayClubId
            ? "border-l-2 border-l-[#2B8FD9] bg-white/6"
            : "opacity-65"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ClubCrest clubId={tie.awayClubId} size={20} />
          <span className="font-display text-sm font-bold tracking-wider truncate">
            {away?.code}
          </span>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums px-1.5 py-0.5 bg-black/35">
          {awayAgg}
        </span>
      </div>

      {tie.penalties && (
        <div className="bg-[#060E1B] font-mono text-[10px] text-center text-[#5BB4F5] py-1 border-t border-white/10">
          PEN. ({tie.penalties})
        </div>
      )}
    </button>
  );
}

export function PlayoffsBracket({ ties }: PlayoffsBracketProps) {
  const [selectedMatch, setSelectedMatch] = useState<MatchDetailData | null>(null);
  const [mobileRound, setMobileRound] = useState<
    "Cuartos de Final" | "Semifinales" | "Final"
  >("Cuartos de Final");

  const leftQF = ties.filter(
    (t) => t.round === "Cuartos de Final" && t.side === "left"
  );
  const rightQF = ties.filter(
    (t) => t.round === "Cuartos de Final" && t.side === "right"
  );
  const leftSF = ties.find(
    (t) => t.round === "Semifinales" && t.side === "left"
  );
  const rightSF = ties.find(
    (t) => t.round === "Semifinales" && t.side === "right"
  );
  const finalTie = ties.find((t) => t.round === "Final");

  const openTie = (tie: PlayoffTie) => {
    setSelectedMatch({
      title: `Playoffs — ${tie.round}`,
      date: tie.date,
      stadium: tie.stadium,
      referee: tie.referee,
      homeClubId: tie.homeClubId,
      awayClubId: tie.awayClubId,
      homeScore: tie.leg1Home + (tie.leg2Home ?? 0),
      awayScore: tie.leg1Away + (tie.leg2Away ?? 0),
      penalties: tie.penalties,
      status: "Serie Finalizada",
      events: tie.events,
    });
  };

  const rounds: ("Cuartos de Final" | "Semifinales" | "Final")[] = [
    "Cuartos de Final",
    "Semifinales",
    "Final",
  ];

  return (
    <div className="space-y-10">
      {/* Mobile-First Round Switcher (< md) */}
      <div className="md:hidden space-y-4">
        <div className="grid grid-cols-3 gap-1 bg-[#e9edf3] dark:bg-[#0c121e] p-1 border border-[#dde3ec] dark:border-[#1e2a3d]">
          {rounds.map((r) => {
            const shortLabel =
              r === "Cuartos de Final"
                ? "Cuartos"
                : r === "Semifinales"
                  ? "Semis"
                  : "Final";
            return (
              <button
                key={r}
                type="button"
                onClick={() => setMobileRound(r)}
                className={`py-2 font-display text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  mobileRound === r
                    ? "bg-[#0A192F] dark:bg-[#2B8FD9] text-white"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          {ties
            .filter((t) => t.round === mobileRound)
            .map((tie) => (
              <BracketBox
                key={tie.id}
                tie={tie}
                highlight={tie.round === "Final"}
                onSelect={() => openTie(tie)}
              />
            ))}
        </div>
      </div>

      {/* Desktop Architectural Knockout Bracket Canvas (md+) */}
      <div className="hidden md:block villarino-bracket-canvas border border-[#dde3ec] dark:border-[#1e2a3d] p-6 sm:p-8 overflow-x-auto">
        <div className="min-w-[840px] grid grid-cols-5 gap-6 items-center relative">
          {/* Left Quarterfinals */}
          <div className="space-y-6">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-center text-slate-500 dark:text-slate-400">
              Cuartos de Final
            </p>
            <div className="space-y-8">
              {leftQF.map((tie) => (
                <div key={tie.id} className="relative">
                  <BracketBox tie={tie} onSelect={() => openTie(tie)} />
                  <div className="hidden md:block absolute top-1/2 -right-6 w-6 h-px bg-[#94a3b8]/60 dark:bg-slate-600" />
                </div>
              ))}
            </div>
          </div>

          {/* Left Semifinal */}
          <div className="space-y-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-center text-slate-500 dark:text-slate-400">
              Semifinal 1
            </p>
            {leftSF && (
              <div className="relative">
                <div className="hidden md:block absolute top-1/2 -left-6 w-6 h-px bg-[#94a3b8]/60 dark:bg-slate-600" />
                <BracketBox tie={leftSF} onSelect={() => openTie(leftSF)} />
                <div className="hidden md:block absolute top-1/2 -right-6 w-6 h-px bg-[#94a3b8]/60 dark:bg-slate-600" />
              </div>
            )}
          </div>

          {/* Center Final */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-11 h-11 bg-[#0A192F] border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37]">
              <Trophy className="w-5 h-5" />
            </div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0C356A] dark:text-[#5BB4F5]">
              Gran Final
            </p>
            {finalTie && (
              <BracketBox
                tie={finalTie}
                highlight
                onSelect={() => openTie(finalTie)}
              />
            )}
            {finalTie && (
              <div className="text-center pt-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                  Campeón
                </span>
                <span className="font-display text-lg font-extrabold uppercase text-[#0b1320] dark:text-white tracking-wide">
                  {CLUBS[finalTie.winnerId]?.shortName}
                </span>
              </div>
            )}
          </div>

          {/* Right Semifinal */}
          <div className="space-y-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-center text-slate-500 dark:text-slate-400">
              Semifinal 2
            </p>
            {rightSF && (
              <div className="relative">
                <div className="hidden md:block absolute top-1/2 -left-6 w-6 h-px bg-[#94a3b8]/60 dark:bg-slate-600" />
                <BracketBox tie={rightSF} onSelect={() => openTie(rightSF)} />
                <div className="hidden md:block absolute top-1/2 -right-6 w-6 h-px bg-[#94a3b8]/60 dark:bg-slate-600" />
              </div>
            )}
          </div>

          {/* Right Quarterfinals */}
          <div className="space-y-6">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-center text-slate-500 dark:text-slate-400">
              Cuartos de Final
            </p>
            <div className="space-y-8">
              {rightQF.map((tie) => (
                <div key={tie.id} className="relative">
                  <div className="hidden md:block absolute top-1/2 -left-6 w-6 h-px bg-[#94a3b8]/60 dark:bg-slate-600" />
                  <BracketBox tie={tie} onSelect={() => openTie(tie)} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Round-by-Round Match Tables Below */}
      <div className="space-y-7">
        {rounds.map((roundName) => {
          const roundTies = ties.filter((t) => t.round === roundName);
          return (
            <div key={roundName} className="space-y-2.5">
              <h3 className="font-display text-lg font-extrabold uppercase tracking-wider text-[#0C356A] dark:text-[#5BB4F5]">
                {roundName}
              </h3>
              <div className="border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] divide-y divide-[#eef1f6] dark:divide-[#1a2436]">
                {roundTies.map((tie) => {
                  const home = CLUBS[tie.homeClubId];
                  const away = CLUBS[tie.awayClubId];
                  const aggH = tie.leg1Home + (tie.leg2Home ?? 0);
                  const aggA = tie.leg1Away + (tie.leg2Away ?? 0);

                  return (
                    <div
                      key={tie.id}
                      className="px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#f7f9fc] dark:hover:bg-[#131c2b] transition-colors"
                    >
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 sm:w-28 tabular-nums">
                        {tie.date}
                      </span>

                      <div className="flex-1 min-w-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                        <div className="flex items-center justify-end gap-2 text-right min-w-0">
                          <span className="font-display text-base font-bold uppercase tracking-wide text-[#0b1320] dark:text-white truncate">
                            {home?.shortName}
                          </span>
                          <ClubCrest clubId={tie.homeClubId} size={24} />
                        </div>

                        <div className="flex flex-col items-center shrink-0">
                          <span className="px-3 py-1 bg-[#0A192F] text-white font-display text-base font-extrabold tracking-widest tabular-nums">
                            {aggH} — {aggA}
                          </span>
                          {tie.penalties && (
                            <span className="font-mono text-[10px] font-semibold text-[#0C356A] dark:text-[#5BB4F5] mt-0.5">
                              PEN. ({tie.penalties})
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-start gap-2 text-left min-w-0">
                          <ClubCrest clubId={tie.awayClubId} size={24} />
                          <span className="font-display text-base font-bold uppercase tracking-wide text-[#0b1320] dark:text-white truncate">
                            {away?.shortName}
                          </span>
                        </div>
                      </div>

                      <div className="flex justify-end sm:w-24">
                        <button
                          type="button"
                          onClick={() => openTie(tie)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#0C356A] dark:border-[#2B8FD9] text-[#0C356A] dark:text-[#5BB4F5] hover:bg-[#0C356A] hover:text-white dark:hover:bg-[#2B8FD9] dark:hover:text-[#060E1B] font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                        >
                          Ficha
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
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
