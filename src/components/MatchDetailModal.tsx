"use client";

import React, { useEffect } from "react";
import { X, MapPin, Calendar, Shield, CircleDot } from "lucide-react";
import { CLUBS, type MatchEvent } from "@/data/leagueData";
import { ClubCrest } from "@/components/ClubCrest";

export interface MatchDetailData {
  title: string;
  date: string;
  time?: string;
  stadium: string;
  referee: string;
  homeClubId: string;
  awayClubId: string;
  homeScore: number | null;
  awayScore: number | null;
  penalties?: string;
  status: string;
  events: MatchEvent[];
}

interface MatchDetailModalProps {
  match: MatchDetailData | null;
  onClose: () => void;
}

export function MatchDetailModal({ match, onClose }: MatchDetailModalProps) {
  useEffect(() => {
    if (!match) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [match, onClose]);

  if (!match) return null;

  const home = CLUBS[match.homeClubId];
  const away = CLUBS[match.awayClubId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ficha del partido ${home?.shortName ?? ""} vs ${away?.shortName ?? ""}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050A14]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#0f1622] border border-[#dde3ec] dark:border-[#243248] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#0A192F] text-white px-5 py-4 flex items-center justify-between border-b border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5BB4F5]">
              {match.title} • {match.status}
            </p>
            <p className="font-mono text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {match.date}
              {match.time ? ` — ${match.time} hs` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha del partido"
            className="p-1.5 border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scoreboard */}
        <div className="p-6 bg-[#f7f8fa] dark:bg-[#0b111c] border-b border-[#dde3ec] dark:border-[#1e2a3d]">
          <div className="grid grid-cols-3 items-center gap-3 text-center">
            <div className="flex flex-col items-center gap-2">
              <ClubCrest clubId={match.homeClubId} size={46} />
              <span className="font-display text-base sm:text-lg font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white leading-tight">
                {home?.shortName}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="px-4 py-2 bg-[#0A192F] text-white font-display text-3xl sm:text-4xl font-extrabold tracking-widest tabular-nums">
                {match.homeScore !== null && match.awayScore !== null
                  ? `${match.homeScore} — ${match.awayScore}`
                  : "VS"}
              </div>
              {match.penalties && (
                <span className="mt-1.5 font-mono text-[11px] font-semibold text-[#0C356A] dark:text-[#5BB4F5]">
                  PENALES ({match.penalties})
                </span>
              )}
            </div>

            <div className="flex flex-col items-center gap-2">
              <ClubCrest clubId={match.awayClubId} size={46} />
              <span className="font-display text-base sm:text-lg font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white leading-tight">
                {away?.shortName}
              </span>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#dde3ec] dark:border-[#1e2a3d] flex flex-wrap items-center justify-center gap-5 text-xs text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0C356A] dark:text-[#5BB4F5]" />
              {match.stadium}
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#0C356A] dark:text-[#5BB4F5]" />
              Árbitro: {match.referee}
            </span>
          </div>
        </div>

        {/* Match Events */}
        <div className="p-5 max-h-72 overflow-y-auto">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-3">
            Planilla de Incidencias
          </h4>

          {match.events.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">
              Encuentro programado. Las incidencias se publicarán al finalizar el partido.
            </p>
          ) : (
            <ul className="divide-y divide-[#eef1f6] dark:divide-[#1a2436] border border-[#eef1f6] dark:border-[#1a2436]">
              {match.events.map((ev, i) => (
                <li
                  key={`${ev.minute}-${ev.player}-${i}`}
                  className={`flex items-center justify-between text-sm px-3.5 py-2.5 bg-white dark:bg-[#0f1622] ${
                    ev.team === "away" ? "flex-row-reverse text-right" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#0C356A] dark:text-[#5BB4F5] w-8 tabular-nums">
                      {ev.minute}&apos;
                    </span>
                    {ev.type === "goal" && (
                      <CircleDot className="w-4 h-4 text-emerald-500 shrink-0" />
                    )}
                    {ev.type === "yellow" && (
                      <span className="w-2.5 h-3.5 bg-amber-400 inline-block shrink-0" />
                    )}
                    {ev.type === "red" && (
                      <span className="w-2.5 h-3.5 bg-rose-600 inline-block shrink-0" />
                    )}
                    <span className="font-semibold text-[#0b1320] dark:text-white">
                      {ev.player}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                    {ev.team === "home" ? home?.code : away?.code}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
