"use client";

import React, { Suspense, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getCupBySlug } from "@/data/leagueData";
import { useAppContext } from "@/components/ThemeProvider";
import { DiagonalBanner } from "@/components/DiagonalBanner";
import { StandingsTable } from "@/components/StandingsTable";
import { FixtureView } from "@/components/FixtureView";
import { PlayoffsBracket } from "@/components/PlayoffsBracket";
import { StatsView } from "@/components/StatsView";

const CUP_TABS = ["Fase de Grupos", "Fixture", "Playoffs", "Estadísticas"];

function CupContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { season } = useAppContext();
  const router = useRouter();
  const searchParams = useSearchParams();
  const cup = getCupBySlug(slug);

  const tabParam = Number(searchParams.get("tab") ?? "0");
  const activeTab =
    Number.isInteger(tabParam) && tabParam >= 0 && tabParam < CUP_TABS.length
      ? tabParam
      : 0;

  if (!cup) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-extrabold uppercase">
          Copa no encontrada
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

  const cupSeason = cup.seasons[season];

  const handleTabChange = (idx: number) => {
    router.replace(`/copas/${slug}?tab=${idx}`, { scroll: false });
  };

  return (
    <div className="flex-1 flex flex-col">
      <DiagonalBanner
        title={`${cup.baseTitle} ${season}`}
        subtitle={`${cup.cupFamily} • Temporada ${season}`}
        tabs={CUP_TABS}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {activeTab === 0 && (
          <div className="space-y-8">
            {cupSeason.groups.map((group) => (
              <StandingsTable
                key={group.name}
                title={group.name}
                rows={group.standings}
                cutoff={2}
              />
            ))}
          </div>
        )}

        {activeTab === 1 && (
          <FixtureView key={season} matches={cupSeason.fixtures} />
        )}

        {activeTab === 2 && <PlayoffsBracket ties={cupSeason.playoffs} />}

        {activeTab === 3 && (
          <StatsView
            goleadores={cupSeason.stats.goleadores}
            vallaMenosVencida={cupSeason.stats.vallaMenosVencida}
          />
        )}
      </section>
    </div>
  );
}

export default function CupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-16 text-center text-sm text-slate-500">
          Cargando copa...
        </div>
      }
    >
      <CupContent params={params} />
    </Suspense>
  );
}
