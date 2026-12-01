'use client';

import { useEffect, useState } from 'react';

// Chart.js desenha em canvas e não entende var(--x) do CSS, então lemos o valor computado
// das variáveis já definidas em globals.css (:root) e repassamos pros gráficos — nenhuma
// cor nova, só leitura do que já existe. Os fallbacks abaixo são os mesmos hex do :root,
// usados apenas durante SSR (sem `window`) até o primeiro efeito rodar no client.
function readVar(name, fallback) {
  if (typeof window === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function readBodyFont(fallback) {
  if (typeof window === 'undefined' || !document.body) return fallback;
  const value = getComputedStyle(document.body).fontFamily;
  return value || fallback;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => `${c}${c}`).join('') : clean;
  const int = parseInt(full, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

// Deriva uma transparência de uma cor já existente (hex, rgb(...) ou rgba(...)) — nunca cria
// cor nova, só reaplica alpha em cima do que já veio do tema.
export function withAlpha(color, alpha) {
  if (!color) return color;
  const trimmed = color.trim();
  if (trimmed.startsWith('#')) {
    const [r, g, b] = hexToRgb(trimmed);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (trimmed.startsWith('rgba(')) {
    return trimmed.replace(/[\d.]+\)\s*$/, `${alpha})`);
  }
  if (trimmed.startsWith('rgb(')) {
    return trimmed.replace('rgb(', 'rgba(').replace(/\)\s*$/, `, ${alpha})`);
  }
  return trimmed;
}

function readThemeColors() {
  return {
    brand: readVar('--brand', '#cced6b'),
    brandStrong: readVar('--brand-strong', '#d4f083'),
    brandInk: readVar('--brand-ink', '#0c1c2e'),
    green2: readVar('--green-2', '#6baf65'),
    green3: readVar('--green-3', '#456c47'),
    green4: readVar('--green-4', '#2e4a2f'),
    green5: readVar('--green-5', '#8fa97a'),
    neutral: readVar('--neutral', '#898781'),
    good: readVar('--status-good', '#0ca30c'),
    warning: readVar('--status-warning', '#fab219'),
    critical: readVar('--status-critical', '#d03b3b'),
    bg: readVar('--bg', '#090909'),
    surface: readVar('--surface', '#161616'),
    border: readVar('--border', 'rgba(255, 255, 255, 0.1)'),
    // Branco é a cor-base de texto/grid usada em todo o app (text-white/50, border-white/10,
    // grid das versões anteriores dos gráficos) — não é um token nomeado em globals.css, mas
    // é a mesma cor já em uso, só com alpha diferente pra cada papel.
    textPrimary: 'rgba(255, 255, 255, 1)',
    textSecondary: 'rgba(255, 255, 255, 0.5)',
    textMuted: 'rgba(255, 255, 255, 0.4)',
    gridLine: 'rgba(255, 255, 255, 0.06)',
    fontFamily: readBodyFont('Roboto, sans-serif'),
  };
}

const SERVER_COLORS = readThemeColors();

// As variáveis são estáticas (o app não tem alternância de tema), então um único read após
// o mount já resolve — não precisa observar mudanças.
export function useThemeColors() {
  const [colors, setColors] = useState(SERVER_COLORS);

  useEffect(() => {
    setColors(readThemeColors());
  }, []);

  return colors;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Opções base compartilhadas por todo gráfico de eixos (barras, linha, dispersão).
// Doughnut/anel não usa eixo, então monta as próprias opções a partir das mesmas cores.
export function baseChartOptions(colors) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: prefersReducedMotion() ? false : { duration: 600, easing: 'easeOutQuart' },
    interaction: { intersect: false, mode: 'index' },
    font: { family: colors.fontFamily },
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
        titleFont: { size: 12, weight: '600', family: colors.fontFamily },
        bodyFont: { size: 12, family: colors.fontFamily },
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: colors.textMuted, font: { size: 11, family: colors.fontFamily } },
      },
      y: {
        grid: { color: colors.gridLine },
        border: { display: false },
        ticks: { color: colors.textMuted, font: { size: 11, family: colors.fontFamily } },
      },
    },
  };
}
