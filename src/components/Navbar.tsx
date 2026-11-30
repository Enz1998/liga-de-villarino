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
import { ClubCrest } from "@/components/ClubCrest";
import { useAppContext, type SeasonYear } from "@/components/ThemeProvider";
import { CATEGORIES, CLUB_LIST, CUPS } from "@/data/leagueData";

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
    <header ref={navRef} className="no-print sticky top-0 z-50 w-full shadow-sm">
      {/* Top Club Crest Bar (Premier League / LaLiga official federation style) */}
      <div className="hidden md:block w-full bg-white dark:bg-[#060E24] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-4">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
            Clubes Afiliados
          </span>
          <div className="flex items-center gap-3.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CLUB_LIST.map((club) => (
              <Link
                key={club.id}
                href={`/clubes/${club.id}`}
                title={`${club.name} (${club.town})`}
                className="flex items-center hover:scale-115 transition-transform py-1"
              >
                <ClubCrest clubId={club.id} size={22} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main League Navbar (LPF deep navy style) */}
      <div className="w-full bg-[#081B4B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="hover:opacity-95 transition-opacity">
            <LeagueLogo />
          </Link>

          {/* Desktop Navigation — clean Title Case bold sans (LPF / Premier League) */}
          <nav className="hidden lg:flex items-center h-full gap-1 text-[14px] font-semibold">
            <Link
              href="/"
              className={`h-full flex items-center px-3.5 border-b-[3px] transition-colors ${
                isActive("/")
                  ? "border-[#38BDF8] text-white"
                  : "border-transparent text-blue-100/85 hover:text-white"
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
                className={`h-full flex items-center gap-1 px-3.5 border-b-[3px] transition-colors cursor-pointer ${
                  pathname.startsWith("/categorias") || openMenu === "categorias"
                    ? "border-[#38BDF8] text-white"
                    : "border-transparent text-blue-100/85 hover:text-white"
                }`}
              >
                Categorías
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === "categorias" ? "rotate-180 text-[#38BDF8]" : "text-blue-200/70"
                  }`}
                />
              </button>

              {openMenu === "categorias" && (
                <div className="absolute left-0 top-full mt-1 w-64 rounded-xl bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/10 shadow-xl py-2 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categorias/${cat.slug}`}
                      className={`flex items-center justify-between px-4 py-2.5 text-sm font-semibold transition-colors ${
                        pathname === `/categorias/${cat.slug}`
                          ? "bg-sky-50 dark:bg-sky-950/60 text-[#081B4B] dark:text-[#38BDF8]"
                          : "hover:bg-slate-50 dark:hover:bg-white/5"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/tribunal-de-sanciones"
              className={`h-full flex items-center px-3.5 border-b-[3px] transition-colors ${
                isActive("/tribunal-de-sanciones")
                  ? "border-[#38BDF8] text-white"
                  : "border-transparent text-blue-100/85 hover:text-white"
              }`}
            >
              Tribunal de Penas
            </Link>

            <Link
              href="/cronograma"
              className={`h-full flex items-center px-3.5 border-b-[3px] transition-colors ${
                isActive("/cronograma")
                  ? "border-[#38BDF8] text-white"
                  : "border-transparent text-blue-100/85 hover:text-white"
              }`}
            >
              Cronograma
            </Link>

            {/* Copas Dropdown */}
            <div className="relative h-full flex items-center">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(openMenu === "copas" ? null : "copas");
                  setActiveCupFamily(null);
                }}
                className={`h-full flex items-center gap-1 px-3.5 border-b-[3px] transition-colors cursor-pointer ${
                  pathname.startsWith("/copas") || openMenu === "copas"
                    ? "border-[#38BDF8] text-white"
                    : "border-transparent text-blue-100/85 hover:text-white"
                }`}
              >
                Copas
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === "copas" ? "rotate-180 text-[#38BDF8]" : "text-blue-200/70"
                  }`}
                />
              </button>

              {openMenu === "copas" && (
                <div className="absolute left-0 top-full mt-1 w-60 rounded-xl bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/10 shadow-xl py-2 z-50">
                  {!activeCupFamily ? (
                    CUP_FAMILIES.map((family) => (
                      <button
                        key={family}
                        type="button"
                        onClick={() => setActiveCupFamily(family)}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <span>{family}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))
                  ) : (
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveCupFamily(null)}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#0E3A8A] dark:text-[#38BDF8] border-b border-slate-100 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        {activeCupFamily}
                      </button>
                      {CUPS.filter((c) => c.cupFamily === activeCupFamily).map(
                        (cup) => (
                          <Link
                            key={cup.slug}
                            href={`/copas/${cup.slug}`}
                            className={`block px-4 py-2.5 text-sm font-semibold transition-colors ${
                              pathname === `/copas/${cup.slug}`
                                ? "bg-sky-50 dark:bg-sky-950/60 text-[#081B4B] dark:text-[#38BDF8]"
                                : "hover:bg-slate-50 dark:hover:bg-white/5"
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
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center">
              <label htmlFor="season-select" className="sr-only">
                Temporada
              </label>
              <select
                id="season-select"
                value={season}
                onChange={(e) => setSeason(e.target.value as SeasonYear)}
                className="bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-full border border-white/20 px-3 py-1.5 outline-none focus:ring-2 focus:ring-[#38BDF8] cursor-pointer transition-colors"
                aria-label="Seleccionar temporada"
              >
                <option value="2026" className="text-slate-900 bg-white">
                  Temporada 2026
                </option>
                <option value="2025" className="text-slate-900 bg-white">
                  Temporada 2025
                </option>
              </select>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title="Alternar modo claro / oscuro"
              aria-label="Alternar modo claro / oscuro"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <Sun className="w-4 h-4 text-amber-300 hidden dark:block" />
              <Moon className="w-4 h-4 text-blue-100 block dark:hidden" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Abrir menú"
              className="lg:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#061439] text-white border-t border-white/10 px-4 py-4 space-y-1 shadow-xl">
          <Link
            href="/"
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10"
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
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 cursor-pointer"
            >
              <span>Categorías</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "categorias" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "categorias" && (
              <div className="pl-4 mt-1 space-y-0.5 border-l-2 border-[#38BDF8]/40 ml-3">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categorias/${cat.slug}`}
                    className="block px-3 py-2 text-sm text-blue-100 hover:text-white hover:bg-white/10 rounded-md"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/tribunal-de-sanciones"
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10"
          >
            Tribunal de Penas
          </Link>

          <Link
            href="/cronograma"
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10"
          >
            Cronograma
          </Link>

          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(mobileSection === "copas" ? null : "copas")
              }
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 cursor-pointer"
            >
              <span>Copas</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "copas" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "copas" && (
              <div className="pl-4 mt-1 space-y-0.5 border-l-2 border-[#38BDF8]/40 ml-3">
                {CUPS.map((cup) => (
                  <Link
                    key={cup.slug}
                    href={`/copas/${cup.slug}`}
                    className="block px-3 py-2 text-sm text-blue-100 hover:text-white hover:bg-white/10 rounded-md"
                  >
                    {cup.cupFamily} — {cup.division}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between px-3">
            <span className="text-xs font-semibold text-blue-200">
              Temporada
            </span>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value as SeasonYear)}
              className="bg-white/10 text-white text-xs font-semibold rounded-full border border-white/20 px-3 py-1.5 outline-none"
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
