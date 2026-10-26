'use client';

import { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { prefersReducedMotion, useThemeColors } from '../../lib/chartTheme';

// Rosca com legenda opcional ao lado e o valor central sobreposto via HTML (não via plugin).
export default function DonutChart({ segments, centerValue, centerLabel, size = 140, hideLegend = false }) {
  const colors = useThemeColors();

  const chartData = useMemo(
    () => ({
      labels: segments.map((seg) => seg.label),
      datasets: [
        {
          data: segments.map((seg) => seg.value),
          backgroundColor: segments.map((seg) => seg.color),
          borderWidth: 0,
          hoverOffset: 2,
        },
      ],
    }),
    [segments]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '75%',
      animation: prefersReducedMotion() ? false : { duration: 600, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderWidth: 1,
          cornerRadius: 10,
          padding: 10,
          titleColor: colors.textPrimary,
          bodyColor: colors.textSecondary,
          bodyFont: { size: 12, family: colors.fontFamily },
          displayColors: false,
          callbacks: { label: (context) => `${context.label}: ${context.parsed}` },
        },
      },
    }),
    [colors]
  );

  return (
    <div className={hideLegend ? 'flex items-center justify-center' : 'flex flex-1 items-center gap-6'}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <Doughnut data={chartData} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-semibold text-white">{centerValue}</span>
          {centerLabel && <span className="text-[11px] text-white/50">{centerLabel}</span>}
        </div>
      </div>

      {!hideLegend && (
        <ul className="flex flex-1 flex-col gap-2 overflow-hidden">
          {segments.map((seg) => (
            <li key={seg.label} className="flex items-center gap-2 text-[13px] text-white/70">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: seg.color }} />
              <span className="truncate">{seg.label}</span>
              <span className="ml-auto shrink-0 font-medium tabular-nums text-white">{seg.value}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
