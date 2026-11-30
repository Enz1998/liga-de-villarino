"use client";

import React from "react";

interface DiagonalBannerProps {
  title: string;
  subtitle?: string;
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
  rightMeta?: React.ReactNode;
}

export function DiagonalBanner({
  title,
  subtitle,
  tabs,
  activeTab,
  onTabChange,
  rightMeta,
}: DiagonalBannerProps) {
  return (
    <div className="villarino-banner-bg w-full text-white pt-8 sm:pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            {subtitle && (
              <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-1.5">
                {subtitle}
              </p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {title}
            </h1>
          </div>

          {rightMeta && <div className="shrink-0">{rightMeta}</div>}
        </div>

        {/* Premier League / LPF clean underline tabs */}
        <div className="flex items-end gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab, idx) => {
            const isSelected = idx === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onTabChange(idx)}
                className={`whitespace-nowrap px-4 sm:px-5 py-3 text-sm font-bold rounded-t-xl transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#F3F5F8] dark:bg-[#0B1120] text-[#081B4B] dark:text-white"
                    : "text-blue-100/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
