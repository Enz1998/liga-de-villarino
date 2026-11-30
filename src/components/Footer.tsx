"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { CATEGORIES, CUPS } from "@/data/leagueData";
import { LeagueLogo } from "@/components/LeagueLogo";

export function Footer() {
  return (
    <footer className="no-print w-full bg-[#081B4B] text-blue-100/85 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/15">
          {/* Institutional identity */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <LeagueLogo />
            <p className="text-xs leading-relaxed text-blue-100/75 max-w-sm">
              Asociación de Fútbol de Villarino — entidad organizadora de los
              torneos oficiales de Primera División Masculina, Reserva,
              Veteranos y Copas Regionales del Partido de Villarino.
            </p>
            <div className="flex items-center gap-2 text-xs text-blue-100/80">
              <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>Sede Administrativa — Médanos, Buenos Aires</span>
            </div>
          </div>

          {/* Categorías */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              Categorías
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/categorias/${c.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              Institucional
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/cronograma"
                  className="hover:text-white transition-colors"
                >
                  Cronograma
                </Link>
              </li>
              <li>
                <Link
                  href="/tribunal-de-sanciones"
                  className="hover:text-white transition-colors"
                >
                  Tribunal de Penas
                </Link>
              </li>
              <li>
                <Link
                  href={`/copas/${CUPS[0].slug}`}
                  className="hover:text-white transition-colors"
                >
                  Copa Villarino
                </Link>
              </li>
              <li>
                <Link
                  href={`/copas/${CUPS[2].slug}`}
                  className="hover:text-white transition-colors"
                >
                  Copa Preparación
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              Contacto
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:ligadevillarino@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>ligadevillarino@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4 text-[#38BDF8] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@ligadevillarino</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200/60">
          <p>© 2026 Asociación de Fútbol de Villarino. Todos los derechos reservados.</p>
          <p>Médanos • Partido de Villarino • Provincia de Buenos Aires</p>
        </div>
      </div>
    </footer>
  );
}
