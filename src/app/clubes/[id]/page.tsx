"use client";

import React, { Suspense, use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, MapPin, Shield } from "lucide-react";
import {
  CLUBS,
  getClubById,
  getClubSeasonOverview,
  type FormResult,
} from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { ClubCrest } from "@/components/ClubCrest";
import {
  MatchDetailModal,
  type MatchDetailData,
} from "@/components/MatchDetailModal";

const FORM_STYLES: Record<FormResult, string> = {
  G: "bg-emerald-600 text-white",
  E: "bg-slate-400 dark:bg-slate-600 text-white",
  P: "bg-rose-600 text-white",
};

function ClubProfileContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { season } = useAppContext();
  const [selectedMatch, setSelectedMatch] = useState<MatchDetailData | null>(
    null
  );

  const club = getClubById(id);

  if (!club) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-extrabold uppercase">
          Club no encontrado
        </h1>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 bg-[#0A192F] text-white font-display text-sm font-bold uppercase tracking-wider"
        >
          Volver al Inicio
        </Link>
      </div>
    );
  }

  const overview = getClubSeasonOverview(club.id, season);

  return (
    <div className="flex-1 flex flex-col">
      {/* Institutional Club Header Banner */}
      <div className="villarino-banner-bg text-white py-10 sm:py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al Portal
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <ClubCrest clubId={club.id} size={76} />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5BB4F5]">
                <span>Institución Afiliada • {club.code}</span>
                <span className="text-slate-500">•</span>
                <span>Fundado en {club.founded}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[0.01em] leading-[0.95]">
                {club.name}
              </h1>
              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#5BB4F5]" />
                  {club.town}, Partido de Villarino
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#5BB4F5]" />
                  {club.stadium}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 space-y-10 flex-1">
        {/* Standings Across All 3 Categories */}
        <div>
          <div className="flex items-end justify-between mb-4 pb-3 border-b border-[#dde3ec] dark:border-[#1e2a3d]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0C356A] dark:text-[#5BB4F5]">
                Temporada {season} • Torneo Clausura
              </p>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white">
                Rendimiento por Categoría
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {overview.categorySnapshots.map((snap) => (
              <Link
                key={snap.slug}
                href={`/categorias/${snap.slug}`}
                className="group border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] p-5 hover:border-[#0C356A] dark:hover:border-[#5BB4F5] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white group-hover:text-[#0C356A] dark:group-hover:text-[#5BB4F5] transition-colors">
                    {snap.name}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0C356A] dark:group-hover:text-[#5BB4F5]" />
                </div>

                {snap.clausuraRow && (
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#eef1f6] dark:border-[#1a2436] tabular-nums">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400 block">
                        Posición
                      </span>
                      <span className="font-display text-2xl font-extrabold text-[#0b1320] dark:text-white">
                        {snap.clausuraRow.pos}°
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400 block">
                        Puntos
                      </span>
                      <span className="font-display text-2xl font-extrabold text-[#0C356A] dark:text-[#5BB4F5]">
                        {snap.clausuraRow.pts}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400 block">
                        Dif. Gol
                      </span>
                      <span className="font-display text-2xl font-extrabold text-slate-700 dark:text-slate-200">
                        {snap.clausuraRow.dg > 0
                          ? `+${snap.clausuraRow.dg}`
                          : snap.clausuraRow.dg}
                      </span>
                    </div>
                  </div>
                )}

                {snap.clausuraRow && (
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Últimos 5
                    </span>
                    <div className="flex items-center gap-1">
                      {snap.clausuraRow.form.map((r, i) => (
                        <span
                          key={i}
                          className={`w-5 h-5 flex items-center justify-center font-mono text-[10px] font-bold ${FORM_STYLES[r]}`}
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent & Upcoming Matches + Club Scorers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Matches */}
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white pb-3 border-b border-[#dde3ec] dark:border-[#1e2a3d]">
              Partidos en Primera División ({season})
            </h2>

            {overview.upcomingMatch && (
              <div className="border-l-[3px] border-l-[#2B8FD9] border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0C356A] dark:text-[#5BB4F5]">
                    Próximo Compromiso • Fecha {overview.upcomingMatch.round}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {overview.upcomingMatch.date} • {overview.upcomingMatch.time} hs
                  </span>
                </div>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div className="flex items-center justify-end gap-2 text-right">
                    <span className="font-display text-base sm:text-lg font-bold uppercase text-[#0b1320] dark:text-white">
                      {CLUBS[overview.upcomingMatch.homeClubId]?.shortName}
                    </span>
                    <ClubCrest
                      clubId={overview.upcomingMatch.homeClubId}
                      size={28}
                    />
                  </div>
                  <span className="px-3.5 py-1 bg-[#0A192F] text-white font-display text-base font-extrabold tracking-widest">
                    VS
                  </span>
                  <div className="flex items-center justify-start gap-2 text-left">
                    <ClubCrest
                      clubId={overview.upcomingMatch.awayClubId}
                      size={28}
                    />
                    <span className="font-display text-base sm:text-lg font-bold uppercase text-[#0b1320] dark:text-white">
                      {CLUBS[overview.upcomingMatch.awayClubId]?.shortName}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] divide-y divide-[#eef1f6] dark:divide-[#1a2436]">
              {overview.recentMatches.map((m) => (
                <div
                  key={m.id}
                  className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#f7f9fc] dark:hover:bg-[#131c2b] transition-colors"
                >
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 sm:w-32 shrink-0">
                    F{m.round} • {m.date}
                  </span>

                  <div className="flex-1 min-w-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                    <div className="flex items-center justify-end gap-2 text-right min-w-0">
                      <span className="font-display text-sm sm:text-base font-bold uppercase text-[#0b1320] dark:text-white truncate">
                        {CLUBS[m.homeClubId]?.shortName}
                      </span>
                      <ClubCrest clubId={m.homeClubId} size={22} />
                    </div>
                    <span className="px-3 py-1 bg-[#0A192F] text-white font-display text-base font-extrabold tabular-nums">
                      {m.homeScore} — {m.awayScore}
                    </span>
                    <div className="flex items-center justify-start gap-2 text-left min-w-0">
                      <ClubCrest clubId={m.awayClubId} size={22} />
                      <span className="font-display text-sm sm:text-base font-bold uppercase text-[#0b1320] dark:text-white truncate">
                        {CLUBS[m.awayClubId]?.shortName}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMatch({
                        title: `Primera • Fecha ${m.round}`,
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
                    className="inline-flex items-center justify-center gap-1 px-3 py-1.5 border border-[#0C356A] dark:border-[#2B8FD9] text-[#0C356A] dark:text-[#5BB4F5] hover:bg-[#0C356A] hover:text-white font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors shrink-0"
                  >
                    Ficha
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Club Top Scorers */}
          <div className="lg:col-span-4 space-y-5">
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white pb-3 border-b border-[#dde3ec] dark:border-[#1e2a3d]">
              Goleadores del Club
            </h2>

            <div className="border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] divide-y divide-[#eef1f6] dark:divide-[#1a2436]">
              {overview.categorySnapshots[0].scorers.length === 0 ? (
                <p className="p-5 text-sm text-slate-500 dark:text-slate-400">
                  Sin jugadores en el Top 10 de goleadores de Primera en {season}.
                </p>
              ) : (
                overview.categorySnapshots[0].scorers.map((s) => (
                  <div
                    key={s.player}
                    className="px-4 py-3.5 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-sm text-[#0b1320] dark:text-white">
                        {s.player}
                      </p>
                      <p className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                        Primera División • {season}
                      </p>
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[#0C356A] dark:text-[#5BB4F5] tabular-nums">
                      {s.value}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <MatchDetailModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
      />
    </div>
  );
}

export default function ClubPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-16 text-center text-sm text-slate-500">
          Cargando ficha del club...
        </div>
      }
    >
      <ClubProfileContent params={params} />
    </Suspense>
  );
}
