"use client";

import React from "react";

export interface BreakdownSlice {
  label: string;
  value: number;
  color: string;
}

/**
 * Lightweight, accessible SVG Donut Chart with zero external charting bloat.
 */
export function BreakdownDonut({
  slices,
  centerLabel,
  centerValue,
}: {
  slices: BreakdownSlice[];
  centerLabel: string;
  centerValue: string;
}) {
  const nonZero = slices.filter((s) => s.value > 0);
  const total = nonZero.reduce((acc, s) => acc + s.value, 0);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-36 h-36 shrink-0">
        <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" role="img" aria-label={centerLabel}>
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="var(--ray-surface)"
            strokeWidth="18"
          />
          {total > 0 &&
            nonZero.map((slice) => {
              const pct = slice.value / total;
              const dashLength = pct * circumference;
              const dashOffset = -cumulativeOffset;
              cumulativeOffset += dashLength;
              return (
                <circle
                  key={slice.label}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth="18"
                  strokeDasharray={`${dashLength} ${circumference}`}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
          <span className="text-[11px] uppercase tracking-wide" style={{ color: "var(--ray-text-muted)" }}>
            {centerLabel}
          </span>
          <span className="text-base font-bold tabular-nums" style={{ color: "var(--ray-text)" }}>
            {centerValue}
          </span>
        </div>
      </div>

      <ul className="w-full space-y-2 text-sm">
        {slices.map((slice) => {
          const share = total > 0 ? ((slice.value / total) * 100).toFixed(1) : "0.0";
          return (
            <li key={slice.label} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: slice.color }}
                />
                <span style={{ color: "var(--ray-text)" }}>{slice.label}</span>
              </span>
              <span className="font-semibold tabular-nums" style={{ color: "var(--ray-text)" }}>
                ${slice.value.toLocaleString("en-US", { maximumFractionDigits: 0 })}{" "}
                <span className="text-xs font-normal opacity-70">({share}%)</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function KpiMetricCard({
  label,
  value,
  sublabel,
  highlight = false,
}: {
  label: string;
  value: string;
  sublabel?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className="p-4 border print-card"
      style={{
        backgroundColor: highlight ? "var(--ray-primary)" : "var(--ray-bg)",
        borderColor: highlight ? "var(--ray-primary)" : "var(--ray-border)",
        borderRadius: "var(--ray-radius-btn)",
        color: highlight ? "var(--ray-on-primary)" : "var(--ray-text)",
      }}
    >
      <div className="text-xs font-medium opacity-80">{label}</div>
      <div className="mt-1 text-xl font-bold tabular-nums">{value}</div>
      {sublabel && <div className="mt-0.5 text-xs opacity-75">{sublabel}</div>}
    </div>
  );
}
