"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ChevronRight, FileText, Trophy } from "lucide-react";
import { CATEGORIES, CLUBS, CLUB_LIST, CUPS, type FormResult } from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { ClubCrest } from "@/components/ClubCrest";
import {
  MatchDetailModal,
  type MatchDetailData,
} from "@/components/MatchDetailModal";

const FORM_STYLES: Record<FormResult, string> = {
  G: "bg-emerald-500 text-white",
  E: "bg-slate-400 text-white",
  P: "bg-rose-500 text-white",
};

export function HeroAndCarousel() {
  const { season } = useAppContext();
  const [scoreTab, setScoreTab] = useState<"ultima" | "proxima">("ultima");
  const [tableCatIdx, setTableCatIdx] = useState(0);
  const [selectedMatch, setSelectedMatch] = useState<MatchDetailData | null>(null);

  const primera = CATEGORIES[0].seasons[season];
  const latestRound = season === "2026" ? 8 : 9;
  const nextRound = 9;

  const latestMatches = primera.clausuraFixtures.filter(
    (m) => m.round === latestRound
  );
  const nextMatches = primera.clausuraFixtures.filter(
    (m) => m.round === nextRound
  );
  const visibleMatches =
    scoreTab === "proxima" && season === "2026" ? nextMatches : latestMatches;

  const selectedCategory = CATEGORIES[tableCatIdx];
  const selectedCatSeason = selectedCategory.seasons[season];
  const topLeader = primera.clausuraStandings[0];
  const runnerUp = primera.clausuraStandings[1];

  return (
    <div className="w-full">
      {/* 1. ABOVE-THE-FOLD 3-COLUMN BROADCAST BENTO (Premier League + LPF hybrid) */}
      <section className="w-full bg-[#061439] dark:bg-[#050C21] text-white py-6 sm:py-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* LEFT (6 cols): Lead Photo Story Card (LPF style solid caption bar) */}
            <Link
              href="/categorias/primera-masculina"
              className="group lg:col-span-6 rounded-2xl overflow-hidden bg-[#0B2058] border border-white/10 flex flex-col shadow-lg hover:border-[#38BDF8]/50 transition-colors"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#040C24]">
                <Image
                  src="/images/hero-stadium.jpg"
                  alt="Estadio Liga de Fútbol de Villarino"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#081B4B]/90 backdrop-blur-xs text-[11px] font-bold text-[#38BDF8] border border-white/15">
                  Torneo Clausura {season} • Primera División
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3 bg-[#0B2058]">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight group-hover:text-[#38BDF8] transition-colors">
                    {CLUBS[topLeader.clubId]?.shortName} y{" "}
                    {CLUBS[runnerUp.clubId]?.shortName} protagonizan la definición
                    del Clausura {season}
                  </h1>
                  <p className="mt-2.5 text-sm text-blue-100/80 leading-relaxed">
                    Consultá las tablas actualizadas, resultados fecha a fecha,
                    playoffs, goleadores y boletines oficiales de la Asociación
                    de Fútbol de Villarino.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#38BDF8]">
                  <span>Ir a Primera División Masculina</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>

            {/* MIDDLE (3 cols): Stacked Categories & Bulletins Feed (Premier League style) */}
            <div className="lg:col-span-3 rounded-2xl bg-[#0B2058] border border-white/10 p-4 flex flex-col justify-between divide-y divide-white/10">
              {CATEGORIES.map((cat) => {
                const leader = cat.seasons[season].clausuraStandings[0];
                return (
                  <Link
                    key={cat.slug}
                    href={`/categorias/${cat.slug}`}
                    className="group py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#38BDF8]">
                        Torneo {season}
                      </span>
                      <h2 className="font-display text-[15px] font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                        {cat.name}
                      </h2>
                      <span className="block text-[11px] text-blue-200/70 mt-0.5 truncate">
                        Puntero: {CLUBS[leader.clubId]?.shortName} ({leader.pts} pts)
                      </span>
                    </div>
                    <div className="relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border border-white/15">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="80px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>
                );
              })}

              <Link
                href="/cronograma"
                className="group py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-amber-300">
                    Programación Oficial
                  </span>
                  <h2 className="font-display text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                    Cronograma completo de canchas y horarios
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
              </Link>

              <Link
                href="/tribunal-de-sanciones"
                className="group py-3 last:pb-1 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-rose-300">
                    Tribunal de Penas
                  </span>
                  <h2 className="font-display text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                    Boletín Oficial N° 34 — Sanciones vigentes
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-rose-300 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
              </Link>
            </div>

            {/* RIGHT (3 cols): Live Matchday Score Panel (Premier League right widget) */}
            <div className="lg:col-span-3 rounded-2xl bg-[#0B2058] border border-white/10 overflow-hidden flex flex-col">
              {/* Top albiceleste gradient accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#2563EB]" />

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setScoreTab("ultima")}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      scoreTab === "ultima"
                        ? "bg-white text-[#081B4B]"
                        : "text-blue-200 hover:bg-white/10"
                    }`}
                  >
                    Fecha {latestRound}
                  </button>
                  {season === "2026" && (
                    <button
                      type="button"
                      onClick={() => setScoreTab("proxima")}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        scoreTab === "proxima"
                          ? "bg-white text-[#081B4B]"
                          : "text-blue-200 hover:bg-white/10"
                      }`}
                    >
                      Fecha {nextRound}
                    </button>
                  )}
                </div>

                <Link
                  href="/categorias/primera-masculina?tab=1"
                  className="text-[11px] font-bold text-[#38BDF8] hover:text-white flex items-center gap-0.5 transition-colors"
                >
                  Fixture
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-white/10 flex-1 flex flex-col justify-between">
                {visibleMatches.map((m) => {
                  const home = CLUBS[m.homeClubId];
                  const away = CLUBS[m.awayClubId];
                  return (
                    <button
                      key={m.id}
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
                      className="w-full flex-1 flex flex-col justify-center px-3 py-2.5 hover:bg-white/6 transition-colors cursor-pointer text-left"
                    >
                      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5">
                        <div className="flex items-center justify-end gap-1.5 min-w-0">
                          <span className="text-[11px] font-bold text-white truncate">
                            {home?.shortName}
                          </span>
                          <ClubCrest clubId={m.homeClubId} size={20} />
                        </div>

                        <div className="px-2 py-0.5 rounded-md bg-[#061439] border border-white/15 font-display text-xs font-extrabold text-white tabular-nums min-w-[44px] text-center">
                          {m.homeScore !== null && m.awayScore !== null
                            ? `${m.homeScore} - ${m.awayScore}`
                            : m.time}
                        </div>

                        <div className="flex items-center justify-start gap-1.5 min-w-0">
                          <ClubCrest clubId={m.awayClubId} size={20} />
                          <span className="text-[11px] font-bold text-white truncate">
                            {away?.shortName}
                          </span>
                        </div>
                      </div>
                      <p className="text-center text-[10px] font-medium text-blue-200/70 mt-1">
                        {m.status === "Finalizado" ? "Finalizado" : m.date}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MATCH CENTER ON CRISP LIGHT CANVAS (LPF Posiciones + Goleadores + Copas) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT (8 cols): LPF-style Framed Standings Table */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#081B4B] p-1.5 shadow-md">
            {/* Header + Category Tabs */}
            <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-extrabold text-white uppercase tracking-tight">
                  Posiciones — Clausura {season}
                </h2>
              </div>

              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full">
                {CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setTableCatIdx(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      tableCatIdx === idx
                        ? "bg-white text-[#081B4B] shadow-xs"
                        : "text-blue-100 hover:text-white"
                    }`}
                  >
                    {cat.shortName}
                  </button>
                ))}
              </div>
            </div>

            {/* Crisp White Table Inside Navy Frame (exact LPF signature) */}
            <div className="rounded-xl overflow-hidden bg-white dark:bg-[#111827]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px] tabular-nums">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase border-b border-slate-200 dark:border-slate-800">
                      <th className="py-3 px-3 text-center w-11">Pos</th>
                      <th className="py-3 px-3">Club</th>
                      <th className="py-3 px-2 text-center">PJ</th>
                      <th className="py-3 px-2 text-center">PG</th>
                      <th className="py-3 px-2 text-center">PE</th>
                      <th className="py-3 px-2 text-center">PP</th>
                      <th className="py-3 px-2 text-center">DG</th>
                      <th className="py-3 px-3 text-center text-[#081B4B] dark:text-[#38BDF8]">
                        Pts
                      </th>
                      <th className="py-3 px-3 text-center">Forma</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {selectedCatSeason.clausuraStandings.map((row) => {
                      const club = CLUBS[row.clubId];
                      const isTop4 = row.pos <= 4;
                      return (
                        <tr
                          key={row.clubId}
                          className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                            row.pos === 4
                              ? "border-b-2 !border-b-emerald-500/70"
                              : ""
                          }`}
                        >
                          <td
                            className={`py-2.5 px-3 text-center text-xs font-extrabold border-l-[3px] ${
                              isTop4
                                ? "border-l-emerald-500 text-slate-900 dark:text-white"
                                : "border-l-transparent text-slate-500"
                            }`}
                          >
                            {row.pos}
                          </td>
                          <td className="py-2.5 px-3">
                            <Link
                              href={`/clubes/${row.clubId}`}
                              className="flex items-center gap-2.5 group"
                            >
                              <ClubCrest clubId={row.clubId} size={22} />
                              <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E3A8A] dark:group-hover:text-[#38BDF8] transition-colors">
                                {club?.name}
                              </span>
                            </Link>
                          </td>
                          <td className="py-2.5 px-2 text-center text-slate-600 dark:text-slate-300">
                            {row.pj}
                          </td>
                          <td className="py-2.5 px-2 text-center text-slate-600 dark:text-slate-300">
                            {row.pg}
                          </td>
                          <td className="py-2.5 px-2 text-center text-slate-600 dark:text-slate-300">
                            {row.pe}
                          </td>
                          <td className="py-2.5 px-2 text-center text-slate-600 dark:text-slate-300">
                            {row.pp}
                          </td>
                          <td className="py-2.5 px-2 text-center text-xs font-semibold text-slate-600 dark:text-slate-300">
                            {row.dg > 0 ? `+${row.dg}` : row.dg}
                          </td>
                          <td className="py-2.5 px-3 text-center font-display text-base font-extrabold text-[#081B4B] dark:text-[#38BDF8]">
                            {row.pts}
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center justify-center gap-1">
                              {row.form.map((r, i) => (
                                <span
                                  key={i}
                                  className={`w-4 h-4 rounded-xs flex items-center justify-center text-[9px] font-bold ${FORM_STYLES[r]}`}
                                >
                                  {r}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/70 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" />
                  Clasifican a Playoffs (Top 4)
                </span>
                <Link
                  href={`/categorias/${selectedCategory.slug}`}
                  className="font-bold text-[#081B4B] dark:text-[#38BDF8] hover:underline flex items-center gap-0.5"
                >
                  Ver tabla completa
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT (4 cols): Top Scorers + Regional Cups */}
          <div className="lg:col-span-4 space-y-6">
            {/* Goleadores Card */}
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-white uppercase">
                    Goleadores {season}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedCategory.name}
                  </p>
                </div>
                <Link
                  href={`/categorias/${selectedCategory.slug}?tab=4`}
                  className="text-xs font-bold text-[#0E3A8A] dark:text-[#38BDF8] hover:underline flex items-center"
                >
                  Ver todos
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {selectedCatSeason.stats.goleadores.slice(0, 5).map((item) => {
                  const club = CLUBS[item.clubId];
                  return (
                    <li
                      key={`${item.player}-${item.clubId}`}
                      className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-5 text-xs font-extrabold text-slate-400 tabular-nums">
                          {item.pos}
                        </span>
                        <ClubCrest clubId={item.clubId} size={24} />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {item.player}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {club?.shortName}
                          </p>
                        </div>
                      </div>
                      <span className="font-display text-lg font-extrabold text-[#081B4B] dark:text-[#38BDF8] tabular-nums">
                        {item.value}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Copas Regionales Quick Links */}
            <div className="rounded-2xl bg-[#081B4B] text-white p-5 space-y-3 shadow-md">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#38BDF8]" />
                <h2 className="font-display text-base font-extrabold uppercase">
                  Copas Regionales {season}
                </h2>
              </div>
              <p className="text-xs text-blue-100/80 leading-relaxed">
                Seguí la fase de grupos, cruces eliminatorios y estadísticas de
                las copas oficiales.
              </p>
              <div className="grid grid-cols-1 gap-2 pt-1">
                {[CUPS[0], CUPS[2]].map((cup) => (
                  <Link
                    key={cup.slug}
                    href={`/copas/${cup.slug}`}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-bold transition-colors"
                  >
                    <span>{cup.cupFamily}</span>
                    <ChevronRight className="w-4 h-4 text-[#38BDF8]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLUBES AFILIADOS SECTION */}
      <section className="w-full bg-white dark:bg-[#0D1426] border-t border-slate-200 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">
                Clubes de la Liga de Villarino
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Seleccioná una institución para ver su estadio, posiciones y
                últimos partidos.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {CLUB_LIST.map((club) => (
              <Link
                key={club.id}
                href={`/clubes/${club.id}`}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] hover:bg-white dark:hover:bg-[#162033] hover:border-[#0E3A8A]/40 dark:hover:border-[#38BDF8]/40 hover:shadow-sm px-4 py-3.5 flex items-center gap-3 transition-all"
              >
                <ClubCrest clubId={club.id} size={30} />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0E3A8A] dark:group-hover:text-[#38BDF8] truncate transition-colors">
                    {club.shortName}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {club.town}
                  </p>
                </div>
              </Link>
            ))}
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
