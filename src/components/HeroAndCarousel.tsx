"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES, CLUBS, CLUB_LIST } from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { ClubCrest } from "@/components/ClubCrest";

export function HeroAndCarousel() {
  const { season } = useAppContext();
  const carouselRef = useRef<HTMLDivElement>(null);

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
      {/* 1. PURE FULL-VIEWPORT STADIUM HERO (Liga CUBB soul, LPF typography, zero AI clutter) */}
      <section className="relative w-full h-[86svh] min-h-[540px] bg-[#061439] overflow-hidden flex items-center justify-center">
        <Image
          src="/images/hero-stadium.jpg"
          alt="Estadio Liga de Fútbol de Villarino"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Natural photographic vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#061439]/60 via-[#061439]/30 to-[#061439]/80" />

        {/* Clean Institutional Centerpiece */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
            Asociación de Fútbol de Villarino • Temporada {season}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-[1.02] drop-shadow-md">
            Liga de Fútbol de Villarino
          </h1>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/categorias/primera-masculina"
              className="px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-[#081B4B] text-sm font-bold transition-colors shadow-md"
            >
              Ver Posiciones y Fixture
            </Link>
            <Link
              href="/cronograma"
              className="px-6 py-3 rounded-full bg-[#081B4B]/75 hover:bg-[#081B4B] text-white border border-white/25 text-sm font-bold transition-colors"
            >
              Cronograma de Fecha
            </Link>
          </div>
        </div>

        {/* Simple Scroll Indicator */}
        <a
          href="#categorias"
          aria-label="Ver categorías"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/80 hover:text-white transition-colors"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
            Categorías
          </span>
          <ChevronDown className="w-6 h-6" />
        </a>
      </section>

      {/* 2. FULL-HEIGHT 3-COLUMN CATEGORY SHOWCASE (Pure photography, zero numbered portfolio clichés) */}
      <section
        id="categorias"
        className="relative w-full h-[80svh] sm:h-[88svh] min-h-[520px] bg-[#061439] overflow-hidden"
      >
        <button
          type="button"
          onClick={() => scrollCategories("left")}
          aria-label="Categoría anterior"
          className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#081B4B]/85 text-white flex items-center justify-center border border-white/20 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollCategories("right")}
          aria-label="Siguiente categoría"
          className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#081B4B]/85 text-white flex items-center justify-center border border-white/20 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={carouselRef}
          className="w-full h-full flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-hidden snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((category) => {
            const seasonData = category.seasons[season];
            const leader = seasonData.clausuraStandings[0];
            const leaderClub = CLUBS[leader.clubId];

            return (
              <Link
                key={category.slug}
                href={`/categorias/${category.slug}`}
                className="group relative min-w-full md:min-w-0 h-full snap-center overflow-hidden border-r border-white/15 last:border-r-0 flex flex-col justify-end p-7 sm:p-9 lg:p-10"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Clean bottom photographic scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061439]/95 via-[#061439]/35 to-transparent group-hover:via-[#061439]/20 transition-colors duration-500" />

                <div className="relative z-10 space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-1.5">
                      Torneo Oficial {season}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight min-h-[64px] lg:min-h-[82px] flex items-end">
                      {category.name}
                    </h2>
                  </div>

                  {/* Subtle live standings leader strip */}
                  <div className="pt-4 border-t border-white/20 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ClubCrest clubId={leader.clubId} size={24} />
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/80">
                          Puntero Clausura
                        </p>
                        <p className="text-sm font-bold text-white truncate">
                          {leaderClub?.shortName}
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-xl font-extrabold text-[#38BDF8] tabular-nums shrink-0">
                      {leader.pts} pts
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. CLUBES AFILIADOS (Clean white institutional strip) */}
      <section className="w-full bg-white dark:bg-[#0D1426] border-t border-slate-200 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Clubes de la Liga de Villarino
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Seleccioná un club para ver su estadio, posiciones y últimos
              partidos.
            </p>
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
    </div>
  );
}
