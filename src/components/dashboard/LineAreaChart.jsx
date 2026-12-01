'use client';

import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import '../../lib/chart-setup';
import { baseChartOptions, useThemeColors, withAlpha } from '../../lib/chartTheme';

// Área suave de uma série só, com o ponto de maior valor destacado (anel na cor do fundo) e
// tooltip com linha-guia vertical ao passar o mouse. `formatValue` monta o texto do tooltip.
export default function LineAreaChart({ data, height = 240, color, formatValue = (v) => `${v}` }) {
  const colors = useThemeColors();
  const lineColor = color ?? colors.brand;
  const values = data.map((d) => d.value);
  const pico = values.indexOf(Math.max(...values));

  const chartData = useMemo(
    () => ({
      labels: data.map((d) => d.label),
      datasets: [
        {
          data: values,
          borderColor: lineColor,
          backgroundColor: (context) => {
            const { ctx, chartArea } = context.chart;
            if (!chartArea) return withAlpha(lineColor, 0.2);
            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, withAlpha(lineColor, 0.32));
            gradient.addColorStop(1, withAlpha(lineColor, 0));
            return gradient;
          },
          fill: true,
          cubicInterpolationMode: 'monotone',
          borderWidth: 2,
          pointRadius: values.map((_, i) => (i === pico ? 6 : 0)),
          pointHoverRadius: 6,
          pointBackgroundColor: lineColor,
          pointBorderColor: colors.bg,
          pointBorderWidth: 2,
        },
      ],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, lineColor, colors.bg, pico]
  );

  const options = useMemo(() => {
    const base = baseChartOptions(colors);
    return {
      ...base,
      scales: {
        x: base.scales.x,
        y: { ...base.scales.y, beginAtZero: true, ticks: { ...base.scales.y.ticks, precision: 0 } },
      },
      plugins: {
        ...base.plugins,
        tooltip: { ...base.plugins.tooltip, callbacks: { label: (context) => formatValue(context.parsed.y) } },
      },
    };
  }, [colors, formatValue]);

  return (
    <div style={{ height }} className="w-full">
      <Line data={chartData} options={options} plugins={[linhaGuia]} />
    </div>
  );
}

// Linha vertical tracejada no ponto sob o mouse (crosshair), desenhada antes do tooltip.
const linhaGuia = {
  id: 'linhaGuia',
  afterDatasetsDraw(chart) {
    const ativo = chart.tooltip?.getActiveElements?.()[0];
    if (!ativo) return;
    const { ctx, chartArea } = chart;
    const x = ativo.element.x;
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([3, 3]);
    ctx.moveTo(x, chartArea.top);
    ctx.lineTo(x, chartArea.bottom);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.stroke();
    ctx.restore();
  },
};
