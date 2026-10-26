'use client';

import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { baseChartOptions, useThemeColors, withAlpha } from '../../lib/chartTheme';

// Linha com área preenchida sob a curva (gradiente da cor de destaque até transparente,
// desenhado via contexto do canvas — só pode ser calculado depois que o chartArea existe).
export default function LineAreaChart({ data, height = 220, color }) {
  const colors = useThemeColors();
  const lineColor = color ?? colors.brand;

  const chartData = useMemo(
    () => ({
      labels: data.map((d) => d.label),
      datasets: [
        {
          data: data.map((d) => d.value),
          borderColor: lineColor,
          backgroundColor: (context) => {
            const { chart } = context;
            const { ctx, chartArea } = chart;
            if (!chartArea) return withAlpha(lineColor, 0.2);
            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, withAlpha(lineColor, 0.35));
            gradient.addColorStop(1, withAlpha(lineColor, 0));
            return gradient;
          },
          fill: true,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 2.5,
          pointBackgroundColor: colors.surface,
          pointBorderColor: lineColor,
          pointBorderWidth: 1.5,
          pointHoverRadius: 4,
        },
      ],
    }),
    [data, lineColor, colors.surface]
  );

  const options = useMemo(() => {
    const base = baseChartOptions(colors);
    return {
      ...base,
      plugins: {
        ...base.plugins,
        tooltip: {
          ...base.plugins.tooltip,
          callbacks: { label: (context) => `${context.parsed.y}` },
        },
      },
    };
  }, [colors]);

  if (!data || data.length === 0) return null;

  return (
    <div style={{ height }} className="w-full">
      <Line data={chartData} options={options} />
    </div>
  );
}
