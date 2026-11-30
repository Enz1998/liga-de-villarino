"use client";

import React, { useId } from "react";

export function LeagueLogo({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const clipId = `afv-crest-${uid}`;

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Institutional Association Crest */}
      <svg
        width={compact ? 30 : 38}
        height={compact ? 34 : 42}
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
          <rect width="44" height="48" fill="#0E3A8A" />
          <rect x="4" y="14" width="12" height="34" fill="#38BDF8" />
          <rect x="16" y="14" width="12" height="34" fill="#FFFFFF" />
          <rect x="28" y="14" width="12" height="34" fill="#38BDF8" />
          <rect x="0" y="0" width="44" height="14" fill="#081B4B" />
          <line x1="0" y1="14" x2="44" y2="14" stroke="#EAB308" strokeWidth="1.2" />
          <text
            x="22"
            y="10.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="800"
            fontFamily="var(--font-oswald), 'Oswald', system-ui, sans-serif"
            letterSpacing="0.8"
          >
            AFV
          </text>
          <circle cx="22" cy="28" r="6" fill="#081B4B" stroke="#EAB308" strokeWidth="1.2" />
          <polygon
            points="22,23.8 23.2,26.6 26.2,26.8 23.9,28.8 24.6,31.7 22,30.1 19.4,31.7 20.1,28.8 17.8,26.8 20.8,26.6"
            fill="#EAB308"
          />
        </g>
        <path
          d="M22 2L40 7V23C40 34.5 32 42.2 22 46C12 42.2 4 34.5 4 23V7L22 2Z"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
      </svg>

      {/* Stacked LPF-style federation wordmark */}
      <div className="flex flex-col leading-[1.08] min-w-0">
        <span className="font-display text-[13px] sm:text-[15px] font-extrabold tracking-tight text-white uppercase whitespace-nowrap">
          Liga de Fútbol
        </span>
        <span className="font-display text-[13px] sm:text-[15px] font-extrabold tracking-tight text-[#38BDF8] uppercase whitespace-nowrap">
          de Villarino
        </span>
      </div>
    </div>
  );
}
