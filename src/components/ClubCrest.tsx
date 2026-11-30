"use client";

import React, { useId } from "react";
import { CLUBS } from "@/data/leagueData";

interface ClubCrestProps {
  clubId: string;
  size?: number;
  className?: string;
}

export function ClubCrest({ clubId, size = 30, className = "" }: ClubCrestProps) {
  const uid = useId();
  const club = CLUBS[clubId];
  if (!club) return null;

  if (club.crestUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={club.crestUrl}
        alt={`Escudo ${club.name}`}
        width={size}
        height={Math.round(size * 1.1)}
        className={`shrink-0 object-contain ${className}`}
      />
    );
  }

  const clipId = `crest-${club.id}-${uid}`;
  const gradId = `sheen-${club.id}-${uid}`;

  return (
    <svg
      width={size}
      height={Math.round(size * 1.1)}
      viewBox="0 0 44 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label={`Escudo ${club.name}`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M22 2.5L39.5 7.2V22.5C39.5 34 31.8 41.8 22 45.5C12.2 41.8 4.5 34 4.5 22.5V7.2L22 2.5Z" />
        </clipPath>
        <linearGradient id={gradId} x1="0" y1="0" x2="44" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Base field */}
        <rect x="0" y="0" width="44" height="48" fill={club.primaryColor} />

        {/* Heraldic pattern */}
        {club.pattern === "stripes" && (
          <>
            <rect x="11" y="13" width="6.5" height="35" fill={club.secondaryColor} />
            <rect x="26.5" y="13" width="6.5" height="35" fill={club.secondaryColor} />
          </>
        )}

        {club.pattern === "sash" && (
          <polygon
            points="-2,40 38,8 46,16 6,48"
            fill={club.secondaryColor}
          />
        )}

        {club.pattern === "halves" && (
          <rect x="22" y="13" width="22" height="35" fill={club.secondaryColor} />
        )}

        {club.pattern === "hoops" && (
          <>
            <rect x="0" y="21" width="44" height="7" fill={club.secondaryColor} />
            <rect x="0" y="34" width="44" height="7" fill={club.secondaryColor} />
          </>
        )}

        {/* Classical top heraldic chief banner */}
        <rect x="0" y="0" width="44" height="14.5" fill="#0A192F" />
        <line x1="0" y1="14.5" x2="44" y2="14.5" stroke="#D4AF37" strokeWidth="1" />

        <text
          x="22"
          y="11.6"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.2"
          fontWeight="800"
          fontFamily="var(--font-barlow-condensed), 'Barlow Condensed', system-ui, sans-serif"
          letterSpacing="0.9"
        >
          {club.code}
        </text>

        {/* Subtle metallic sheen */}
        <rect x="0" y="0" width="44" height="48" fill={`url(#${gradId})`} />
      </g>

      {/* Outer crisp metallic border */}
      <path
        d="M22 2.5L39.5 7.2V22.5C39.5 34 31.8 41.8 22 45.5C12.2 41.8 4.5 34 4.5 22.5V7.2L22 2.5Z"
        stroke="#0F172A"
        strokeWidth="2.2"
      />
      <path
        d="M22 4L38 8.3V22.4C38 33 30.8 40.2 22 43.8C13.2 40.2 6 33 6 22.4V8.3L22 4Z"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="0.9"
      />
    </svg>
  );
}
