"use client";

import React, { useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import { CLUBS, SCHEDULE_BULLETINS } from "@/data/leagueData";
import { DocumentViewer } from "@/components/DocumentViewer";

export default function CronogramaPage() {
  const bulletin = SCHEDULE_BULLETINS[0];
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const currentPageData =
    bulletin.pages.find((p) => p.pageNumber === page) ?? bulletin.pages[0];

  const q = searchQuery.trim().toLowerCase();
  const isSearching = q.length > 0;

  // Search across ALL pages when a query is entered
  const sourceVenues = isSearching
    ? bulletin.pages.flatMap((p) =>
        p.venues.map((v) => ({ ...v, pageNumber: p.pageNumber }))
      )
    : currentPageData.venues.map((v) => ({
        ...v,
        pageNumber: currentPageData.pageNumber,
      }));

  const filteredVenues = sourceVenues
    .map((venue) => {
      const partidos = venue.partidos.filter((p) => {
        if (!isSearching) return true;
        const local = CLUBS[p.localId]?.name.toLowerCase() ?? "";
        const vis = CLUBS[p.visitanteId]?.name.toLowerCase() ?? "";
        return (
          venue.cancha.toLowerCase().includes(q) ||
          venue.localidad.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q) ||
          local.includes(q) ||
          vis.includes(q) ||
          p.arbitro.toLowerCase().includes(q)
        );
      });
      return { ...venue, partidos };
    })
    .filter((v) => v.partidos.length > 0);

  const totalMatches = filteredVenues.reduce(
    (acc, v) => acc + v.partidos.length,
    0
  );

  return (
    <div className="flex-1 flex flex-col">
      {/* Page Header */}
      <div className="villarino-banner-bg text-white py-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="border-l-2 border-[#2B8FD9] pl-4 sm:pl-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5BB4F5] flex items-center gap-1.5 mb-1.5">
              <CalendarDays className="w-3.5 h-3.5" />
              Programación Oficial Semanal
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[0.01em] leading-none">
              Cronograma de Partidos
            </h1>
          </div>
        </div>
      </div>

      {/* Document Viewer */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <DocumentViewer
          title={bulletin.title}
          date={bulletin.date}
          totalPages={bulletin.pages.length}
          currentPage={page}
          onPageChange={setPage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <p className="font-mono text-xs font-semibold text-[#0C356A] uppercase tracking-wider">
              {isSearching
                ? `Búsqueda en todo el cronograma: ${totalMatches} partido(s) encontrado(s)`
                : currentPageData.subtitle}
            </p>
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="font-mono text-[11px] uppercase text-[#0C356A] underline cursor-pointer"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>

          {filteredVenues.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500 italic border border-slate-200">
              No se encontraron partidos para &ldquo;{searchQuery}&rdquo; en el cronograma completo.
            </p>
          ) : (
            <div className="space-y-6">
              {filteredVenues.map((venue) => (
                <div
                  key={`${venue.cancha}-${venue.pageNumber}`}
                  className="border border-slate-300 overflow-hidden"
                >
                  <div className="bg-[#0A192F] text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-display text-base font-bold tracking-wider uppercase">
                      <MapPin className="w-4 h-4 text-[#5BB4F5]" />
                      {venue.cancha} ({venue.localidad})
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                      {venue.dia}
                      {isSearching ? ` • HOJA ${venue.pageNumber}` : ""}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-mono font-semibold uppercase text-[10px] tracking-wider border-b border-slate-300">
                          <th className="py-2 px-3 w-24">Horario</th>
                          <th className="py-2 px-3">Categoría</th>
                          <th className="py-2 px-3">Local</th>
                          <th className="py-2 px-3">Visitante</th>
                          <th className="py-2 px-3">Árbitro</th>
                          <th className="py-2 px-3">Asistentes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {venue.partidos.map((partido, idx) => (
                          <tr
                            key={`${venue.cancha}-${idx}`}
                            className="hover:bg-sky-50/70"
                          >
                            <td className="py-2.5 px-3 font-mono font-semibold text-[#0C356A]">
                              {partido.horario}
                            </td>
                            <td className="py-2.5 px-3 font-bold text-slate-800">
                              {partido.categoria}
                            </td>
                            <td className="py-2.5 px-3 font-display text-sm font-bold text-slate-900 uppercase">
                              {CLUBS[partido.localId]?.shortName}
                            </td>
                            <td className="py-2.5 px-3 font-display text-sm font-bold text-slate-900 uppercase">
                              {CLUBS[partido.visitanteId]?.shortName}
                            </td>
                            <td className="py-2.5 px-3 text-slate-700">
                              {partido.arbitro}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600 text-xs">
                              {partido.asistentes}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DocumentViewer>
      </section>
    </div>
  );
}
