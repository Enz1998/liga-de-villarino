"use client";

import React, { useState } from "react";
import { Gavel } from "lucide-react";
import { CLUBS, SANCTION_BULLETINS } from "@/data/leagueData";
import { DocumentViewer } from "@/components/DocumentViewer";

export default function TribunalPage() {
  const [selectedId, setSelectedId] = useState(SANCTION_BULLETINS[0].id);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const bulletin =
    SANCTION_BULLETINS.find((b) => b.id === selectedId) ?? SANCTION_BULLETINS[0];
  const currentPageData =
    bulletin.pages.find((p) => p.pageNumber === page) ?? bulletin.pages[0];

  const handleSelectBulletin = (id: string) => {
    setSelectedId(id);
    setPage(1);
    setSearchQuery("");
  };

  const q = searchQuery.trim().toLowerCase();
  const isSearching = q.length > 0;

  // Search across ALL pages when a query is entered; otherwise show current page
  const displayRows = isSearching
    ? bulletin.pages.flatMap((p) =>
        p.rows
          .filter((row) => {
            const clubName = CLUBS[row.clubId]?.name.toLowerCase() ?? "";
            return (
              row.jugador.toLowerCase().includes(q) ||
              clubName.includes(q) ||
              row.categoria.toLowerCase().includes(q) ||
              row.articulo.toLowerCase().includes(q) ||
              row.observacion.toLowerCase().includes(q) ||
              row.expediente.toLowerCase().includes(q)
            );
          })
          .map((row) => ({ ...row, pageNumber: p.pageNumber }))
      )
    : currentPageData.rows.map((row) => ({
        ...row,
        pageNumber: currentPageData.pageNumber,
      }));

  return (
    <div className="flex-1 flex flex-col">
      {/* Page Header */}
      <div className="villarino-banner-bg text-white py-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="border-l-2 border-[#2B8FD9] pl-4 sm:pl-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5BB4F5] flex items-center gap-1.5 mb-1.5">
              <Gavel className="w-3.5 h-3.5" />
              Honorable Tribunal de Penas
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[0.01em] leading-none">
              Tribunal de Sanciones
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="bulletin-select"
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300"
            >
              Boletín:
            </label>
            <select
              id="bulletin-select"
              value={bulletin.id}
              onChange={(e) => handleSelectBulletin(e.target.value)}
              className="bg-white/8 border border-white/20 text-white font-mono text-xs font-medium px-3 py-2 outline-none focus:border-[#2B8FD9] cursor-pointer"
            >
              {SANCTION_BULLETINS.map((b) => (
                <option
                  key={b.id}
                  value={b.id}
                  className="text-slate-900 bg-white"
                >
                  {b.title} ({b.number})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Document Viewer */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <DocumentViewer
          title={`${bulletin.title} — ${bulletin.number}`}
          date={bulletin.date}
          totalPages={bulletin.pages.length}
          currentPage={page}
          onPageChange={setPage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="font-mono text-xs font-semibold text-[#0C356A] uppercase tracking-wider">
              {isSearching
                ? `Búsqueda en todo el boletín: ${displayRows.length} coincidencia(s)`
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

          <div className="overflow-x-auto border border-slate-300">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0A192F] text-slate-200 font-mono font-semibold uppercase text-[10px] tracking-wider border-b border-slate-300">
                  <th className="py-2.5 px-3">Exp.</th>
                  <th className="py-2.5 px-3">Jugador / Dirigente</th>
                  <th className="py-2.5 px-3">Club</th>
                  <th className="py-2.5 px-3">Categoría</th>
                  <th className="py-2.5 px-3">Artículo</th>
                  <th className="py-2.5 px-3">Sanción</th>
                  <th className="py-2.5 px-3">Motivo</th>
                  {isSearching && <th className="py-2.5 px-3">Hoja</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {displayRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={isSearching ? 8 : 7}
                      className="py-8 text-center text-slate-500 italic"
                    >
                      No se encontraron coincidencias para &ldquo;{searchQuery}&rdquo; en el boletín completo.
                    </td>
                  </tr>
                ) : (
                  displayRows.map((row) => (
                    <tr key={row.expediente} className="hover:bg-sky-50/70">
                      <td className="py-2.5 px-3 font-mono text-xs text-slate-600">
                        {row.expediente}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">
                        {row.jugador}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-800">
                        {CLUBS[row.clubId]?.shortName}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {row.categoria}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-700">
                        {row.articulo}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block px-2 py-0.5 bg-rose-100 text-rose-800 font-extrabold text-xs">
                          {row.sancion}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">
                        {row.observacion}
                      </td>
                      {isSearching && (
                        <td className="py-2.5 px-3 font-mono text-[11px] font-semibold text-[#0C356A]">
                          H.{row.pageNumber}
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {!isSearching && (
            <div className="mt-6 pt-4 border-t border-slate-200 space-y-1.5 text-xs text-slate-600">
              {currentPageData.notes.map((note, idx) => (
                <p key={idx}>• {note}</p>
              ))}
            </div>
          )}
        </DocumentViewer>
      </section>
    </div>
  );
}
