"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { CATEGORIES, CLUBS, CLUB_LIST } from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { MatchdayTicker } from "@/components/MatchdayTicker";
import { ClubCrest } from "@/components/ClubCrest";

export function HeroAndCarousel() {
  const { season } = useAppContext();
  const carouselRef = useRef<HTMLDivElement>(null);

  const primera = CATEGORIES[0].seasons[season];
  const featuredMatch =
    primera.clausuraFixtures.find((m) => m.status === "Programado") ??
    primera.clausuraFixtures[primera.clausuraFixtures.length - 1];

  const scrollCategories = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const width = carouselRef.current.clientWidth;
    carouselRef.current.scrollBy({
      left: direction === "left" ? -width * 0.85 : width * 0.85,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full">
      {/* Live / Latest Matchday Results Strip */}
      <MatchdayTicker />

      {/* Editorial Broadcast Hero */}
      <section className="relative w-full h-[84svh] min-h-[560px] bg-[#050C18] overflow-hidden flex items-end pb-14 sm:pb-20">
        <Image
          src="/images/hero-stadium.jpg"
          alt="Estadio Liga de Fútbol de Villarino"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Disciplined editorial scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040B16]/94 via-[#040B16]/55 to-[#040B16]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040B16] via-transparent to-[#040B16]/35" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          {/* Left Editorial Masthead */}
          <div className="max-w-2xl border-l-[3px] border-[#2B8FD9] pl-5 sm:pl-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#5BB4F5] mb-3">
              Asociación de Fútbol de Villarino • Temporada {season}
            </p>
            <h1 className="font-display text-6xl sm:text-8xl lg:text-[96px] font-extrabold text-white uppercase tracking-[-0.01em] leading-[0.88]">
              Liga de Fútbol
              <span className="block text-slate-200">de Villarino</span>
            </h1>
            <p className="mt-5 text-sm sm:text-[15px] text-slate-300 max-w-md leading-relaxed">
              Competencias oficiales, tablas de posiciones, programación semanal
              y boletines del Honorable Tribunal de Penas.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/categorias/primera-masculina"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-[#071324] font-display text-base font-extrabold uppercase tracking-[0.08em] transition-colors"
              >
                Primera División
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cronograma"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#071324]/70 hover:bg-[#071324]/90 text-white border border-white/25 font-display text-base font-bold uppercase tracking-[0.08em] backdrop-blur-xs transition-colors"
              >
                Cronograma Oficial
              </Link>
            </div>
          </div>

          {/* Right Featured Match Broadcast Card (desktop) + Scroll Cue */}
          <div className="flex flex-col items-end gap-5">
            {featuredMatch && (
              <Link
                href="/categorias/primera-masculina?tab=1"
                className="hidden lg:block w-[330px] bg-[#071324]/90 hover:bg-[#091a31]/95 backdrop-blur-md border border-white/15 border-t-2 border-t-[#2B8FD9] p-4 transition-colors group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5BB4F5]">
                    {featuredMatch.status === "Programado"
                      ? `Próxima Fecha • F${featuredMatch.round}`
                      : `Cierre Clausura • F${featuredMatch.round}`}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-2">
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <ClubCrest clubId={featuredMatch.homeClubId} size={32} />
                    <span className="font-display text-sm font-bold uppercase tracking-wider text-white leading-tight">
                      {CLUBS[featuredMatch.homeClubId]?.shortName}
                    </span>
                  </div>

                  <div className="px-2.5 py-1 bg-white/10 font-display text-lg font-extrabold tracking-widest text-white tabular-nums">
                    {featuredMatch.homeScore !== null &&
                    featuredMatch.awayScore !== null
                      ? `${featuredMatch.homeScore}–${featuredMatch.awayScore}`
                      : "VS"}
                  </div>

                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <ClubCrest clubId={featuredMatch.awayClubId} size={32} />
                    <span className="font-display text-sm font-bold uppercase tracking-wider text-white leading-tight">
                      {CLUBS[featuredMatch.awayClubId]?.shortName}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-slate-300">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#5BB4F5]" />
                    {featuredMatch.date} • {featuredMatch.time}
                  </span>
                  <span className="flex items-center gap-1 truncate max-w-[140px]">
                    <MapPin className="w-3 h-3 text-[#5BB4F5] shrink-0" />
                    <span className="truncate">{CLUBS[featuredMatch.homeClubId]?.town}</span>
                  </span>
                </div>
              </Link>
            )}

            <a
              href="#categorias"
              className="hidden md:inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300 hover:text-white transition-colors"
            >
              <span>Explorar Categorías</span>
              <ArrowDown className="w-4 h-4 text-[#5BB4F5]" />
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Full-Height Category Showcase */}
      <section
        id="categorias"
        className="relative w-full h-[80svh] sm:h-[88svh] min-h-[540px] bg-[#050C18] overflow-hidden border-t border-white/10"
      >
        <button
          type="button"
          onClick={() => scrollCategories("left")}
          aria-label="Categoría anterior"
          className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#071324]/90 text-white flex items-center justify-center border border-white/20 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollCategories("right")}
          aria-label="Siguiente categoría"
          className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#071324]/90 text-white flex items-center justify-center border border-white/20 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={carouselRef}
          className="w-full h-full flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-hidden snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((category, idx) => {
            const seasonData = category.seasons[season];
            const leader = seasonData.standings[0];
            const leaderClub = CLUBS[leader.clubId];
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={category.slug}
                href={`/categorias/${category.slug}`}
                className="group relative min-w-full md:min-w-0 h-full snap-center overflow-hidden border-r border-white/12 last:border-r-0 flex flex-col justify-between p-6 sm:p-8 lg:p-10"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Deep bottom-heavy editorial scrim for effortless legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040B16]/96 via-[#040B16]/45 to-[#040B16]/55 group-hover:via-[#040B16]/30 transition-colors duration-500" />

                {/* Top Index Row */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#5BB4F5]">
                    {indexLabel} / TORNEO {season}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                {/* Bottom Editorial Info + Live Leader (vertically aligned across columns) */}
                <div className="relative z-10 space-y-5">
                  <div className="space-y-2.5">
                    <div className="w-8 h-[2px] bg-[#2B8FD9] group-hover:w-14 transition-all duration-300" />
                    <h2 className="font-display text-4xl lg:text-[52px] font-extrabold text-white uppercase tracking-[0.01em] leading-[0.92] min-h-[76px] lg:min-h-[96px] flex items-end">
                      {category.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-xs leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  {/* Live Leader Micro-Bar */}
                  <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ClubCrest clubId={leader.clubId} size={26} />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                          Puntero Clausura
                        </p>
                        <p className="font-display text-lg font-bold uppercase tracking-wide text-white truncate leading-tight">
                          {leaderClub?.shortName}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-display text-3xl font-extrabold text-[#5BB4F5] tabular-nums leading-none">
                        {leader.pts}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                        PTS
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Institutional Affiliated Clubs Bar */}
      <section className="w-full bg-white dark:bg-[#0c121e] border-t border-[#dce2ec] dark:border-[#1d293c] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-4 border-b border-[#dce2ec] dark:border-[#1d293c]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0C356A] dark:text-[#5BB4F5]">
                Partido de Villarino • Provincia de Buenos Aires
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white mt-0.5 leading-none">
                Clubes Afiliados
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              10 Instituciones • Tocá un club para ver su ficha
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-[#dce2ec] dark:bg-[#1d293c] border border-[#dce2ec] dark:border-[#1d293c]">
            {CLUB_LIST.map((club) => (
              <Link
                key={club.id}
                href={`/clubes/${club.id}`}
                className="group bg-white dark:bg-[#0e1522] px-4 py-4 flex items-center gap-3 hover:bg-[#f5f7fa] dark:hover:bg-[#141e30] transition-colors"
              >
                <ClubCrest clubId={club.id} size={30} />
                <div className="min-w-0">
                  <p className="font-display text-base font-bold uppercase tracking-wide text-[#0b1320] dark:text-white group-hover:text-[#0C356A] dark:group-hover:text-[#5BB4F5] truncate transition-colors leading-tight">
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
    </div>
  );
}
