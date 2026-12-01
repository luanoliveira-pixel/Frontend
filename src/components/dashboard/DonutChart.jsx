'use client';

import { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { prefersReducedMotion, useThemeColors } from '../../lib/chartTheme';

// Rosca com o total (ou destaque) no centro e legenda ao lado: bolinha da cor, rótulo, valor e
// percentual. A identidade nunca depende só da cor (rótulo sempre visível) e os segmentos têm
// 2px de respiro na cor do fundo entre si.
export default function DonutChart({ segments, centerValue, centerLabel, size = 148 }) {
  const colors = useThemeColors();
  const total = segments.reduce((soma, seg) => soma + seg.value, 0);

  const chartData = useMemo(
    () => ({
      labels: segments.map((seg) => seg.label),
      datasets: [
        {
          data: segments.map((seg) => seg.value),
          backgroundColor: segments.map((seg) => seg.color),
          borderColor: colors.bg,
          borderWidth: 2,
          hoverOffset: 4,
        },
      ],
    }),
    [segments, colors.bg]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '64%',
      layout: { padding: 4 },
      animation: prefersReducedMotion() ? false : { duration: 700, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.surface,
          cornerRadius: 12,
          padding: 10,
          titleColor: colors.textPrimary,
          bodyColor: colors.textSecondary,
          bodyFont: { size: 12, family: colors.fontFamily },
          displayColors: false,
          callbacks: {
            label: (context) => `${context.label}: ${context.parsed} (${Math.round((context.parsed / total) * 100)}%)`,
          },
        },
      },
    }),
    [colors, total]
  );

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <Doughnut data={chartData} options={options} />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[26px] font-bold leading-none tracking-[-0.02em] tabular-nums text-white">
            {centerValue}
          </span>
          {centerLabel && <span className="mt-1 text-[11px] text-white/50">{centerLabel}</span>}
        </div>
      </div>

      <ul className="flex min-w-[160px] flex-1 flex-col gap-2.5">
        {segments.map((seg) => (
          <li key={seg.label} className="flex items-start gap-2.5 text-[13px] leading-snug">
            <span className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: seg.color }} />
            <span className="min-w-0 flex-1 text-white/70">{seg.label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-white">{seg.value}</span>
            <span className="w-10 shrink-0 text-right tabular-nums text-white/40">
              {total ? `${Math.round((seg.value / total) * 100)}%` : '--'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
