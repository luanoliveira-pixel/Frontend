'use client';

import { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { prefersReducedMotion, useThemeColors } from '../../lib/chartTheme';

// Anel de progresso individual (2 fatias: valor + restante como trilho translúcido),
// sem legenda e sem tooltip — só o % central via HTML, pro bloco "Visão dos piquetes".
export default function RadialStat({ value, label, color, size = 88 }) {
  const colors = useThemeColors();
  const accent = color ?? colors.brand;
  const hasValue = value != null;
  const pct = hasValue ? Math.max(0, Math.min(100, value)) : 0;

  const chartData = useMemo(
    () => ({
      datasets: [
        {
          data: [pct, 100 - pct],
          backgroundColor: [accent, colors.gridLine],
          borderWidth: 0,
        },
      ],
    }),
    [pct, accent, colors.gridLine]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '78%',
      animation: prefersReducedMotion() ? false : { duration: 600, easing: 'easeOutQuart' },
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
    }),
    []
  );

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <Doughnut data={chartData} options={options} />
        <div className="absolute inset-0 flex items-center justify-center text-[22px] font-bold tracking-[-0.01em] tabular-nums text-white">
          {hasValue ? `${pct}%` : '--'}
        </div>
      </div>
      <span className="text-center text-[12px] font-medium text-white/50">{label}</span>
    </div>
  );
}
