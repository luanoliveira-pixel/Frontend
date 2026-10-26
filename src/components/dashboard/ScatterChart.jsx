'use client';

import { useMemo } from 'react';
import { Scatter } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { baseChartOptions, useThemeColors } from '../../lib/chartTheme';

// Dispersão entre duas variáveis quantitativas (ex.: área x animais ativos por piquete).
export default function ScatterChart({ data, xLabel, yLabel, color, height = 200 }) {
  const colors = useThemeColors();
  const pointColor = color ?? colors.brand;

  const chartData = useMemo(
    () => ({
      datasets: [
        {
          data: data.map((d) => ({ x: d.x, y: d.y, label: d.label })),
          backgroundColor: pointColor,
          pointRadius: 4,
          pointHoverRadius: 5,
        },
      ],
    }),
    [data, pointColor]
  );

  const options = useMemo(() => {
    const base = baseChartOptions(colors);
    return {
      ...base,
      scales: {
        x: {
          ...base.scales.x,
          title: xLabel ? { display: true, text: xLabel, color: colors.textMuted, font: { size: 11, family: colors.fontFamily } } : undefined,
        },
        y: {
          ...base.scales.y,
          title: yLabel ? { display: true, text: yLabel, color: colors.textMuted, font: { size: 11, family: colors.fontFamily } } : undefined,
        },
      },
      plugins: {
        ...base.plugins,
        tooltip: {
          ...base.plugins.tooltip,
          callbacks: {
            label: (context) => `${context.raw.label}: ${context.raw.x} / ${context.raw.y}`,
          },
        },
      },
    };
  }, [colors, xLabel, yLabel]);

  if (!data || data.length === 0) return null;

  return (
    <div style={{ height }} className="w-full">
      <Scatter data={chartData} options={options} />
    </div>
  );
}
