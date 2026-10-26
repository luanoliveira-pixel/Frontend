'use client';

import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { baseChartOptions, useThemeColors } from '../../lib/chartTheme';

// Barras verticais (padrão) ou horizontais (`horizontal`), com cor por item.
// `formatTooltip(item)` deixa o chamador customizar o texto do tooltip quando o item
// carrega campos extras (ex.: valor/capacidade na aba Lotação); por padrão mostra só o valor.
export default function BarChart({ data, height = 200, horizontal = false, valueSuffix = '', formatTooltip }) {
  const colors = useThemeColors();

  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.label),
      datasets: [
        {
          data: data.map((item) => item.value),
          backgroundColor: data.map((item) => item.color ?? colors.brand),
          borderRadius: horizontal ? { topRight: 6, bottomRight: 6 } : { topLeft: 6, topRight: 6 },
          borderSkipped: false,
          barPercentage: 0.6,
          categoryPercentage: 0.7,
        },
      ],
    }),
    [data, colors.brand, horizontal]
  );

  const options = useMemo(() => {
    const base = baseChartOptions(colors);
    const valueScale = {
      grid: { color: colors.gridLine },
      border: { display: false },
      ticks: { color: colors.textMuted, font: { size: 11, family: colors.fontFamily } },
    };
    const categoryScale = {
      grid: { display: false },
      border: { display: false },
      ticks: { color: colors.textMuted, font: { size: 11, family: colors.fontFamily } },
    };

    return {
      ...base,
      indexAxis: horizontal ? 'y' : 'x',
      scales: horizontal ? { x: valueScale, y: categoryScale } : { x: categoryScale, y: valueScale },
      plugins: {
        ...base.plugins,
        tooltip: {
          ...base.plugins.tooltip,
          callbacks: {
            label: (context) => {
              if (formatTooltip) return formatTooltip(data[context.dataIndex]);
              const value = horizontal ? context.parsed.x : context.parsed.y;
              return `${value}${valueSuffix}`;
            },
          },
        },
      },
    };
  }, [colors, horizontal, data, formatTooltip, valueSuffix]);

  if (!data || data.length === 0) return null;

  return (
    <div style={{ height }} className="w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}
