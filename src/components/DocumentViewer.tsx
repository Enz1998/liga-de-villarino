"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface DocumentViewerProps {
  title: string;
  date: string;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  children: React.ReactNode;
}

export function DocumentViewer({
  title,
  date,
  totalPages,
  currentPage,
  onPageChange,
  searchQuery,
  onSearchChange,
  children,
}: DocumentViewerProps) {
  const [zoom, setZoom] = useState(100);

  const zoomIn = () => setZoom((z) => Math.min(125, z + 10));
  const zoomOut = () => setZoom((z) => Math.max(75, z - 10));

  return (
    <div className="w-full border border-[#dde3ec] dark:border-[#1e2a3d] bg-[#e9edf3] dark:bg-[#0c121e] overflow-hidden">
      {/* Crisp Archival Document Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#0A192F] dark:bg-[#060E1B] text-white border-b border-white/10">
        {/* Pagination */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Página anterior"
            className="p-1.5 border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs font-medium tracking-wider px-2.5 tabular-nums">
            PÁG. {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Página siguiente"
            className="p-1.5 border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={zoomOut}
            aria-label="Alejar"
            className="p-1.5 border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs w-12 text-center tabular-nums">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            aria-label="Acercar"
            className="p-1.5 border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Search + Print */}
        <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar club, jugador o cancha..."
              className="w-full pl-8 pr-3 py-1.5 bg-white/8 border border-white/15 placeholder-slate-400 text-white text-xs outline-none focus:border-[#2B8FD9]"
            />
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            title="Imprimir / Guardar PDF"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-[#0A192F] hover:bg-slate-100 font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* Formal A4 Institutional Document Sheet */}
      <div className="p-4 sm:p-8 overflow-x-auto flex justify-center">
        <div
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
          }}
          className="w-full max-w-4xl bg-white text-[#0b1320] shadow-xl border border-slate-300 p-6 sm:p-10 transition-transform"
        >
          {/* Formal Argentine Football Association Letterhead */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-2 border-[#0A192F]">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0C356A]">
                Asociación de Fútbol de Villarino • Personería Jurídica Prov. Bs. As.
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[#0A192F] mt-1">
                {title}
              </h2>
            </div>
            <div className="text-left sm:text-right font-mono text-[11px] text-slate-600 leading-relaxed">
              <p className="font-semibold text-[#0A192F]">EMISIÓN: {date}</p>
              <p>MÉDANOS • PDO. DE VILLARINO</p>
              <p>
                HOJA {currentPage} DE {totalPages}
              </p>
            </div>
          </div>

          <div className="mt-6">{children}</div>

          {/* Formal Document Footer / Seal Line */}
          <div className="mt-10 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
            <span>Secretaría General — Asociación de Fútbol de Villarino</span>
            <span>Documento Oficial de Distribución Pública</span>
          </div>
        </div>
      </div>
    </div>
  );
}
