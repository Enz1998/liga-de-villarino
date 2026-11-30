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
    <div className="villarino-banner-bg w-full text-white pt-10 sm:pt-12 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="border-l-[3px] border-[#2B8FD9] pl-4 sm:pl-5">
            {subtitle && (
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#5BB4F5] mb-1.5">
                {subtitle}
              </p>
            )}
            <h1 className="font-display text-5xl sm:text-6xl md:text-[68px] font-extrabold tracking-[-0.01em] uppercase leading-[0.9]">
              {title}
            </h1>
          </div>

          {rightMeta && <div className="shrink-0">{rightMeta}</div>}
        </div>

        {/* Crisp Architectural Tabs */}
        <div className="flex items-end gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab, idx) => {
            const isSelected = idx === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onTabChange(idx)}
                className={`whitespace-nowrap px-4 sm:px-6 py-3 font-display text-[15px] sm:text-base font-bold uppercase tracking-[0.07em] transition-colors cursor-pointer border-t-2 ${
                  isSelected
                    ? "bg-[#f5f7fa] dark:bg-[#070b11] text-[#071324] dark:text-white border-[#2B8FD9]"
                    : "bg-white/6 hover:bg-white/12 text-slate-300 hover:text-white border-transparent"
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
