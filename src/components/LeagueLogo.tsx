"use client";

import React, { useId } from "react";
import { useAppContext } from "@/components/ThemeProvider";

export function LeagueLogo({ compact = false }: { compact?: boolean }) {
  const { season } = useAppContext();
  const uid = useId();
  const clipId = `afv-crest-${uid}`;

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Institutional Association Crest */}
      <svg
        width={compact ? 30 : 36}
        height={compact ? 34 : 40}
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M22 2L40 7V23C40 34.5 32 42.2 22 46C12 42.2 4 34.5 4 23V7L22 2Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="44" height="48" fill="#0C356A" />
          {/* Albiceleste vertical stripes */}
          <rect x="4" y="14" width="12" height="34" fill="#2B8FD9" />
          <rect x="16" y="14" width="12" height="34" fill="#FFFFFF" />
          <rect x="28" y="14" width="12" height="34" fill="#2B8FD9" />
          {/* Top Navy Chief */}
          <rect x="0" y="0" width="44" height="14" fill="#0A192F" />
          <line x1="0" y1="14" x2="44" y2="14" stroke="#D4AF37" strokeWidth="1.2" />
          <text
            x="22"
            y="10.8"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="7.5"
            fontWeight="800"
            fontFamily="var(--font-barlow-condensed), 'Barlow Condensed', system-ui, sans-serif"
            letterSpacing="1.2"
          >
            AFV
          </text>
          {/* Minimalist laurel/star center emblem */}
          <circle cx="22" cy="28" r="6" fill="#0A192F" stroke="#D4AF37" strokeWidth="1.2" />
          <polygon
            points="22,23.8 23.2,26.6 26.2,26.8 23.9,28.8 24.6,31.7 22,30.1 19.4,31.7 20.1,28.8 17.8,26.8 20.8,26.6"
            fill="#D4AF37"
          />
        </g>
        <path
          d="M22 2L40 7V23C40 34.5 32 42.2 22 46C12 42.2 4 34.5 4 23V7L22 2Z"
          stroke="#D4AF37"
          strokeWidth="1.6"
        />
      </svg>

      <div className="flex flex-col leading-none min-w-0">
        <div className="flex items-baseline gap-1.5 sm:gap-2 whitespace-nowrap">
          <span className="font-display text-lg sm:text-2xl font-extrabold tracking-[0.04em] text-white uppercase">
            LIGA DE VILLARINO
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#5BB4F5] tracking-wider">
            {season}
          </span>
        </div>
        {!compact && (
          <span className="hidden sm:block text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase mt-0.5 whitespace-nowrap">
            Asociación de Fútbol de Villarino
          </span>
        )}
      </div>
    </div>
  );
}
