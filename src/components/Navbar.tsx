"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { LeagueLogo } from "@/components/LeagueLogo";
import { useAppContext, type SeasonYear } from "@/components/ThemeProvider";
import { CATEGORIES, CUPS } from "@/data/leagueData";

const CUP_FAMILIES = Array.from(new Set(CUPS.map((c) => c.cupFamily)));

export function Navbar() {
  const pathname = usePathname();
  const { toggleTheme, season, setSeason } = useAppContext();

  const [openMenu, setOpenMenu] = useState<"categorias" | "copas" | null>(null);
  const [activeCupFamily, setActiveCupFamily] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"categorias" | "copas" | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setActiveCupFamily(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setActiveCupFamily(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      ref={navRef}
      className="no-print sticky top-0 z-50 w-full bg-[#071324]/95 dark:bg-[#050c17]/95 backdrop-blur-md text-white border-b border-white/10"
    >
      {/* Top 2px institutional albiceleste accent rule */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#0C356A] via-[#2B8FD9] to-[#0C356A]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Institutional Brand */}
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <LeagueLogo />
        </Link>

        {/* Center: Editorial Navigation */}
        <nav className="hidden lg:flex items-center h-full gap-1 font-display text-[15px] font-bold tracking-[0.07em] uppercase">
          <Link
            href="/"
            className={`h-full flex items-center px-3.5 border-b-2 transition-colors ${
              isActive("/")
                ? "border-[#2B8FD9] text-white"
                : "border-transparent text-slate-300 hover:text-white hover:border-white/25"
            }`}
          >
            Inicio
          </Link>

          {/* Categorías Dropdown */}
          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(openMenu === "categorias" ? null : "categorias");
                setActiveCupFamily(null);
              }}
              className={`h-full flex items-center gap-1.5 px-3.5 border-b-2 transition-colors cursor-pointer uppercase ${
                pathname.startsWith("/categorias") || openMenu === "categorias"
                  ? "border-[#2B8FD9] text-white"
                  : "border-transparent text-slate-300 hover:text-white hover:border-white/25"
              }`}
            >
              Categorías
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  openMenu === "categorias" ? "rotate-180 text-[#2B8FD9]" : ""
                }`}
              />
            </button>

            {openMenu === "categorias" && (
              <div className="absolute left-0 top-full mt-px w-64 bg-[#0D1E36] dark:bg-[#0A1322] border border-white/12 shadow-2xl py-1.5 z-50">
                <div className="px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 border-b border-white/8">
                  Torneos Oficiales {season}
                </div>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categorias/${cat.slug}`}
                    className={`flex items-center justify-between px-4 py-2.5 text-[13px] normal-case font-medium transition-colors ${
                      pathname === `/categorias/${cat.slug}`
                        ? "bg-[#0C356A] text-white font-semibold border-l-2 border-[#2B8FD9]"
                        : "text-slate-200 hover:bg-white/6 hover:text-white"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/tribunal-de-sanciones"
            className={`h-full flex items-center px-3.5 border-b-2 transition-colors ${
              isActive("/tribunal-de-sanciones")
                ? "border-[#2B8FD9] text-white"
                : "border-transparent text-slate-300 hover:text-white hover:border-white/25"
            }`}
          >
            Tribunal de Penas
          </Link>

          <Link
            href="/cronograma"
            className={`h-full flex items-center px-3.5 border-b-2 transition-colors ${
              isActive("/cronograma")
                ? "border-[#2B8FD9] text-white"
                : "border-transparent text-slate-300 hover:text-white hover:border-white/25"
            }`}
          >
            Cronograma
          </Link>

          {/* Copas Two-Level Dropdown */}
          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(openMenu === "copas" ? null : "copas");
                setActiveCupFamily(null);
              }}
              className={`h-full flex items-center gap-1.5 px-3.5 border-b-2 transition-colors cursor-pointer uppercase ${
                pathname.startsWith("/copas") || openMenu === "copas"
                  ? "border-[#2B8FD9] text-white"
                  : "border-transparent text-slate-300 hover:text-white hover:border-white/25"
              }`}
            >
              Copas
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  openMenu === "copas" ? "rotate-180 text-[#2B8FD9]" : ""
                }`}
              />
            </button>

            {openMenu === "copas" && (
              <div className="absolute left-0 top-full mt-px w-60 bg-[#0D1E36] dark:bg-[#0A1322] border border-white/12 shadow-2xl py-1.5 z-50">
                {!activeCupFamily ? (
                  <>
                    <div className="px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 border-b border-white/8">
                      Competencias de Copa
                    </div>
                    {CUP_FAMILIES.map((family) => (
                      <button
                        key={family}
                        type="button"
                        onClick={() => setActiveCupFamily(family)}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-[13px] normal-case font-medium text-slate-200 hover:bg-white/6 hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{family}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#5BB4F5]" />
                      </button>
                    ))}
                  </>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveCupFamily(null)}
                      className="w-full flex items-center gap-2 px-4 py-2 text-[11px] font-mono uppercase tracking-wider text-[#5BB4F5] border-b border-white/10 hover:bg-white/6 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      {activeCupFamily}
                    </button>
                    {CUPS.filter((c) => c.cupFamily === activeCupFamily).map(
                      (cup) => (
                        <Link
                          key={cup.slug}
                          href={`/copas/${cup.slug}`}
                          className={`block px-4 py-2.5 text-[13px] normal-case font-medium transition-colors ${
                            pathname === `/copas/${cup.slug}`
                              ? "bg-[#0C356A] text-white font-semibold border-l-2 border-[#2B8FD9]"
                              : "text-slate-200 hover:bg-white/6 hover:text-white"
                          }`}
                        >
                          {cup.division}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center">
            <label htmlFor="season-select" className="sr-only">
              Temporada
            </label>
            <select
              id="season-select"
              value={season}
              onChange={(e) => setSeason(e.target.value as SeasonYear)}
              className="bg-white/5 hover:bg-white/10 text-slate-100 font-mono text-xs font-medium rounded-xs border border-white/18 px-2.5 py-1.5 outline-none focus:border-[#2B8FD9] cursor-pointer transition-colors"
              aria-label="Seleccionar temporada"
            >
              <option value="2026" className="text-slate-900 bg-white">
                TEMP. 2026
              </option>
              <option value="2025" className="text-slate-900 bg-white">
                TEMP. 2025
              </option>
            </select>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            title="Alternar modo claro / oscuro"
            aria-label="Alternar modo claro / oscuro"
            className="p-2 rounded-xs border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
          >
            <Sun className="w-4 h-4 text-amber-300 hidden dark:block" />
            <Moon className="w-4 h-4 text-slate-200 block dark:hidden" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Abrir menú"
            className="lg:hidden p-2 rounded-xs border border-white/15 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0D1E36] dark:bg-[#08101E] border-t border-white/10 px-4 py-4 space-y-1">
          <Link
            href="/"
            className="block px-3 py-2.5 text-sm font-semibold uppercase tracking-wide hover:bg-white/6"
          >
            Inicio
          </Link>

          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(
                  mobileSection === "categorias" ? null : "categorias"
                )
              }
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold uppercase tracking-wide hover:bg-white/6 cursor-pointer"
            >
              <span>Categorías</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "categorias" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "categorias" && (
              <div className="pl-4 mt-1 space-y-0.5 border-l border-[#2B8FD9]/40 ml-3">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categorias/${cat.slug}`}
                    className="block px-3 py-2 text-sm text-slate-200 hover:text-white hover:bg-white/6"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/tribunal-de-sanciones"
            className="block px-3 py-2.5 text-sm font-semibold uppercase tracking-wide hover:bg-white/6"
          >
            Tribunal de Penas
          </Link>

          <Link
            href="/cronograma"
            className="block px-3 py-2.5 text-sm font-semibold uppercase tracking-wide hover:bg-white/6"
          >
            Cronograma
          </Link>

          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(mobileSection === "copas" ? null : "copas")
              }
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold uppercase tracking-wide hover:bg-white/6 cursor-pointer"
            >
              <span>Copas</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "copas" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "copas" && (
              <div className="pl-4 mt-1 space-y-0.5 border-l border-[#2B8FD9]/40 ml-3">
                {CUPS.map((cup) => (
                  <Link
                    key={cup.slug}
                    href={`/copas/${cup.slug}`}
                    className="block px-3 py-2 text-sm text-slate-200 hover:text-white hover:bg-white/6"
                  >
                    {cup.cupFamily} — {cup.division}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between px-3">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Temporada
            </span>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value as SeasonYear)}
              className="bg-white/5 text-white font-mono text-xs rounded-xs border border-white/20 px-2.5 py-1.5 outline-none"
            >
              <option value="2026" className="text-slate-900 bg-white">
                2026
              </option>
              <option value="2025" className="text-slate-900 bg-white">
                2025
              </option>
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
