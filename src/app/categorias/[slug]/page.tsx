"use client";

import React, { Suspense, use, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Trophy, Calendar, MapPin } from "lucide-react";
import {
  CLUBS,
  getCategoryBySlug,
  type TournamentPhase,
} from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { DiagonalBanner } from "@/components/DiagonalBanner";
import { StandingsTable } from "@/components/StandingsTable";
import { FixtureView } from "@/components/FixtureView";
import { PlayoffsBracket } from "@/components/PlayoffsBracket";
import { StatsView } from "@/components/StatsView";
import { ClubCrest } from "@/components/ClubCrest";

const CATEGORY_TABS = [
  "Posiciones",
  "Fixture",
  "Playoffs",
  "Final del Año",
  "Estadísticas",
];

function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { season } = useAppContext();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [standingsPhase, setStandingsPhase] =
    useState<TournamentPhase>("clausura");
  const [fixturePhase, setFixturePhase] = useState<"clausura" | "apertura">(
    "clausura"
  );

  const category = getCategoryBySlug(slug);
  const tabParam = Number(searchParams.get("tab") ?? "0");
  const activeTab =
    Number.isInteger(tabParam) &&
    tabParam >= 0 &&
    tabParam < CATEGORY_TABS.length
      ? tabParam
      : 0;

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-extrabold uppercase">
          Categoría no encontrada
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          La categoría solicitada no existe en la Liga de Villarino.
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 bg-[#0A192F] text-white font-display text-sm font-bold uppercase tracking-wider"
        >
          Volver al Inicio
        </Link>
      </div>
    );
  }

  const seasonData = category.seasons[season];

  const activeStandings =
    standingsPhase === "apertura"
      ? seasonData.aperturaStandings
      : standingsPhase === "anual"
        ? seasonData.anualStandings
        : seasonData.clausuraStandings;

  const activeFixtures =
    fixturePhase === "apertura"
      ? seasonData.aperturaFixtures
      : seasonData.clausuraFixtures;

  const handleTabChange = (idx: number) => {
    router.replace(`/categorias/${slug}?tab=${idx}`, { scroll: false });
  };

  const leader = seasonData.clausuraStandings[0];
  const topScorer = seasonData.stats.goleadores[0];

  return (
    <div className="flex-1 flex flex-col">
      <DiagonalBanner
        title={category.name}
        subtitle={`Torneo Oficial • Temporada ${season}`}
        tabs={CATEGORY_TABS}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        rightMeta={
          <div className="hidden lg:flex items-stretch divide-x divide-white/12 bg-[#050c17]/75 border border-white/12 backdrop-blur-xs">
            {leader && (
              <Link
                href={`/clubes/${leader.clubId}`}
                className="px-4 py-2.5 flex items-center gap-2.5 hover:bg-white/5 transition-colors"
              >
                <ClubCrest clubId={leader.clubId} size={26} />
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                    Líder Clausura
                  </span>
                  <span className="font-display text-base font-bold uppercase tracking-wide text-white leading-none">
                    {CLUBS[leader.clubId]?.shortName}{" "}
                    <span className="text-[#5BB4F5] ml-1">{leader.pts} pts</span>
                  </span>
                </div>
              </Link>
            )}
            {topScorer && (
              <div className="px-4 py-2.5 flex flex-col justify-center">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                  Goleador {season}
                </span>
                <span className="font-display text-base font-bold uppercase tracking-wide text-white leading-none mt-0.5">
                  {topScorer.player}{" "}
                  <span className="text-[#D4AF37] ml-1">{topScorer.value}G</span>
                </span>
              </div>
            )}
          </div>
        }
      />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {activeTab === 0 && (
          <div className="space-y-5">
            {/* Apertura / Clausura / Tabla Anual Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#dde3ec] dark:border-[#1e2a3d]">
              <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-w-full">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mr-1.5 shrink-0">
                  Torneo
                </span>
                {(
                  [
                    { id: "clausura", label: "Clausura" },
                    { id: "apertura", label: "Apertura" },
                    { id: "anual", label: "Tabla Anual" },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setStandingsPhase(p.id)}
                    className={`whitespace-nowrap shrink-0 px-3 sm:px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                      standingsPhase === p.id
                        ? "bg-[#0A192F] dark:bg-[#2B8FD9] text-white border-[#0A192F] dark:border-[#2B8FD9]"
                        : "bg-white dark:bg-[#0f1622] text-slate-600 dark:text-slate-300 border-[#dde3ec] dark:border-[#1e2a3d] hover:border-[#0C356A]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase">
                {standingsPhase === "anual"
                  ? `Acumulado Temporada ${season}`
                  : `Torneo ${standingsPhase} ${season}`}
              </span>
            </div>

            <StandingsTable
              rows={activeStandings}
              cutoff={seasonData.qualificationCutoff}
            />
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-5">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mr-2">
                Certamen
              </span>
              {(
                [
                  { id: "clausura", label: `Clausura ${season}` },
                  { id: "apertura", label: `Apertura ${season}` },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFixturePhase(p.id)}
                  className={`px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    fixturePhase === p.id
                      ? "bg-[#0A192F] dark:bg-[#2B8FD9] text-white border-[#0A192F] dark:border-[#2B8FD9]"
                      : "bg-white dark:bg-[#0f1622] text-slate-600 dark:text-slate-300 border-[#dde3ec] dark:border-[#1e2a3d] hover:border-[#0C356A]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <FixtureView key={`${fixturePhase}-${season}`} matches={activeFixtures} />
          </div>
        )}

        {activeTab === 2 && <PlayoffsBracket ties={seasonData.playoffs} />}

        {activeTab === 3 && (
          <div className="max-w-3xl mx-auto">
            <div className="border border-[#dde3ec] dark:border-[#1e2a3d] bg-white dark:bg-[#0f1622] overflow-hidden">
              <div className="villarino-banner-bg px-6 py-5 text-white flex items-center justify-between border-b border-white/10">
                <div className="border-l-2 border-[#D4AF37] pl-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5BB4F5]">
                    Campeón Apertura vs Campeón Clausura
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide mt-0.5">
                    Final del Año {season}
                  </h2>
                </div>
                <Trophy className="w-8 h-8 text-[#D4AF37] shrink-0" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-3 items-center gap-4 text-center">
                  <Link
                    href={`/clubes/${seasonData.finalDelAnio.aperturaWinnerId}`}
                    className="group flex flex-col items-center gap-2.5"
                  >
                    <ClubCrest
                      clubId={seasonData.finalDelAnio.aperturaWinnerId}
                      size={62}
                    />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      Campeón Apertura
                    </span>
                    <p className="font-display text-base sm:text-xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white group-hover:text-[#0C356A] dark:group-hover:text-[#5BB4F5] leading-tight transition-colors">
                      {CLUBS[seasonData.finalDelAnio.aperturaWinnerId]?.name}
                    </p>
                  </Link>

                  <div className="flex flex-col items-center">
                    <div className="px-5 py-2.5 bg-[#0A192F] text-white font-display text-3xl sm:text-4xl font-extrabold tracking-widest tabular-nums">
                      {seasonData.finalDelAnio.scoreHome} —{" "}
                      {seasonData.finalDelAnio.scoreAway}
                    </div>
                    {seasonData.finalDelAnio.penalties && (
                      <span className="mt-2 font-mono text-xs font-semibold text-[#0C356A] dark:text-[#5BB4F5]">
                        PENALES ({seasonData.finalDelAnio.penalties})
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/clubes/${seasonData.finalDelAnio.clausuraWinnerId}`}
                    className="group flex flex-col items-center gap-2.5"
                  >
                    <ClubCrest
                      clubId={seasonData.finalDelAnio.clausuraWinnerId}
                      size={62}
                    />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      Campeón Clausura
                    </span>
                    <p className="font-display text-base sm:text-xl font-extrabold uppercase tracking-wide text-[#0b1320] dark:text-white group-hover:text-[#0C356A] dark:group-hover:text-[#5BB4F5] leading-tight transition-colors">
                      {CLUBS[seasonData.finalDelAnio.clausuraWinnerId]?.name}
                    </p>
                  </Link>
                </div>

                <div className="mt-6 pt-5 border-t border-[#eef1f6] dark:border-[#1a2436] flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0C356A] dark:text-[#5BB4F5]" />
                    {seasonData.finalDelAnio.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0C356A] dark:text-[#5BB4F5]" />
                    {seasonData.finalDelAnio.stadium}
                  </span>
                </div>

                <p className="mt-5 text-sm text-center text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl mx-auto">
                  {seasonData.finalDelAnio.summary}
                </p>

                <div className="mt-6 flex justify-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A192F] border border-[#D4AF37]/60 text-white font-mono text-xs font-semibold uppercase tracking-wider">
                    <Trophy className="w-4 h-4 text-[#D4AF37]" />
                    Campeón Anual {season}:{" "}
                    <span className="text-[#D4AF37]">
                      {CLUBS[seasonData.finalDelAnio.championId]?.name}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 4 && (
          <StatsView
            goleadores={seasonData.stats.goleadores}
            vallaMenosVencida={seasonData.stats.vallaMenosVencida}
            tarjetasAmarillas={seasonData.stats.tarjetasAmarillas}
          />
        )}
      </section>
    </div>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-16 text-center text-sm text-slate-500">
          Cargando categoría...
        </div>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}
